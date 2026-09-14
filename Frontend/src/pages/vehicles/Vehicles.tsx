import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";

import { AppDispatch, RootState } from "../../redux/store";
import { fetchVehicles } from "../../redux/slices/vehicleSlice";
import { checkAvailability } from "../../api/booking.api";
import { Vehicle } from "../../types/vehicle.types";

import VehicleCard from "../../components/Vehicles/VehicleCard";
import Loader from "../../components/common/Loader";

const Vehicles = () => {
  const [filteredVehicles, setFilteredVehicles] = useState<Vehicle[]>([]);

  const dispatch = useDispatch<AppDispatch>();
  const [searchParams] = useSearchParams();

  const locationId = searchParams.get("location");
  const pickupDate = searchParams.get("pickupDate");
  const pickupTime = searchParams.get("pickupTime");
  const dropoffDate = searchParams.get("dropoffDate");
  const dropoffTime = searchParams.get("dropoffTime");
  const { vehicles, loading, error } = useSelector(
    (state: RootState) => state.vehicle,
  );

  useEffect(() => {
    dispatch(fetchVehicles());
  }, [dispatch]);

  useEffect(() => {
    const filterVehicles = async () => {
      if (loading) {
        return;
      }

      if (
        !locationId ||
        !pickupDate ||
        !pickupTime ||
        !dropoffDate ||
        !dropoffTime
      ) {
        setFilteredVehicles(vehicles);
        return;
      }

      const locationVehicles = vehicles.filter(
        (vehicle) =>
          vehicle.basicInfo.vehicleType === "Bike" &&
          vehicle.locations.some((location) => location._id === locationId),
      );

      const availabilityResults = await Promise.all(
        locationVehicles.map(async (vehicle) => {
          try {
            const response = await checkAvailability({
              vehicle: vehicle._id,
              pickupLocation: locationId,
              pickupDate: `${pickupDate}T${pickupTime}`,
              expectedReturnDate: `${dropoffDate}T${dropoffTime}`,
            });

            return {
              vehicle,
              available: response.data.available,
            };
          } catch {
            return {
              vehicle,
              available: false,
            };
          }
        }),
      );

      const availableVehicles = availabilityResults
        .filter((result) => result.available)
        .map((result) => result.vehicle);

      setFilteredVehicles(availableVehicles);
    };

    void filterVehicles();
  }, [
    vehicles,
    loading,
    locationId,
    pickupDate,
    pickupTime,
    dropoffDate,
    dropoffTime,
  ]);

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Page Header  */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            Find your ride
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
            Browse Bikes
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
            Choose from our collection of well-maintained bikes and find the
            perfect ride for your journey.
          </p>
        </div>
      </section>

      {/* Vehicles  */}
      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        {/* loading */}
        {loading && (
          <div className="flex min-h-[300px] items-center justify-center">
            <Loader />
          </div>
        )}
        {/* Error */}
        {!loading && error && (
          <div className="mx-auto max-w-lg rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-center">
            <p className="text-sm font-medium text-red-600">{error}</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredVehicles.length === 0 && (
          <div className="flex min-h-[300px] items-center justify-center">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-2xl">
                🏍️
              </div>

              <h2 className="mt-4 text-lg font-semibold text-slate-900">
                No bikes available
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                We couldn't find any bikes available for rental right now.
              </p>
            </div>
          </div>
        )}

        {/* Vehicle Grid */}
        {!loading && !error && filteredVehicles.length > 0 && (
          <>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-slate-500">
                Showing{" "}
                <span className="font-semibold text-slate-800">
                  {filteredVehicles.length}
                </span>{" "}
                bikes
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredVehicles.map((vehicle) => (
                <VehicleCard
                  key={vehicle._id}
                  vehicle={vehicle}
                  isAvailableForBooking={true}
                />
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  );
};

export default Vehicles;
