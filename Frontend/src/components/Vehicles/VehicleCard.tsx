import { useNavigate } from "react-router-dom";
import { Vehicle } from "../../types/vehicle.types";

interface VehicleCardProps {
  vehicle: Vehicle;
}

const VehicleCard = ({ vehicle }: VehicleCardProps) => {
  const navigate = useNavigate();
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Image */}
      <div className="relative h-56 overflow-hidden bg-slate-100">
        <img
          src={
            vehicle.images[0]?.url ||
            "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=80"
          }
          alt={vehicle.basicInfo.model}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        {/* Status */}
        <div className="absolute left-4 top-4">
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              vehicle.status === "Available"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {vehicle.status}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-blue-600">
              {vehicle.basicInfo.vehicleType}
            </p>

            <h3 className="mt-1 text-lg font-bold text-slate-900">
              {vehicle.basicInfo.model}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              {vehicle.basicInfo.brand} · {vehicle.basicInfo.model}
            </p>
          </div>

          <div className="text-right">
            <p className="text-lg font-bold text-slate-900">
              ₹{vehicle.pricing.pricePerDay}
            </p>

            <p className="text-xs text-slate-400">/ day</p>
          </div>
        </div>

        {/* Details */}
        <div className="mt-5 border-t border-slate-100 pt-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">Registration</span>

            <span className="text-xs font-medium text-slate-600">
              {vehicle.basicInfo.registrationNumber}
            </span>
          </div>
        </div>

        {/* Action */}
        <button
          type="button"
          onClick={() => navigate(`/vehicles/${vehicle._id}`)}
          disabled={vehicle.status !== "Available"}
          className="mt-5 w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {vehicle.status === "Available"
            ? "View Details"
            : "Currently Unavailable"}
        </button>
      </div>
    </article>
  );
};

export default VehicleCard;
