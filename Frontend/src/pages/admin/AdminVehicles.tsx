import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { getVehicles, deactivateVehicle } from "../../api/vehicle.api";
import type { Vehicle } from "../../types/vehicle.types";
import Loader from "../../components/common/Loader";

const AdminVehicles = () => {
  const navigate = useNavigate();

  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [showDeactivateModal, setShowDeactivateModal] = useState(false);
  const [vehicleToDeactivate, setVehicleToDeactivate] = useState<string | null>(
    null,
  );
  const [isDeactivating, setIsDeactivating] = useState(false);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const data = await getVehicles();
        setVehicles(data);
      } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
          toast.error(
            error.response?.data?.message ?? "Unable to fetch vehicles.",
          );
        } else {
          toast.error("Unable to fetch vehicles.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchVehicles();
  }, []);

  if (loading) {
    return <Loader />;
  }

  const handleDeactivate = async () => {
    if (!vehicleToDeactivate) return;

    try {
      setIsDeactivating(true);

      await deactivateVehicle(vehicleToDeactivate);

      toast.success("Vehicle deactivated successfully.");

      setShowDeactivateModal(false);
      setVehicleToDeactivate(null);

      const updatedVehicles = await getVehicles();
      setVehicles(updatedVehicles);
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ?? "Unable to deactivate vehicle.",
        );
      } else {
        toast.error("Unable to deactivate vehicle.");
      }
    } finally {
      setIsDeactivating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Vehicles</h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage your rental vehicles
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/admin/vehicles/addVehicle")}
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            + Add Vehicle
          </button>
        </div>

        {/* Empty State */}
        {vehicles.length === 0 ? (
          <div className="flex min-h-[300px] items-center justify-center rounded-xl border border-slate-200 bg-white">
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-xl">
                🏍️
              </div>

              <h2 className="mt-4 text-lg font-semibold text-slate-900">
                No vehicles found
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Add your first vehicle to get started.
              </p>

              <button
                type="button"
                onClick={() => navigate("/admin/vehicles/add")}
                className="mt-5 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Add Vehicle
              </button>
            </div>
          </div>
        ) : (
          /* Vehicle Table */
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="border-b border-slate-200 bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold text-slate-600">
                      Vehicle
                    </th>

                    <th className="px-6 py-4 text-left font-semibold text-slate-600">
                      Registration
                    </th>

                    <th className="px-6 py-4 text-left font-semibold text-slate-600">
                      Type
                    </th>

                    <th className="px-6 py-4 text-left font-semibold text-slate-600">
                      Price / Day
                    </th>

                    <th className="px-6 py-4 text-left font-semibold text-slate-600">
                      Status
                    </th>

                    <th className="px-6 py-4 text-right font-semibold text-slate-600">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {vehicles.map((vehicle) => (
                    <tr
                      key={vehicle._id}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold text-slate-900">
                            {vehicle.basicInfo.brand} {vehicle.basicInfo.model}
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            {vehicle.basicInfo.variant || "-"}
                          </p>
                        </div>
                      </td>

                      <td className="px-6 py-4 font-medium text-slate-700">
                        {vehicle.basicInfo.registrationNumber}
                      </td>

                      <td className="px-6 py-4 text-slate-600">
                        {vehicle.basicInfo.vehicleType}
                      </td>

                      <td className="px-6 py-4 font-medium text-slate-700">
                        ₹{vehicle.pricing.pricePerDay.toLocaleString("en-IN")}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            vehicle.status === "Available"
                              ? "bg-green-100 text-green-700"
                              : vehicle.status === "Rented"
                                ? "bg-blue-100 text-blue-700"
                                : vehicle.status === "Booked"
                                  ? "bg-yellow-100 text-yellow-700"
                                  : vehicle.status === "Maintainance"
                                    ? "bg-orange-100 text-orange-700"
                                    : "bg-red-100 text-red-700"
                          }`}
                        >
                          {vehicle.status}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center gap-3">
                          <Link
                            to={`/admin/vehicles/${vehicle._id}`}
                            className="text-sm font-medium text-blue-600 hover:text-blue-700"
                          >
                            View
                          </Link>

                          <Link
                            to={`/admin/vehicles/edit/${vehicle._id}`}
                            className="text-sm font-medium text-green-600 hover:text-green-700"
                          >
                            Edit
                          </Link>
                          {vehicle.status !== "Inactive" && (
                            <button
                              type="button"
                              onClick={() => {
                                setVehicleToDeactivate(vehicle._id);
                                setShowDeactivateModal(true);
                              }}
                              className="text-sm font-medium text-red-600 hover:text-red-700"
                            >
                              Deactivate
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
      {showDeactivateModal && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="deactivate-vehicle-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <h2
              id="deactivate-vehicle-title"
              className="text-xl font-bold text-slate-900"
            >
              Deactivate Vehicle?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Are you sure you want to deactivate this vehicle?
              <br />
              This vehicle will no longer be available for new bookings.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={isDeactivating}
                onClick={() => {
                  setShowDeactivateModal(false);
                  setVehicleToDeactivate(null);
                }}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Keep Vehicle
              </button>

              <button
                type="button"
                disabled={isDeactivating}
                onClick={() => void handleDeactivate()}
                className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isDeactivating ? "Deactivating..." : "Deactivate Vehicle"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminVehicles;
