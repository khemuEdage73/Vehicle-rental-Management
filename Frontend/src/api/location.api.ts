import api from "./axios";
import type { Location } from "../types/vehicle.types";

interface LocationResponse {
  success: boolean;
  data: Location[];
}

export const getLocations = async (): Promise<Location[]> => {
  const response = await api.get<LocationResponse>("/locations");

  return response.data.data;
};