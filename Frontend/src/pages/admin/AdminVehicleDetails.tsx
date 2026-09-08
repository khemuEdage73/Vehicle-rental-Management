import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import Loader from "../../components/common/Loader";
import { getVehicleById } from "../../api/vehicle.api";
import type { Vehicle } from "../../types/vehicle.types";

const AdminVehicleDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVehicle = async () => {
      try {
        if (!id) {
          toast.error("Invalid vehicle ID");
          setLoading(false);
          return;
        }
        const response = await getVehicleById(id);

        setVehicle(response);
      } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
          toast.error(
            error.response?.data?.message ?? "Unable to fetch vehicle.",
          );
        } else {
          toast.error("Unable to fetch vehicle.");
        }
      } finally {
        setLoading(false);
      }
    };

    void fetchVehicle();
  }, [id]);

  if (loading) {
    return <Loader />;
  }

  if (!vehicle) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-slate-900">
            Vehicle not found
          </h2>

          <button
            type="button"
            onClick={() => navigate("/admin/vehicles")}
            className="mt-4 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
          >
            Back to Vehicles
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <button
              type="button"
              onClick={() => navigate("/admin/vehicles")}
              className="mb-3 text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              ← Back to Vehicles
            </button>

            <h1 className="text-2xl font-bold text-slate-900">
              Vehicle Details
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              View complete vehicle information.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate(`/admin/vehicles/edit/${vehicle._id}`)}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            Edit Vehicle
          </button>
        </div>

        {/* Vehicle content */}

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold text-slate-900">
            Vehicle Images
          </h2>

          {vehicle.images.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {vehicle.images.map((image, index) => (
                <div
                  key={typeof image === "string" ? image : image.publicId}
                  className="overflow-hidden rounded-lg border border-slate-200"
                >
                  <img
                    src={typeof image === "string" ? image : image.url}
                    alt={`${vehicle.basicInfo.brand} ${vehicle.basicInfo.model} ${
                      index + 1
                    }`}
                    className="h-56 w-full object-cover"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-slate-300 py-10 text-center">
              <p className="text-sm text-slate-500">
                No images uploaded for this vehicle.
              </p>
            </div>
          )}
        </div>
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold text-slate-900">
            Basic Information
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="text-sm text-slate-500">Brand</p>
              <p className="mt-1 font-medium text-slate-900">
                {vehicle.basicInfo.brand}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Model</p>
              <p className="mt-1 font-medium text-slate-900">
                {vehicle.basicInfo.model}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Variant</p>
              <p className="mt-1 font-medium text-slate-900">
                {vehicle.basicInfo.variant || "—"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Registration Number</p>
              <p className="mt-1 font-medium text-slate-900">
                {vehicle.basicInfo.registrationNumber}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Vehicle Type</p>
              <p className="mt-1 font-medium text-slate-900">
                {vehicle.basicInfo.vehicleType}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Manufacturing Year</p>
              <p className="mt-1 font-medium text-slate-900">
                {vehicle.basicInfo.manufacturingYear}
              </p>
            </div>
          </div>
        </div>
        <div className="mt-6 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold text-slate-900">
            Specifications
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="text-sm text-slate-500">Engine</p>
              <p className="mt-1 font-medium text-slate-900">
                {vehicle.specifications.engineCC
                  ? `${vehicle.specifications.engineCC} CC`
                  : "—"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Fuel Type</p>
              <p className="mt-1 font-medium text-slate-900">
                {vehicle.specifications.fuelType || "—"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Transmission</p>
              <p className="mt-1 font-medium text-slate-900">
                {vehicle.specifications.transmission || "—"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Mileage</p>
              <p className="mt-1 font-medium text-slate-900">
                {vehicle.specifications.mileage
                  ? `${vehicle.specifications.mileage} km/l`
                  : "—"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Seating Capacity</p>
              <p className="mt-1 font-medium text-slate-900">
                {vehicle.specifications.seatingCapacity}
              </p>
            </div>
          </div>
        </div>
        <div className="mt-6 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold text-slate-900">Pricing</h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-sm text-slate-500">Price Per Day</p>
              <p className="mt-1 font-medium text-slate-900">
                ₹{vehicle.pricing.pricePerDay}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Daily KM Limit</p>
              <p className="mt-1 font-medium text-slate-900">
                {vehicle.pricing.dailyKmLimit} km
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Extra KM Charge</p>
              <p className="mt-1 font-medium text-slate-900">
                ₹{vehicle.pricing.extraKmCharge} / km
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Late Return Charge</p>
              <p className="mt-1 font-medium text-slate-900">
                ₹{vehicle.pricing.lateReturnChargePerHour} / hour
              </p>
            </div>
          </div>
        </div>
        <div className="mt-6 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold text-slate-900">
            Rental Configuration
          </h2>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Category */}
            <div>
              <p className="text-sm text-slate-500">Category</p>
              <p className="mt-1 font-medium text-slate-900">
                {typeof vehicle.category === "string"
                  ? vehicle.category
                  : vehicle.category?.name || "—"}
              </p>
            </div>

            {/* Locations */}
            <div>
              <p className="text-sm text-slate-500">Available Locations</p>

              {vehicle.locations.length > 0 ? (
                <div className="mt-2 flex flex-wrap gap-2">
                  {vehicle.locations.map((location) => (
                    <span
                      key={location._id}
                      className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700"
                    >
                      {location.name}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-1 font-medium text-slate-900">—</p>
              )}
            </div>
          </div>
        </div>
        <div className="mt-6 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold text-slate-900">
            Vehicle Status
          </h2>

          <div>
            <p className="text-sm text-slate-500">Current Status</p>

            <span
              className={`mt-2 inline-flex rounded-full px-3 py-1.5 text-sm font-medium ${
                vehicle.status === "Available"
                  ? "bg-green-100 text-green-700"
                  : vehicle.status === "Booked"
                    ? "bg-yellow-100 text-yellow-700"
                    : vehicle.status === "Rented"
                      ? "bg-blue-100 text-blue-700"
                      : vehicle.status === "Maintainance"
                        ? "bg-orange-100 text-orange-700"
                        : "bg-slate-100 text-slate-700"
              }`}
            >
              {vehicle.status}
            </span>
          </div>
        </div>
        <div className="mt-6 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold text-slate-900">
            Record Information
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <p className="text-sm text-slate-500">Created At</p>
              <p className="mt-1 font-medium text-slate-900">
                {new Date(vehicle.createdAt).toLocaleString()}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Last Updated</p>
              <p className="mt-1 font-medium text-slate-900">
                {new Date(vehicle.updatedAt).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminVehicleDetails;
