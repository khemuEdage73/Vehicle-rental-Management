import mongoose from "mongoose";
import Payment from "../models/payment.model";
import Booking from "../models/booking.model";
import { Vehicle } from "../models/vehicle.model";
import razorpay from "../config/razorpay";
import { AppError } from "../utils/AppError";
import crypto from "crypto"
import {
  sendRideCompletedEmail,
  sendRideCompletedAdminEmail,
} from "../utils/email";


interface PopulatedUser {
  _id: mongoose.Types.ObjectId;
  name: string;
  email: string;
  phone: string;
}

interface PopulatedVehicle {
  _id: mongoose.Types.ObjectId;
  basicInfo: {
    brand: string;
    model: string;
    registrationNumber: string;
  };
}

export const createPaymentOrder = async (
    bookingId: string,
    userId: string
)=>{
      if (!mongoose.Types.ObjectId.isValid(bookingId)) {
    throw new AppError("Invalid booking ID", 400);
  }

   const booking = await Booking.findById(bookingId);

  if (!booking) {
    throw new AppError("Booking not found", 404);
  }

   // Make sure this booking belongs to the logged-in user
  if (booking.user.toString() !== userId) {
    throw new AppError("You are not authorized to pay for this booking", 403);
  }

   // Payment should only happen after vehicle return
  if (booking.bookingStatus !== "Active" ||
    booking.return.odometer === undefined
  ) {
    
    throw new AppError(
      "Payment can only be made after the vehicle is returned",
      400,
    );
  }

   if (booking.paymentStatus === "Paid") {
    throw new AppError("This booking has already been paid", 400);
  }

    const amount = booking.charges.totalAmount;

  if (amount <= 0) {
    throw new AppError("Invalid payment amount", 400);
  }

  // Check if an unpaid Razorpay order already exists
  const existingPayment = await Payment.findOne({
    booking: booking._id,
    status: "Created",
  });

  if (existingPayment) {
    return existingPayment;
  }

  // Razorpay expects amount in paise
  const razorpayOrder = await razorpay.orders.create({
    amount: Math.round(amount * 100),
    currency: "INR",
    receipt: booking.bookingNumber,
  });

   const payment = await Payment.create({
    booking: booking._id,
    user: booking.user,
    amount,
    currency: "INR",
    paymentMethod: "Razorpay",
    orderId: razorpayOrder.id,
    status: "Created",
  });

    return payment;
}



export const verifyPayment = async(
    bookingId: string,
    userId: string,
    razorpayPaymentId: string,
    razorpayOrderId: string,
    razorpaySignature: string,
)=>{
    if (!mongoose.Types.ObjectId.isValid(bookingId)) {
    throw new AppError("Invalid booking ID", 400);
  }

   const booking = await Booking.findById(bookingId);

  if (!booking) {
    throw new AppError("Booking not found", 404);
  }

  if (booking.user.toString() !== userId) {
    throw new AppError(
      "You are not authorized to verify this payment",
      403,
    );
  }

  if (booking.bookingStatus !== "Active") {
    throw new AppError(
      "Payment verification is only allowed after vehicle return",
      400,
    );
  }

  if (booking.paymentStatus === "Paid") {
    throw new AppError("This booking has already been paid", 400);
  }

  const payment = await Payment.findOne({
    booking: booking._id,
    orderId: razorpayOrderId,
    status: "Created",
  });

  if (!payment) {
    throw new AppError("Payment order not found", 404);
  }

  // Verify Razorpay signature
  const generatedSignature = crypto
    .createHmac(
      "sha256",
      process.env.RAZORPAY_KEY_SECRET as string,
    )
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest("hex");
    if (generatedSignature !== razorpaySignature) {
    payment.status = "Failed";
    await payment.save();

    throw new AppError("Payment verification failed", 400);
  }

   // Mark payment as paid
  payment.paymentId = razorpayPaymentId;
  payment.signature = razorpaySignature;
  payment.status = "Paid";
  payment.paidAt = new Date();


  await payment.save();

  // Complete the booking only after successful payment
  booking.paymentStatus = "Paid";
  booking.bookingStatus = "Completed";

  await booking.save();

  // Make the vehicle available again
  await Vehicle.findByIdAndUpdate(
    booking.vehicle,
    {
      status: "Available",
    },
  );


  const completedBooking = await Booking.findById(booking._id)
  .populate("user")
  .populate("vehicle");

if (!completedBooking) {
  throw new AppError("Booking not found after payment", 404);
}

const user = completedBooking.user as unknown as PopulatedUser;
const vehicle = completedBooking.vehicle as unknown as PopulatedVehicle;

await sendRideCompletedEmail({
  userName: user.name,
  userEmail: user.email,
  userPhone: user.phone,

  bookingId: completedBooking.bookingNumber,

  vehicleBrand: vehicle.basicInfo.brand,
  vehicleModel: vehicle.basicInfo.model,
  registrationNumber: vehicle.basicInfo.registrationNumber,

  pickupDate: completedBooking.pickupDate,
  expectedReturnDate: completedBooking.expectedReturnDate,
  actualReturnDate: completedBooking.actualReturnDate!,

  pickupOdometer: completedBooking.pickup.odometer!,
  returnOdometer: completedBooking.return.odometer!,

  rentalAmount: completedBooking.charges.baseAmount,
  extraKmCharges: completedBooking.charges.extraKmCharge,
  lateCharges: completedBooking.charges.lateReturnCharge,
  damageCharges: completedBooking.charges.damageCharge,

  totalAmount: completedBooking.charges.totalAmount,
});


await sendRideCompletedAdminEmail({
  userName: user.name,
  userEmail: user.email,
  userPhone: user.phone,

  bookingId: completedBooking.bookingNumber,

  vehicleBrand: vehicle.basicInfo.brand,
  vehicleModel: vehicle.basicInfo.model,
  registrationNumber: vehicle.basicInfo.registrationNumber,

  pickupDate: completedBooking.pickupDate,
  expectedReturnDate: completedBooking.expectedReturnDate,
  actualReturnDate: completedBooking.actualReturnDate!,

  pickupOdometer: completedBooking.pickup.odometer!,
  returnOdometer: completedBooking.return.odometer!,

  rentalAmount: completedBooking.charges.baseAmount,
  extraKmCharges: completedBooking.charges.extraKmCharge,
  lateCharges: completedBooking.charges.lateReturnCharge,
  damageCharges: completedBooking.charges.damageCharge,

  totalAmount: completedBooking.charges.totalAmount,
});

   return payment;
}