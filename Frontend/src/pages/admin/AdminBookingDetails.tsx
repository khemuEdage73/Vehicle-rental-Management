import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

import Loader from "../../components/common/Loader";
import {
  getAdminBookingById,
  confirmBooking,
  startBooking,
  returnBooking,
  type Booking,
} from "../../api/booking.api";

const AdminBookingDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [isConfirming, setIsConfirming] = useState(false);
  const [isStarting, setIsStarting] = useState(false);
  const [odometer, setOdometer] = useState("");
  const [isReturning, setIsReturning] = useState(false);
  const [returnOdometer, setReturnOdometer] = useState("");
  const [damageCharge, setDamageCharge] = useState("");

  useEffect(() => {
    const fetchBooking = async () => {
      if (!id) {
        toast.error("Invalid booking ID.");
        setLoading(false);
        return;
      }

      try {
        const response = await getAdminBookingById(id);
        setBooking(response.data);
      } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
          toast.error(
            error.response?.data?.message ?? "Unable to fetch booking details.",
          );
        } else {
          toast.error("Unable to fetch booking details.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }, [id]);

  const handleConfirmBooking = async () => {
    if (!booking) {
      return;
    }

    try {
      setIsConfirming(true);

      const response = await confirmBooking(booking._id);
      console.log("CONFIRM RESPONSE:", response.data);

      setBooking(response.data);

      navigate("/admin/bookings");

      toast.success("Booking confirmed successfully.");
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ?? "Unable to confirm booking.",
        );
      } else {
        toast.error("Unable to confirm booking.");
      }
    } finally {
      setIsConfirming(false);
    }
  };

  const handleStartBooking = async () => {
    if (!booking) {
      return;
    }

    const currentOdometer = Number(odometer);

    if (!odometer.trim() || Number.isNaN(currentOdometer)) {
      toast.error("Please enter the current odometer reading.");
      return;
    }

    if (currentOdometer < 0) {
      toast.error("Odometer reading cannot be negative.");
      return;
    }

    try {
      setIsStarting(true);

      const response = await startBooking(booking._id, {
        odometer: currentOdometer,
      });

      setBooking(response.data);
      setOdometer("");

      toast.success("Rental started successfully.");
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message ?? "Unable to start rental.");
      } else {
        toast.error("Unable to start rental.");
      }
    } finally {
      setIsStarting(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  const handleReturnBooking = async () => {
    if (!booking) {
      return;
    }

    const currentOdometer = Number(returnOdometer);
    const currentDamageCharge = damageCharge.trim() ? Number(damageCharge) : 0;

    if (!returnOdometer.trim() || Number.isNaN(currentOdometer)) {
      toast.error("Please enter the current odometer reading.");
      return;
    }

    if (currentOdometer < 0) {
      toast.error("Odometer reading cannot be negative.");
      return;
    }

    if (Number.isNaN(currentDamageCharge) || currentDamageCharge < 0) {
      toast.error("Please enter a valid damage charge.");
      return;
    }

    if (
      booking.pickup.odometer !== undefined &&
      currentOdometer < booking.pickup.odometer
    ) {
      toast.error("Return odometer cannot be less than the pickup odometer.");
      return;
    }

    try {
      setIsReturning(true);

      const response = await returnBooking(booking._id, {
        odometer: currentOdometer,
        damageCharge: currentDamageCharge,
      });

      setBooking(response.data);
      setReturnOdometer("");
      setDamageCharge("");

      toast.success("Vehicle returned successfully.");
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ?? "Unable to return vehicle.",
        );
      } else {
        toast.error("Unable to return vehicle.");
      }
    } finally {
      setIsReturning(false);
    }
  };

  if (!booking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-slate-900">
            Booking not found
          </h2>

          <button
            type="button"
            onClick={() => navigate("/admin/bookings")}
            className="mt-4 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
          >
            Back to Bookings
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Back */}
        <button
          type="button"
          onClick={() => navigate("/admin/bookings")}
          className="mb-6 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          ← Back to Bookings
        </button>

        {/* Header */}
        <div className="mb-6 rounded-xl bg-white p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm text-slate-500">Booking Number</p>

              <h1 className="mt-1 text-2xl font-bold text-slate-900">
                {booking.bookingNumber}
              </h1>
            </div>

            <span
              className={`w-fit rounded-full px-4 py-2 text-sm font-semibold ${
                booking.bookingStatus === "Pending"
                  ? "bg-yellow-100 text-yellow-700"
                  : booking.bookingStatus === "Confirmed"
                    ? "bg-blue-100 text-blue-700"
                    : booking.bookingStatus === "Active"
                      ? "bg-green-100 text-green-700"
                      : booking.bookingStatus === "Completed"
                        ? "bg-slate-100 text-slate-700"
                        : "bg-red-100 text-red-700"
              }`}
            >
              {booking.bookingStatus}
            </span>

            {booking.bookingStatus === "Pending" && (
              <button
                type="button"
                onClick={handleConfirmBooking}
                disabled={isConfirming}
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isConfirming ? "Confirming..." : "Confirm Booking"}
              </button>
            )}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Customer */}
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-semibold text-slate-900">
              Customer Details
            </h2>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-slate-500">Name</p>
                <p className="mt-1 font-medium text-slate-900">
                  {booking.user.name}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Email</p>
                <p className="mt-1 font-medium text-slate-900">
                  {booking.user.email}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Phone</p>
                <p className="mt-1 font-medium text-slate-900">
                  {booking.user.phone}
                </p>
              </div>
            </div>
          </div>

          {/* Vehicle */}
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-semibold text-slate-900">
              Vehicle Details
            </h2>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-slate-500">Vehicle</p>
                <p className="mt-1 font-medium text-slate-900">
                  {booking.vehicle.basicInfo.brand}{" "}
                  {booking.vehicle.basicInfo.model}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Registration Number</p>
                <p className="mt-1 font-medium text-slate-900">
                  {booking.vehicle.basicInfo.registrationNumber}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Vehicle Type</p>
                <p className="mt-1 font-medium text-slate-900">
                  {booking.vehicle.basicInfo.vehicleType}
                </p>
              </div>
            </div>
          </div>

          {/* Rental Details */}
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-semibold text-slate-900">
              Rental Details
            </h2>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-slate-500">Pickup Location</p>
                <p className="mt-1 font-medium text-slate-900">
                  {booking.pickupLocation.name}, {booking.pickupLocation.city}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Pickup Date</p>
                <p className="mt-1 font-medium text-slate-900">
                  {new Date(booking.pickupDate).toLocaleString()}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Expected Return</p>
                <p className="mt-1 font-medium text-slate-900">
                  {new Date(booking.expectedReturnDate).toLocaleString()}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Rental Days</p>
                <p className="mt-1 font-medium text-slate-900">
                  {booking.rentalDays}
                </p>
              </div>
            </div>
          </div>

          {/* Rental Usage */}
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-semibold text-slate-900">
              Rental Usage
            </h2>

            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-sm text-slate-500">Pickup Odometer</span>
                <span className="font-medium text-slate-900">
                  {booking.pickup.odometer !== undefined
                    ? `${booking.pickup.odometer.toLocaleString("en-IN")} km`
                    : "-"}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-sm text-slate-500">Return Odometer</span>
                <span className="font-medium text-slate-900">
                  {booking.return.odometer !== undefined
                    ? `${booking.return.odometer.toLocaleString("en-IN")} km`
                    : "-"}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-sm text-slate-500">Allowed KM</span>

                <span className="font-medium text-slate-900">
                  {booking.usage.allowedKm !== undefined
                    ? `${booking.usage.allowedKm.toLocaleString("en-IN")} km`
                    : "-"}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-sm text-slate-500">Total KM</span>

                <span className="font-medium text-slate-900">
                  {booking.usage.totalKm !== undefined
                    ? `${booking.usage.totalKm.toLocaleString("en-IN")} km`
                    : "-"}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-sm text-slate-500">Extra KM</span>

                <span className="font-medium text-slate-900">
                  {booking.usage.extraKm !== undefined
                    ? `${booking.usage.extraKm.toLocaleString("en-IN")} km`
                    : "-"}
                </span>
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-semibold text-slate-900">
              Payment Summary
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Rental Charge</span>
                <span className="font-medium">
                  ₹{booking.charges.baseAmount.toLocaleString("en-IN")}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">Extra KM Charge</span>
                <span className="font-medium">
                  ₹{booking.charges.extraKmCharge.toLocaleString("en-IN")}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">Late Return Charge</span>
                <span className="font-medium">
                  ₹{booking.charges.lateReturnCharge.toLocaleString("en-IN")}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">Damage Charge</span>
                <span className="font-medium">
                  ₹{booking.charges.damageCharge.toLocaleString("en-IN")}
                </span>
              </div>

              <div className="border-t border-slate-200 pt-3">
                <div className="flex justify-between">
                  <span className="font-semibold text-slate-900">Total</span>

                  <span className="text-lg font-bold text-slate-900">
                    ₹{booking.charges.totalAmount.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <span className="text-slate-500">Payment Status: </span>

                <span className="font-semibold text-slate-900">
                  {booking.paymentStatus}
                </span>
              </div>
            </div>
          </div>
        </div>
        {booking.bookingStatus === "Confirmed" && (
          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
            <h3 className="text-base font-semibold text-slate-900">
              Start Rental
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Enter the vehicle's current odometer reading before handing over
              the vehicle.
            </p>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="flex-1">
                <label
                  htmlFor="odometer"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Current Odometer (km)
                </label>

                <input
                  id="odometer"
                  type="number"
                  min="0"
                  value={odometer}
                  onChange={(event) => setOdometer(event.target.value)}
                  placeholder="e.g. 12540"
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <button
                type="button"
                onClick={handleStartBooking}
                disabled={isStarting}
                className="rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isStarting ? "Starting..." : "Start Rental"}
              </button>
            </div>
          </div>
        )}

        {booking.bookingStatus === "Active" && !booking.actualReturnDate && (
          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
            <h3 className="text-base font-semibold text-slate-900">
              Return Vehicle
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Enter the vehicle's current odometer reading and any applicable
              damage charge.
            </p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="returnOdometer"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Current Odometer (km)
                </label>

                <input
                  id="returnOdometer"
                  type="number"
                  min="0"
                  value={returnOdometer}
                  onChange={(event) => setReturnOdometer(event.target.value)}
                  placeholder="e.g. 12850"
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="damageCharge"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Damage Charge (₹)
                </label>

                <input
                  id="damageCharge"
                  type="number"
                  min="0"
                  value={damageCharge}
                  onChange={(event) => setDamageCharge(event.target.value)}
                  placeholder="0"
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleReturnBooking}
              disabled={isReturning}
              className="mt-4 rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isReturning ? "Returning..." : "Return Vehicle"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminBookingDetails;
