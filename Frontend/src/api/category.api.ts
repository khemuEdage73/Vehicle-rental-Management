import api from "./axios";
import type { Category } from "../types/vehicle.types";

interface CategoryResponse {
  success: boolean;
  data: Category[];
}

export const getCategories = async (): Promise<Category[]> => {
  const response = await api.get<CategoryResponse>("/categories");

  return response.data.data;
};