import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

import Loader from "../../components/common/Loader";
import {
  getBookingById,
  type Booking,
  cancelBooking,
} from "../../api/booking.api";

import { createPaymentOrder, verifyPayment } from "../../api/payment.api";

interface DetailItemProps {
  label: string;
  value: string;
}

const DetailItem = ({ label, value }: DetailItemProps) => {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </p>

      <p className="mt-1 text-sm font-medium text-slate-800">{value}</p>
    </div>
  );
};

const bookingStatuses = ["Pending", "Confirmed", "Active", "Completed"];

const BookingDetails = () => {
  const { id } = useParams<{ id: string }>();

  const [booking, setBooking] = useState<Booking | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);
  const [isPaying, setIsPaying] = useState(false);

  const navigate = useNavigate();

  const handlePayment = async () => {
    if (!booking) return;

    try {
      setIsPaying(true);

      // 1. Create Razorpay order from backend
      const orderResponse = await createPaymentOrder({
        bookingId: booking._id,
      });

      const { orderId, amount, currency } = orderResponse.data;

      // 2. Open Razorpay Checkout
      if (!window.Razorpay) {
        toast.error("Payment service is unavailable. Please try again.");
        setIsPaying(false);
        return;
      }
      const razorpay = new window.Razorpay({
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: amount * 100,
        currency,
        name: "Vehicle Rental Management",
        description: `Payment for booking ${booking.bookingNumber}`,
        order_id: orderId,

        handler: async (response) => {
          try {
            // 3. Verify payment on backend
            await verifyPayment({
              bookingId: booking._id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpayOrderId: response.razorpay_order_id,
              razorpaySignature: response.razorpay_signature,
            });

            toast.success("Payment successful!");

            // 4. Refresh booking details
            const updatedBooking = await getBookingById(booking._id);
            setBooking(updatedBooking.data);
          } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
              toast.error(
                error.response?.data?.message ?? "Payment verification failed.",
              );
            } else {
              toast.error("Payment verification failed.");
            }
          } finally {
            setIsPaying(false);
          }
        },

        modal: {
          ondismiss: () => {
            setIsPaying(false);
            toast.info("Payment cancelled.");
          },
        },
      });

      razorpay.open();
      navigate("/my-bookings");
    } catch (error: unknown) {
      setIsPaying(false);

      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ?? "Unable to start payment.",
        );
      } else {
        toast.error("Unable to start payment.");
      }
    }
  };

  const handleCancelBooking = async () => {
    if (!booking) return;

    try {
      setIsCancelling(true);

      await cancelBooking(booking._id);

      toast.success("Booking cancelled successfully.");

      setShowCancelModal(false);

      const response = await getBookingById(booking._id);
      setBooking(response.data);
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ?? "Unable to cancel booking.",
        );
      } else {
        toast.error("Unable to cancel booking.");
      }
    } finally {
      setIsCancelling(false);
    }
  };

  useEffect(() => {
    const fetchBooking = async () => {
      if (!id) {
        toast.error("Invalid booking ID.");
        setIsLoading(false);
        return;
      }

      try {
        const response = await getBookingById(id);
        setBooking(response.data);
      } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
          toast.error(
            error.response?.data?.message ?? "Unable to load booking details.",
          );
        } else {
          toast.error("Unable to load booking details.");
        }
      } finally {
        setIsLoading(false);
      }
    };

    void fetchBooking();
  }, [id]);

  if (isLoading) {
    return <Loader />;
  }

  if (!booking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="rounded-xl bg-white px-8 py-6 text-center shadow-sm">
          <h2 className="text-lg font-semibold text-slate-800">
            Booking not found
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            We couldn't find the requested booking.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6">
          <button
            type="button"
            onClick={() => navigate("/my-bookings")}
            className="mb-5 text-sm font-medium text-slate-500 transition hover:text-slate-900"
          >
            ← Back to My Bookings
          </button>

          <p className="text-sm font-medium text-slate-500">Booking Details</p>

          <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-2xl font-bold text-slate-900">
              {booking.bookingNumber}
            </h1>

            <span
              className={`rounded-full px-3 py-1 text-sm font-semibold ${
                booking.bookingStatus === "Pending"
                  ? "bg-amber-50 text-amber-700"
                  : booking.bookingStatus === "Confirmed"
                    ? "bg-blue-50 text-blue-700"
                    : booking.bookingStatus === "Active"
                      ? "bg-emerald-50 text-emerald-700"
                      : booking.bookingStatus === "Completed"
                        ? "bg-slate-100 text-slate-700"
                        : "bg-red-50 text-red-700"
              }`}
            >
              {booking.bookingStatus}
            </span>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Details */}
          <div className="space-y-6 lg:col-span-2">
            {/* Vehicle */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-5">
                <h2 className="text-lg font-semibold text-slate-900">
                  Vehicle Details
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Vehicle associated with this booking
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-5">
                <h3 className="text-xl font-bold text-slate-900">
                  {booking.vehicle.basicInfo.brand}{" "}
                  {booking.vehicle.basicInfo.model}
                </h3>

                <p className="text-sm text-slate-500">
                  {booking.vehicle.basicInfo.variant} •{" "}
                  {booking.vehicle.basicInfo.vehicleType}
                </p>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <DetailItem
                    label="Registration Number"
                    value={booking.vehicle.basicInfo.registrationNumber}
                  />

                  <DetailItem
                    label="Vehicle Type"
                    value={booking.vehicle.basicInfo.vehicleType}
                  />

                  <DetailItem
                    label="Booking Number"
                    value={booking.bookingNumber}
                  />
                </div>
              </div>
            </div>

            {/* Rental Details */}
            {/* Rental Timeline */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-slate-900">
                  Rental Details
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Pickup and return schedule
                </p>
              </div>

              <div className="relative">
                {/* Connecting line */}
                <div className="absolute left-[7px] top-3 h-[calc(100%-24px)] w-px bg-slate-200" />

                {/* Pickup */}
                <div className="relative flex gap-5">
                  <div className="relative z-10 mt-1 h-4 w-4 shrink-0 rounded-full border-4 border-white bg-emerald-500 ring-1 ring-emerald-100" />

                  <div className="pb-8">
                    <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600">
                      Pickup
                    </p>

                    <h3 className="mt-1 font-semibold text-slate-900">
                      {booking.pickupLocation.name}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {booking.pickupLocation.city}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                      <span className="font-medium text-slate-700">
                        {new Date(booking.pickupDate).toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          },
                        )}
                      </span>

                      <span className="text-slate-400">•</span>

                      <span className="text-slate-500">
                        {new Date(booking.pickupDate).toLocaleTimeString(
                          "en-IN",
                          {
                            hour: "2-digit",
                            minute: "2-digit",
                          },
                        )}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Return */}
                <div className="relative flex gap-5">
                  <div className="relative z-10 mt-1 h-4 w-4 shrink-0 rounded-full border-4 border-white bg-red-500 ring-1 ring-red-100" />

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-red-600">
                      Return
                    </p>

                    <h3 className="mt-1 font-semibold text-slate-900">
                      {booking.pickupLocation.name}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {booking.pickupLocation.city}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                      <span className="font-medium text-slate-700">
                        {new Date(
                          booking.expectedReturnDate,
                        ).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>

                      <span className="text-slate-400">•</span>

                      <span className="text-slate-500">
                        {new Date(
                          booking.expectedReturnDate,
                        ).toLocaleTimeString("en-IN", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Usage */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">
                Rental Usage
              </h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <DetailItem
                  label="Rental Duration"
                  value={`${booking.rentalDays} ${
                    booking.rentalDays === 1 ? "Day" : "Days"
                  }`}
                />

                <DetailItem
                  label="Allowed Kilometers"
                  value={`${booking.usage.allowedKm} km`}
                />
              </div>
            </div>
            {/* Booking Status */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-slate-900">
                  Booking Status
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Current progress of your rental.
                </p>
              </div>

              {booking.bookingStatus === "Cancelled" ? (
                <div className="rounded-xl border border-red-100 bg-red-50 p-4">
                  <p className="font-semibold text-red-700">
                    Booking Cancelled
                  </p>

                  <p className="mt-1 text-sm text-red-600">
                    This booking has been cancelled and is no longer active.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col md:flex-row md:items-start">
                  {bookingStatuses.map((status, index) => {
                    const currentIndex = bookingStatuses.indexOf(
                      booking.bookingStatus,
                    );

                    const isCompleted = index < currentIndex;
                    const isCurrent = index === currentIndex;

                    return (
                      <div
                        key={status}
                        className="flex flex-1 md:flex-col md:items-center"
                      >
                        {/* Status + connector */}
                        <div className="flex flex-col items-center md:w-full md:flex-row">
                          <div
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                              isCompleted || isCurrent
                                ? "bg-emerald-500 text-white"
                                : "bg-slate-100 text-slate-400"
                            }`}
                          >
                            {isCompleted ? "✓" : index + 1}
                          </div>

                          {index < bookingStatuses.length - 1 && (
                            <div
                              className={`hidden h-0.5 flex-1 md:block ${
                                index < currentIndex
                                  ? "bg-emerald-500"
                                  : "bg-slate-200"
                              }`}
                            />
                          )}
                        </div>

                        {/* Mobile connector */}
                        {index < bookingStatuses.length - 1 && (
                          <div
                            className={`ml-3 h-8 w-0.5 md:hidden ${
                              index < currentIndex
                                ? "bg-emerald-500"
                                : "bg-slate-200"
                            }`}
                          />
                        )}

                        {/* Label */}
                        <div className="ml-4 pb-6 md:ml-0 md:pt-3 md:text-center">
                          <p
                            className={`text-sm font-semibold ${
                              isCurrent
                                ? "text-emerald-600"
                                : isCompleted
                                  ? "text-slate-700"
                                  : "text-slate-400"
                            }`}
                          >
                            {status}
                          </p>

                          {isCurrent && (
                            <p className="mt-1 text-xs text-slate-500">
                              Current status
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Summary */}
          {/* Payment Summary */}

          <div className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5">
              <h2 className="text-lg font-semibold text-slate-900">
                Payment Summary
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Fare breakdown for this booking.
              </p>
            </div>

            {/* Total Card */}
            <div className="rounded-xl bg-blue-600 p-5 text-white">
              <p className="text-sm text-blue-100">Total Amount</p>

              <p className="mt-2 text-3xl font-bold">
                ₹{booking.charges.totalAmount.toLocaleString("en-IN")}
              </p>

              <p className="mt-2 text-sm text-blue-100">
                {booking.rentalDays} {booking.rentalDays === 1 ? "Day" : "Days"}{" "}
                Rental
              </p>
            </div>

            {/* Breakdown */}
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">
                  Rental Charge ({booking.rentalDays} × ₹
                  {booking.pricingSnapshot.pricePerDay})
                </span>

                <span className="font-medium text-slate-900">
                  ₹{booking.charges.baseAmount.toLocaleString("en-IN")}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Included Daily KM</span>

                <span className="font-medium text-slate-900">
                  {booking.pricingSnapshot.dailyKmLimit} km/day
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Allowed Kilometers</span>

                <span className="font-medium text-slate-900">
                  {booking.usage.allowedKm} km
                </span>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Extra KM Charges</span>

                  <span className="font-medium text-slate-900">
                    ₹{booking.charges.extraKmCharge}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-slate-500">Late Return Charges</span>

                  <span className="font-medium text-slate-900">
                    ₹{booking.charges.lateReturnCharge}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-slate-500">Damage Charges</span>

                  <span className="font-medium text-slate-900">
                    ₹{booking.charges.damageCharge}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-slate-500">Discount</span>

                  <span className="font-medium text-green-600">
                    -₹{booking.charges.discount}
                  </span>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-4">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-900">
                    Total Payable
                  </span>

                  <span className="text-xl font-bold text-slate-900">
                    ₹{booking.charges.totalAmount.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>

            {/* Payment Status */}
            <div className="mt-6 rounded-xl border border-slate-100 bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Payment Status
              </p>

              <span
                className={`mt-2 inline-flex rounded-full px-3 py-1 text-sm font-semibold ${
                  booking.paymentStatus === "Pending"
                    ? "bg-amber-100 text-amber-700"
                    : booking.paymentStatus === "Paid"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                }`}
              >
                {booking.paymentStatus}
              </span>
            </div>
            {booking.bookingStatus === "Active" &&
              booking.paymentStatus === "Pending" && 
              booking.return.odometer !== undefined &&(
                <button
                  type="button"
                  onClick={() => void handlePayment()}
                  disabled={isPaying}
                  className="mt-4 w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isPaying ? "Processing..." : "Pay Now"}
                </button>
              )}
          </div>
          {(booking.bookingStatus === "Pending" || booking.bookingStatus === "Confirmed") && (
            <button
              type="button"
              onClick={() => setShowCancelModal(true)}
              className="mt-4 w-full rounded-xl border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
            >
              Cancel Booking
            </button>
          )}
        </div>
      </div>
      {showCancelModal && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cancel-booking-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <h2
              id="cancel-booking-title"
              className="text-xl font-bold text-slate-900"
            >
              Cancel Booking?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Are you sure you want to cancel booking{" "}
              <span className="font-semibold text-slate-700">
                {booking.bookingNumber}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={isCancelling}
                onClick={() => setShowCancelModal(false)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Keep Booking
              </button>

              <button
                type="button"
                disabled={isCancelling}
                onClick={() => void handleCancelBooking()}
                className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isCancelling ? "Cancelling..." : "Cancel Booking"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingDetails;
