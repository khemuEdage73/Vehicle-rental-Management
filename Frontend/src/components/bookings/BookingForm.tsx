import { useState } from "react";
import { Location } from "../../types/vehicle.types";
import { useNavigate } from "react-router-dom";
import {
  type CheckAvailabilityPayload,
  checkAvailability,
  createBooking,
  type CreateBookingPayload,
} from "../../api/booking.api";
import { toast } from "react-toastify";
import TimeSelect from "./TimeSelect";
import axios from "axios";
import Loader from "../common/Loader";

interface BookingFormProps {
  vehicleId: string;
  locations: Location[];
  pricePerDay: number;
}

const BookingForm = ({
  vehicleId,
  locations,
  pricePerDay,
}: BookingFormProps) => {
  const [selectedLocation, setSelectedLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [returnTime, setReturnTime] = useState("");
  const [isCheckingAvailability, setIsCheckingAvailability] = useState(false);
  const [availabilityMessage, setAvailabilityMessage] = useState("");
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null);
  const [isBooking, setIsBooking] = useState(false);

  const navigate = useNavigate();

  const today = new Date().toISOString().split("T")[0];

  const pickupDateTime =
    pickupDate && pickupTime ? new Date(`${pickupDate}T${pickupTime}`) : null;

  const returnDateTime =
    returnDate && returnTime ? new Date(`${returnDate}T${returnTime}`) : null;

  const isInvalidDateRange =
    pickupDateTime !== null &&
    returnDateTime !== null &&
    returnDateTime <= pickupDateTime;

  const rentalDays =
    pickupDateTime && returnDateTime
      ? Math.ceil(
          (returnDateTime.getTime() - pickupDateTime.getTime()) /
            (1000 * 60 * 60 * 24),
        )
      : 0;

  const totalPrice = rentalDays > 0 ? rentalDays * pricePerDay : 0;

  const handleCheckAvailability = async () => {
    if (
      !selectedLocation ||
      !pickupDate ||
      !pickupTime ||
      !returnDate ||
      !returnTime
    ) {
      setAvailabilityMessage(
        "Please select a pickup location, pickup date, pickup time, return date and return time.",
      );
      setIsAvailable(null);
      return;
    }

    if (isInvalidDateRange) {
      setAvailabilityMessage(
        "Return date and time must be after pickup date and time.",
      );
      setIsAvailable(null);
      return;
    }

    try {
      setIsCheckingAvailability(true);
      setAvailabilityMessage("");
      setIsAvailable(null);

      const payload: CheckAvailabilityPayload = {
        vehicle: vehicleId,
        pickupLocation: selectedLocation,
        pickupDate: `${pickupDate}T${pickupTime}`,
        expectedReturnDate: `${returnDate}T${returnTime}`,
      };

      const response = await checkAvailability(payload);

      setIsAvailable(response.data.available);
      setAvailabilityMessage(response.message);
    } catch {
      setIsAvailable(false);
      setAvailabilityMessage("Unable to check availability. Please try again.");
    } finally {
      setIsCheckingAvailability(false);
    }
  };

  const handleCreateBooking = async () => {
    if (
      !selectedLocation ||
      !pickupDate ||
      !pickupTime ||
      !returnDate ||
      !returnTime
    ) {
      toast.error(
        "Please select a pickup location, pickup date, pickup time, return date and return time.",
      );
      return;
    }

    if (isInvalidDateRange) {
      toast.error("Return date and time must be after pickup date and time.");
      return;
    }

    try {
      setIsBooking(true);

      const payload: CreateBookingPayload = {
        vehicle: vehicleId,
        pickupLocation: selectedLocation,
        pickupDate: `${pickupDate}T${pickupTime}`,
        expectedReturnDate: `${returnDate}T${returnTime}`,
      };

      const response = await createBooking(payload);
      
      navigate("/my-bookings");
      toast.success(
        `Booking created successfully. Booking number: ${response.data.bookingNumber}`,
      );
    
      
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ?? "Unable to create booking.",
        );
      } else {
        toast.error("Unable to create booking.");
      }
    } finally {
      setIsBooking(false);
    }
  };

  if(isBooking){
    return <Loader />
  }

  return (
    <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="mb-5">
        <h2 className="text-xl font-bold text-slate-900">Book This Bike</h2>

        <p className="mt-1 text-sm text-slate-500">
          Select your pickup location and rental dates
        </p>
      </div>

      {/* Price */}
      <div className="mb-5 rounded-xl bg-slate-900 p-4 text-white">
        <p className="text-sm text-slate-300">Rental price</p>

        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-2xl font-bold">₹{pricePerDay}</span>

          <span className="text-sm text-slate-300">/ day</span>
        </div>
      </div>

      {/* Pickup Location */}
      <div>
        <label
          htmlFor="pickupLocation"
          className="block text-sm font-semibold text-slate-700"
        >
          Pickup Location
        </label>

        <select
          id="pickupLocation"
          value={selectedLocation}
          onChange={(e) => {
            setSelectedLocation(e.target.value);
            setIsAvailable(null);
            setAvailabilityMessage("");
          }}
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
        >
          <option value="">Select pickup location</option>

          {locations
            .filter((location) => location.isActive)
            .map((location) => (
              <option key={location._id} value={location._id}>
                {location.name}, {location.city}
              </option>
            ))}
        </select>
      </div>
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Pickup Date */}
        <div>
          <label
            htmlFor="pickupDate"
            className="block text-sm font-semibold text-slate-700"
          >
            Pickup Date
          </label>

          <input
            id="pickupDate"
            type="date"
            min={today}
            value={pickupDate}
            onChange={(e) => {
              setPickupDate(e.target.value);
              setIsAvailable(null);
              setAvailabilityMessage("");

              if (returnDate && e.target.value > returnDate) {
                setReturnDate("");
                setReturnTime("");
              }
            }}
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
          />
        </div>

        {/* Pickup Time */}
        <div>
          <TimeSelect
            id="pickup-time"
            label="Pickup Time"
            value={pickupTime}
            onChange={setPickupTime}
          />
        </div>

        {/* Return Date */}
        <div>
          <label
            htmlFor="returnDate"
            className="block text-sm font-semibold text-slate-700"
          >
            Return Date
          </label>

          <input
            id="returnDate"
            type="date"
            min={pickupDate || today}
            value={returnDate}
            onChange={(e) => {
              setReturnDate(e.target.value);
              setIsAvailable(null);
              setAvailabilityMessage("");
            }}
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
          />
        </div>

        {/* Return Time */}
        <div>
          <TimeSelect
            id="return-time"
            label="Return Time"
            value={returnTime}
            onChange={setReturnTime}
          />
        </div>
      </div>
      <button
        type="button"
        onClick={handleCheckAvailability}
        disabled={isCheckingAvailability}
        className="mt-5 w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isCheckingAvailability
          ? "Checking Availability..."
          : "Check Availability"}
      </button>
      {availabilityMessage && (
        <div
          className={`mt-4 flex items-center justify-between rounded-xl border p-4 ${
            isAvailable
              ? "border-green-200 bg-green-50"
              : "border-red-200 bg-red-50"
          }`}
        >
          <p
            className={`text-sm font-medium ${
              isAvailable ? "text-green-600" : "text-red-600"
            }`}
          >
            {availabilityMessage}
          </p>

          <button
            type="button"
            onClick={() => {
              setAvailabilityMessage("");
              setIsAvailable(null);
            }}
            className={`ml-4 text-xl font-bold leading-none ${
              isAvailable
                ? "text-green-600 hover:text-green-800"
                : "text-red-600 hover:text-red-800"
            }`}
            aria-label="Close message"
          >
            ×
          </button>
        </div>
      )}
      {isInvalidDateRange ? (
        <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4">
          <p className="text-sm font-medium text-red-600">
            Return date and time must be after pickup date and time.
          </p>
        </div>
      ) : (
        rentalDays > 0 && (
          <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex justify-between text-sm text-slate-600">
              <span>
                ₹{pricePerDay} × {rentalDays}{" "}
                {rentalDays === 1 ? "day" : "days"}
              </span>

              <span className="font-semibold text-slate-900">
                ₹{totalPrice}
              </span>
            </div>

            <div className="my-3 border-t border-slate-200" />

            <div className="flex justify-between">
              <span className="font-semibold text-slate-900">
                Estimated Total
              </span>

              <span className="text-lg font-bold text-slate-900">
                ₹{totalPrice}
              </span>
            </div>
          </div>
        )
      )}

      <button
        type="button"
        onClick={handleCreateBooking}
        disabled={isBooking}
        className="mt-4 w-full rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        Book now
      </button>
    </div>
  );
};

export default BookingForm;
