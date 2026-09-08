import api from "./axios";

export interface DashboardStats {
  totalAvailableBikes: number;
  totalCustomers: number;
  totalLocations: number;
}

interface DashboardStatsResponse {
  success: boolean;
  data: DashboardStats;
}

export const getDashboardStats = async (): Promise<DashboardStats> => {
  const response = await api.get<DashboardStatsResponse>("/dashboard");

  return response.data.data;
};