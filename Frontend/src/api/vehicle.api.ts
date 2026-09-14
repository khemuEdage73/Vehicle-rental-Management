import api from "./axios";
import type { Vehicle, VehicleBasicInfo, VehiclePricing, VehicleSpecifications } from "../types/vehicle.types";

export interface CreateVehiclePayload {
  basicInfo: VehicleBasicInfo;
  specifications: VehicleSpecifications;
  pricing: VehiclePricing;
  category: string;
  locations: string[];
  images: File[];
  status: "Available";
}

export interface UpdateVehiclePayload {
  basicInfo: VehicleBasicInfo;
  specifications: VehicleSpecifications;
  pricing: VehiclePricing;
  category: string;
  locations: string[];
  images: File[];
  status?: "Available";
}

export const getVehicles = async():Promise<Vehicle[]>=>{
    const response = await api.get("/vehicles/fetchVehicles");
    return response.data.data
}

export const getActiveVehicles = async (): Promise<Vehicle[]> => {
  const response = await api.get("/vehicles/fetchActiveVehicles");
  return response.data.data;
};

export const getVehicleById = async(id: string): Promise<Vehicle> =>{
  const response = await api.get(`vehicles/${id}`);
  return response.data.data
}


export interface CreateVehicleResponse {
  success: boolean;
  message: string;
  data: Vehicle;
}


export const createVehicle = async (
  payload: CreateVehiclePayload,
): Promise<CreateVehicleResponse> => {
  const formData = new FormData();

  formData.append("basicInfo", JSON.stringify(payload.basicInfo));
  formData.append(
    "specifications",
    JSON.stringify(payload.specifications),
  );
  formData.append("pricing", JSON.stringify(payload.pricing));

  formData.append("category", payload.category);

  payload.locations.forEach((location) => {
    formData.append("locations", location);
  });

  formData.append("status", payload.status);

  payload.images.forEach((image) => {
    formData.append("images", image);
  });

  const response = await api.post<CreateVehicleResponse>(
    "/vehicles/addVehicle",
    formData,
  );

  return response.data;
};

export interface UpdateVehicleResponse {
  success: boolean;
  message: string;
  data: Vehicle;
}

export const updateVehicle = async (
  vehicleId: string,
  payload: UpdateVehiclePayload,
): Promise<UpdateVehicleResponse> => {
  const formData = new FormData();

  formData.append("basicInfo", JSON.stringify(payload.basicInfo));
  formData.append("specifications", JSON.stringify(payload.specifications));
  formData.append("pricing", JSON.stringify(payload.pricing));
  formData.append("category", payload.category);
  
  if (payload.status) {
    formData.append("status", payload.status);
  }

  payload.locations.forEach((location) => {
    formData.append("locations", location);
  });

  payload.images.forEach((image) => {
    formData.append("images", image);
  });

  const response = await api.patch<UpdateVehicleResponse>(
    `/vehicles/${vehicleId}`,
    formData,
  );

  return response.data;
};


export const deactivateVehicle = async (
  vehicleId: string,
): Promise<UpdateVehicleResponse> => {
  const response = await api.patch<UpdateVehicleResponse>(
    `/vehicles/${vehicleId}/deactivate`,
  );

  return response.data;
};


export interface SearchVehiclesParams {
  location: string;
  pickupDate: string;
  pickupTime: string;
  dropoffDate: string;
  dropoffTime: string;
}

export const searchAvailableVehicles = async (
  params: SearchVehiclesParams,
): Promise<Vehicle[]> => {
  const response = await api.get<{
    success: boolean;
    data: Vehicle[];
  }>("/vehicles/search", {
    params,
  });

  return response.data.data;
};