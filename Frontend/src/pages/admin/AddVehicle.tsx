import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import VehicleForm from "../../components/admin/VehicleForm";
import { createVehicle, type CreateVehiclePayload } from "../../api/vehicle.api";

const AddVehicle = () => {
  const navigate = useNavigate();
const handleSubmit = async (data: CreateVehiclePayload) => {
  try {
    await createVehicle(data);

    toast.success("Vehicle added successfully.");

    navigate("/admin/vehicles");
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      toast.error(
        error.response?.data?.message ?? "Unable to add vehicle.",
      );
    } else {
      toast.error("Unable to add vehicle.");
    }

    throw error;
  }
};

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6">
          <button
            type="button"
            onClick={() => navigate("/admin/vehicles")}
            className="mb-4 text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            ← Back to Vehicles
          </button>

          <h1 className="text-2xl font-bold text-slate-900">
            Add Vehicle
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Add a new vehicle to your rental fleet.
          </p>
        </div>

        <VehicleForm
          onSubmit={handleSubmit}
          submitLabel="Add Vehicle"
        />
      </div>
    </div>
  );
};

export default AddVehicle;