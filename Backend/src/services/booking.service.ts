import mongoose from "mongoose";
import Booking from "../models/booking.model";
import User from "../models/user.model";
import { Vehicle } from "../models/vehicle.model";
import Location from "../models/location.model";
import { AppError } from "../utils/AppError";
import { IBooking } from "../models/booking.model";


const populateBooking = async (bookingId: string): Promise<IBooking> => {
  const booking = await Booking.findById(bookingId)
    .populate("user")
    .populate("vehicle")
    .populate("pickupLocation");

  if (!booking) {
    throw new AppError("Booking not found", 404);
  }

  return booking;
};

export const createBooking = async (
  userId: string,
  bookingData: {
    vehicle: string;
    pickupLocation: string;
    pickupDate: Date;
    expectedReturnDate: Date;
  },
) => {
  if (!mongoose.Types.ObjectId.isValid(bookingData.vehicle)) {
    throw new AppError("Invalid vehicle ID", 400);
  }

  if (!mongoose.Types.ObjectId.isValid(bookingData.pickupLocation)) {
    throw new AppError("Invalid pickup location ID", 400);
  }

  const pickupDate = new Date(bookingData.pickupDate);
  const expectedReturnDate = new Date(bookingData.expectedReturnDate);

  if (isNaN(pickupDate.getTime()) || isNaN(expectedReturnDate.getTime())) {
    throw new AppError("Invalid booking dates", 400);
  }

  if (expectedReturnDate <= pickupDate) {
    throw new AppError("Expected return date must be after pickup date", 400);
  }

  const user = await User.findById(userId);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  const vehicle = await Vehicle.findById(bookingData.vehicle);

  if (!vehicle) {
    throw new AppError("Vehicle not found", 404);
  }

  if (
    vehicle.status === "Rented" ||
    vehicle.status === "Maintainance" ||
    vehicle.status === "Inactive"
  ) {
    throw new AppError("Vehicle is not available for booking", 400);
  }

  const location = await Location.findById(bookingData.pickupLocation);

  if (!location) {
    throw new AppError("Pickup location not found", 404);
  }

  if (!location.isActive) {
    throw new AppError("Pickup location is currently inactive", 400);
  }

  const isLocationAvailable = vehicle.locations.some(
    (locationId) => locationId.toString() === bookingData.pickupLocation,
  );

  if (!isLocationAvailable) {
    throw new AppError("Vehicle is not available at this location", 400);
  }

  const existingBooking = await Booking.findOne({
    vehicle: bookingData.vehicle,

    bookingStatus: {
      $in: ["Pending", "Confirmed", "Active"],
    },

    pickupDate: {
      $lt: expectedReturnDate,
    },

    expectedReturnDate: {
      $gt: pickupDate,
    },
  });

  if (existingBooking) {
    throw new AppError("Vehicle is already booked for the selected dates", 409);
  }

  const rentalDays = Math.ceil(
    (expectedReturnDate.getTime() - pickupDate.getTime()) /
      (1000 * 60 * 60 * 24),
  );

  if (rentalDays < 1) {
    throw new AppError("Rental duration must be at least 1 day", 400);
  }

  const pricingSnapshot = {
    pricePerDay: vehicle.pricing.pricePerDay,
    dailyKmLimit: vehicle.pricing.dailyKmLimit,
    extraKmCharge: vehicle.pricing.extraKmCharge,
    lateChargePerHour: vehicle.pricing.lateReturnChargePerHour,
  };

  const baseAmount = pricingSnapshot.pricePerDay * rentalDays;

  const charges = {
    baseAmount,
    extraKmCharge: 0,
    lateReturnCharge: 0,
    damageCharge: 0,
    discount: 0,
    totalAmount: baseAmount,
  };

  const bookingNumber = `VR-${Date.now()}-${Math.random()
    .toString(36)
    .substring(2, 8)
    .toUpperCase()}`;

  const booking = await Booking.create({
    bookingNumber,

    user: userId,

    vehicle: vehicle._id,

    pickupLocation: location._id,

    pickupDate,

    expectedReturnDate,

    rentalDays,

    pricingSnapshot,

    pickup: {
      images: [],
    },

    return: {
      images: [],
    },

    usage: {
      totalKm: 0,
      allowedKm: pricingSnapshot.dailyKmLimit * rentalDays,
      extraKm: 0,
    },

    charges,

    bookingStatus: "Pending",

    paymentStatus: "Pending",
  });

  return booking;
};


