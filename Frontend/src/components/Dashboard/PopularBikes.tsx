import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Vehicle } from "../../types/vehicle.types";
import { getVehicles,  } from "../../api/vehicleApi";
const PopularBikes = () => {
  const [bikes, setBikes] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPopularBikes = async () => {
      try {
        const vehicles = await getVehicles();

        const availableBikes = vehicles
          .filter(
            (vehicle) =>
              vehicle.basicInfo.vehicleType === "Bike" &&
              vehicle.status === "Available",
          )
          .slice(0, 3);

        setBikes(availableBikes);
      } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
          console.error(
            error.response?.data?.message ?? "Unable to fetch bikes.",
          );
        } else {
          console.error("Unable to fetch bikes.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchPopularBikes();
  }, []);

  return (
    <section className="bg-slate-50 px-6 py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
              Explore our fleet
            </p>

            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Popular bikes
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
              Find the perfect bike for your next trip. Choose from our
              most popular rides.
            </p>
          </div>

          <Link
            to="/vehicles"
            className="text-sm font-semibold text-blue-600 transition hover:text-blue-700"
          >
            View all bikes →
          </Link>
        </div>

        {/* Loading */}
        {loading && (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-[420px] animate-pulse rounded-2xl bg-white"
              />
            ))}
          </div>
        )}

        {/* Empty */}
        {!loading && bikes.length === 0 && (
          <div className="mt-10 rounded-2xl bg-white px-6 py-12 text-center shadow-sm">
            <p className="text-slate-500">
              No bikes are currently available.
            </p>
          </div>
        )}

        {/* Bikes */}
        {!loading && bikes.length > 0 && (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {bikes.map((bike) => (
              <div
                key={bike._id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden bg-slate-100">
                  <img
                    src={bike.images?.[0]}
                    alt={`${bike.basicInfo.brand} ${bike.basicInfo.model}`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 backdrop-blur">
                    {bike.basicInfo.vehicleType}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-slate-900">
                    {bike.basicInfo.brand} {bike.basicInfo.model}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {bike.basicInfo.variant}
                  </p>

                  {/* Specifications */}
                  <div className="mt-4 flex items-center gap-5 text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                      ⚙️ {bike.specifications.transmission}
                    </span>

                    <span className="flex items-center gap-1.5">
                      ⛽ {bike.specifications.mileage} km/l
                    </span>
                  </div>

                  {/* Price */}
                  <div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-5">
                    <div>
                      <span className="text-2xl font-bold text-slate-900">
                        ₹{bike.pricing.pricePerDay}
                      </span>

                      <span className="ml-1 text-sm text-slate-500">
                        / day
                      </span>
                    </div>

                    <Link
                      to={`/vehicles/${bike._id}`}
                      className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                      View Bike
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default PopularBikes;