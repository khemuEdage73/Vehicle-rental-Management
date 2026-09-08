import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { RootState } from "../../redux/store";
import BookingForm from "../../components/bookings/BookingForm";

const VehicleDetails = () => {
  const { id } = useParams();

  const vehicle = useSelector((state: RootState) =>
    state.vehicle.vehicles.find((vehicle) => vehicle._id === id),
  );

  if (!vehicle) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <div className="text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 text-4xl">
            🏍️
          </div>

          <h1 className="mt-5 text-2xl font-bold text-slate-900">
            Vehicle not found
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            The bike you're looking for doesn't exist or is no longer available.
          </p>

          <Link
            to="/vehicles"
            className="mt-6 inline-flex rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Back to Bikes
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Top navigation / breadcrumb */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-5 lg:px-8">
          <Link
            to="/vehicles"
            className="text-sm font-medium text-slate-500 transition hover:text-blue-600"
          >
            ← Back to Bikes
          </Link>
        </div>
      </section>

      {/* Vehicle Details */}
      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          {/* Image */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
              {vehicle.images?.length > 0 ? (
                <img
                  src={vehicle.images[0].url}
                  alt={`${vehicle.basicInfo.brand} ${vehicle.basicInfo.model}`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <span className="text-7xl">🏍️</span>
                </div>
              )}

              <div className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-1.5 text-xs font-semibold text-blue-600 shadow-sm">
                {vehicle.basicInfo.vehicleType}
              </div>

              <div
                className={`absolute right-5 top-5 rounded-full px-4 py-1.5 text-xs font-semibold ${
                  vehicle.status === "Available"
                    ? "bg-green-50 text-green-600"
                    : "bg-red-50 text-red-600"
                }`}
              >
                {vehicle.status}
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
              {vehicle.basicInfo.brand}
            </p>

            <h1 className="mt-2 text-3xl font-bold text-[#0F172A] sm:text-4xl">
              {vehicle.basicInfo.model}
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              {vehicle.basicInfo.variant} ·{" "}
              {vehicle.basicInfo.manufacturingYear}
            </p>

            {/* Price */}
            <div className="mt-7 rounded-2xl bg-[#0F172A] p-6">
              <p className="text-sm text-slate-400">Rental price</p>

              <div className="mt-1 flex items-end gap-2">
                <span className="text-3xl font-bold text-white">
                  ₹{vehicle.pricing.pricePerDay}
                </span>

                <span className="mb-1 text-sm text-slate-400">/ day</span>
              </div>
            </div>

            {/* Quick specs */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs text-slate-400">Engine</p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {vehicle.specifications.engineCC} CC
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs text-slate-400">Fuel</p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {vehicle.specifications.fuelType}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs text-slate-400">Mileage</p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {vehicle.specifications.mileage} km/l
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs text-slate-400">Transmission</p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {vehicle.specifications.transmission}
                </p>
              </div>
            </div>

            {/* Book */}
            <BookingForm
              vehicleId={vehicle._id}
              locations={vehicle.locations}
              pricePerDay={vehicle.pricing.pricePerDay}
            />
          </div>
        </div>

        {/* More Information */}
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {/* Specifications */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#0F172A]">
              Vehicle Specifications
            </h2>

            <div className="mt-5 divide-y divide-slate-100">
              <div className="flex items-center justify-between py-3">
                <span className="text-sm text-slate-500">Brand</span>
                <span className="text-sm font-semibold text-slate-800">
                  {vehicle.basicInfo.brand}
                </span>
              </div>

              <div className="flex items-center justify-between py-3">
                <span className="text-sm text-slate-500">Model</span>
                <span className="text-sm font-semibold text-slate-800">
                  {vehicle.basicInfo.model}
                </span>
              </div>

              <div className="flex items-center justify-between py-3">
                <span className="text-sm text-slate-500">Variant</span>
                <span className="text-sm font-semibold text-slate-800">
                  {vehicle.basicInfo.variant}
                </span>
              </div>

              <div className="flex items-center justify-between py-3">
                <span className="text-sm text-slate-500">
                  Manufacturing Year
                </span>
                <span className="text-sm font-semibold text-slate-800">
                  {vehicle.basicInfo.manufacturingYear}
                </span>
              </div>

              <div className="flex items-center justify-between py-3">
                <span className="text-sm text-slate-500">Seating Capacity</span>
                <span className="text-sm font-semibold text-slate-800">
                  {vehicle.specifications.seatingCapacity}
                </span>
              </div>
            </div>
          </div>

          {/* Rental Information */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#0F172A]">
              Rental Information
            </h2>

            <div className="mt-5 divide-y divide-slate-100">
              <div className="flex items-center justify-between py-3">
                <span className="text-sm text-slate-500">Price per day</span>
                <span className="text-sm font-semibold text-blue-600">
                  ₹{vehicle.pricing.pricePerDay}
                </span>
              </div>

              <div className="flex items-center justify-between py-3">
                <span className="text-sm text-slate-500">Daily KM limit</span>
                <span className="text-sm font-semibold text-slate-800">
                  {vehicle.pricing.dailyKmLimit} km
                </span>
              </div>

              <div className="flex items-center justify-between py-3">
                <span className="text-sm text-slate-500">Extra KM charge</span>
                <span className="text-sm font-semibold text-slate-800">
                  ₹{vehicle.pricing.extraKmCharge}/km
                </span>
              </div>

              <div className="flex items-center justify-between py-3">
                <span className="text-sm text-slate-500">
                  Late return charge
                </span>
                <span className="text-sm font-semibold text-slate-800">
                  ₹{vehicle.pricing.lateReturnChargePerHour}/hr
                </span>
              </div>
            </div>
          </div>
        </div>
        {/* Available Locations */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-[#0F172A]">
            Available Pickup Locations
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Choose a location where you would like to pick up this bike.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {vehicle.locations
              .filter((location) => location.isActive)
              .map((location) => (
                <div
                  key={location._id}
                  className="rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-lg">
                      📍
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">
                        {location.name}
                      </h3>

                      <p className="mt-1 text-xs text-slate-500">
                        {location.address}
                      </p>

                      <p className="mt-1 text-xs font-medium text-blue-600">
                        {location.city}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default VehicleDetails;
