import { useState } from "react";
import { Location } from "../../types/vehicle.types";


interface BookingFormProps {
  vehicleId: string;
  locations: Location[];
  pricePerDay: number;
}

const BookingForm = ({ locations, pricePerDay }: BookingFormProps) => {
  const [selectedLocation, setSelectedLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  

  const getLocalDateTime = () => {
    const now = new Date();

    const offset = now.getTimezoneOffset();
    const localDate = new Date(now.getTime() - offset * 60 * 1000);

    return localDate.toISOString().slice(0, 16);
  };

  const minDateTime = getLocalDateTime();

  const rentalDays =
    pickupDate && returnDate
      ? Math.ceil(
          (new Date(returnDate).getTime() - new Date(pickupDate).getTime()) /
            (1000 * 60 * 60 * 24),
        )
      : 0;

  const isInvalidDateRange =
    pickupDate && returnDate && new Date(returnDate) <= new Date(pickupDate);

  const totalPrice = rentalDays > 0 ? rentalDays * pricePerDay : 0;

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
          onChange={(e) => setSelectedLocation(e.target.value)}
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
            Pickup Date & Time
          </label>

          <input
            id="pickupDate"
            type="datetime-local"
            min={minDateTime}
            value={pickupDate}
            onChange={(e) => {
              setPickupDate(e.target.value);

              if (returnDate && e.target.value >= returnDate) {
                setReturnDate("");
              }
            }}
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
          />
        </div>

        {/* Return Date */}
        <div>
          <label
            htmlFor="returnDate"
            className="block text-sm font-semibold text-slate-700"
          >
            Return Date & Time
          </label>

          <input
            id="returnDate"
            type="datetime-local"
            min={pickupDate || minDateTime}
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
          />
        </div>
      </div>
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
    </div>
  );
};

export default BookingForm;