//get bookings
export const getBookings = async (userId: string): Promise<IBooking[]> => {
  const bookings = await Booking.find({ user: userId })
    .populate("vehicle")
    .populate("pickupLocation")
    .sort({ createdAt: -1 });

  return bookings;
};


//all bookings
export const getAllBookings = async (): Promise<IBooking[]> => {
  const bookings = await Booking.find()
    .populate("user")
    .populate("vehicle")
    .populate("pickupLocation")
    .sort({ createdAt: -1 });

  return bookings;
};


//get booking by id
export const getBookingById = async (
  bookingId: string,
  userId: string,
): Promise<IBooking> => {
  const booking = await Booking.findOne({
    _id: bookingId,
    user: userId,
  })
    .populate("vehicle")
    .populate("pickupLocation");

  if (!booking) {
    throw new AppError("Booking not found", 404);
  }

  return booking;
};


//cancel booking
export const cancelBooking = async (
  bookingId: string,
  userId: string,
): Promise<IBooking> => {
  const booking = await Booking.findOne({
    _id: bookingId,
    user: userId,
  });

  if (!booking) {
    throw new AppError("Booking not found", 404);
  }

  if (booking.bookingStatus === "Cancelled") {
    throw new AppError("Booking is already cancelled", 400);
  }

  if (booking.bookingStatus === "Completed") {
    throw new AppError("Completed booking cannot be cancelled", 400);
  }

  booking.bookingStatus = "Cancelled";

  await booking.save();

  // Make vehicle available again
  await Vehicle.findByIdAndUpdate(booking.vehicle, {
    status: "Available",
  });

  return booking;
};


//confirm booking
export const confirmBooking = async (
  bookingId: string,
  userId: string,
): Promise<IBooking> => {
  if (!mongoose.Types.ObjectId.isValid(bookingId)) {
    throw new AppError("Invalid booking ID", 400);
  }

  const booking = await Booking.findById(bookingId);

  if (!booking) {
    throw new AppError("Booking not found", 404);
  }

  if (booking.bookingStatus !== "Pending") {
    throw new AppError("Only pending bookings can be confirmed", 400);
  }

 booking.bookingStatus = "Confirmed";

await booking.save();

return populateBooking(booking._id.toString());
};

export const startBooking = async (
  bookingId: string,
  userId: string,
  odometer: number,
  images: {
    url: string;
    publicId?: string;
  }[] = [],
): Promise<IBooking> => {
  if (!mongoose.Types.ObjectId.isValid(bookingId)) {
    throw new AppError("Invalid booking ID", 400);
  }

  if (odometer < 0) {
    throw new AppError("Invalid odometer reading", 400);
  }

  const booking = await Booking.findById(bookingId);
  if (!booking) {
    throw new AppError("Booking not found", 404);
  }

  if (booking.bookingStatus !== "Confirmed") {
    throw new AppError("Only confirmed bookings can be started", 400);
  }

  booking.pickup = {
    odometer,
    images,
    completedAt: new Date(),
  };

  booking.bookingStatus = "Active";

  
await booking.save();

await Vehicle.findByIdAndUpdate(booking.vehicle, {
  status: "Rented",
});

return populateBooking(booking._id.toString());
};

