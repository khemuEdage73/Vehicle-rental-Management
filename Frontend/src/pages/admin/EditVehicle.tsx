import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import Loader from "../../components/common/Loader";
import VehicleForm from "../../components/admin/VehicleForm";
import {
  getVehicleById,
  updateVehicle,
  type UpdateVehiclePayload,
} from "../../api/vehicle.api";
import { Vehicle } from "../../types/vehicle.types";

const EditVehicle = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVehicle = async () => {
      if (!id) {
        toast.error("Invalid Vehicle Id");
        setLoading(false);
        return;
      }

      try {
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

  const handleSubmit = async (data: UpdateVehiclePayload) => {
    if (!id) {
      return;
    }
    try {
      await updateVehicle(id, data);
      toast.success("Vehicle Updated Successfully");
      navigate("/admin/vehicles");
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ?? "Unable to update vehicle.",
        );
      } else {
        toast.error("Unable to update vehicle.");
      }

      throw error;
    }
  };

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

  const initialData = {
    basicInfo: vehicle.basicInfo,
    specifications: vehicle.specifications,
    pricing: vehicle.pricing,
    category:
      typeof vehicle.category === "string"
        ? vehicle.category
        : vehicle.category._id,
    locations: vehicle.locations.map((location) =>
      typeof location === "string" ? location : location._id,
    ),
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6">
          <button
            type="button"
            onClick={() => navigate("/admin/vehicles")}
            className="mb-4 text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            ← Back to Vehicles
          </button>

          <h1 className="text-2xl font-bold text-slate-900">Edit Vehicle</h1>

          <p className="mt-1 text-sm text-slate-500">
            Update vehicle information and rental configuration.
          </p>
        </div>

        <VehicleForm
          initialData={initialData}
          onSubmit={handleSubmit}
          submitLabel="Update Vehicle"
        />
      </div>
    </div>
  );
};

export default EditVehicle;