//return booking
export const returnBooking = async (
  bookingId: string,
  userId: string,
  odometer: number,
  images: {
    url: string;
    publicId?: string;
  }[] = [],
  damageCharge: number = 0,
): Promise<IBooking> => {
  if (!mongoose.Types.ObjectId.isValid(bookingId)) {
    throw new AppError("Invalid booking ID", 400);
  }

  if (odometer < 0) {
    throw new AppError("Invalid odometer reading", 400);
  }

  if (damageCharge < 0) {
    throw new AppError("Invalid damage charge", 400);
  }

 const booking = await Booking.findById(bookingId);

  if (!booking) {
    throw new AppError("Booking not found", 404);
  }

  if (booking.bookingStatus !== "Active") {
    throw new AppError("Only active bookings can be returned", 400);
  }

  if (booking.pickup.odometer === undefined) {
    throw new AppError("Pickup odometer reading is missing", 400);
  }

  if (odometer < booking.pickup.odometer) {
    throw new AppError(
      "Return odometer cannot be less than pickup odometer",
      400,
    );
  }

  const totalKm = odometer - booking.pickup.odometer;

  const allowedKm = booking.pricingSnapshot.dailyKmLimit * booking.rentalDays;

  const extraKm = Math.max(0, totalKm - allowedKm);

  const extraKmCharge = extraKm * booking.pricingSnapshot.extraKmCharge;

  const actualReturnDate = new Date();

  let lateReturnCharge = 0;

  if (actualReturnDate > booking.expectedReturnDate) {
    const lateMilliseconds =
      actualReturnDate.getTime() - booking.expectedReturnDate.getTime();

    const lateHours = Math.ceil(lateMilliseconds / (1000 * 60 * 60));

    lateReturnCharge = lateHours * booking.pricingSnapshot.lateChargePerHour;
  }

  const totalAmount =
    booking.charges.baseAmount +
    extraKmCharge +
    lateReturnCharge +
    damageCharge -
    booking.charges.discount;

  booking.actualReturnDate = actualReturnDate;

  booking.return = {
    odometer,
    images,
    completedAt: actualReturnDate,
  };

  booking.usage = {
    totalKm,
    allowedKm,
    extraKm,
  };

  booking.charges = {
    baseAmount: booking.charges.baseAmount,
    extraKmCharge,
    lateReturnCharge,
    damageCharge,
    discount: booking.charges.discount,
    totalAmount: Math.max(0, totalAmount),
  };

  booking.bookingStatus = "Completed";

await booking.save();

await Vehicle.findByIdAndUpdate(booking.vehicle, {
  status: "Available",
});

return populateBooking(booking._id.toString());
};

//check availability
export const checkAvailability = async (
  vehicleId: string,
  pickupLocationId: string,
  pickupDate: Date,
  expectedReturnDate: Date,
) => {
  if (!mongoose.Types.ObjectId.isValid(vehicleId)) {
    throw new AppError("Invalid vehicle ID", 400);
  }

  if (!mongoose.Types.ObjectId.isValid(pickupLocationId)) {
    throw new AppError("Invalid pickup location ID", 400);
  }

  const pickup = new Date(pickupDate);
  const expectedReturn = new Date(expectedReturnDate);

  if (isNaN(pickup.getTime()) || isNaN(expectedReturn.getTime())) {
    throw new AppError("Invalid booking dates", 400);
  }

  if (expectedReturn <= pickup) {
    throw new AppError("Expected return date must be after pickup date", 400);
  }

  const vehicle = await Vehicle.findById(vehicleId);

  if (!vehicle) {
    throw new AppError("Vehicle not found", 404);
  }

  if (
    vehicle.status === "Rented" ||
    vehicle.status === "Maintainance" ||
    vehicle.status === "Inactive"
  ) {
    return {
      available: false,
      message: "Vehicle is not available for booking",
    };
  }

  const location = await Location.findById(pickupLocationId);

  if (!location) {
    throw new AppError("Pickup location not found", 404);
  }

  if (!location.isActive) {
    return {
      available: false,
      message: "Pickup location is currently inactive",
    };
  }

  const isLocationAvailable = vehicle.locations.some(
    (locationId) => locationId.toString() === pickupLocationId,
  );

  if (!isLocationAvailable) {
    return {
      available: false,
      message: "Vehicle is not available at this location",
    };
  }

  const existingBooking = await Booking.findOne({
    vehicle: vehicleId,

    bookingStatus: {
      $in: ["Pending", "Confirmed", "Active"],
    },

    pickupDate: {
      $lt: expectedReturn,
    },

    expectedReturnDate: {
      $gt: pickup,
    },
  });

  if (existingBooking) {
    return {
      available: false,
      message: "Vehicle is already booked for the selected dates",
    };
  }

  return {
    available: true,
    message: "Vehicle is available",
  };
};



export const getAdminBookingById = async (
  bookingId: string,
): Promise<IBooking> => {
  if (!mongoose.Types.ObjectId.isValid(bookingId)) {
    throw new AppError("Invalid booking ID", 400);
  }

  const booking = await Booking.findById(bookingId)
    .populate("user")
    .populate("vehicle")
    .populate("pickupLocation");

  if (!booking) {
    throw new AppError("Booking not found", 404);
  }

  return booking;
};