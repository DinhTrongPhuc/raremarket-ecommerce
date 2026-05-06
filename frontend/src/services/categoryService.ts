import type { Category } from "@types";
import { apiClient } from "./apiClient";

export const categoryService = {
  getAll: async (): Promise<Category[]> => {
    const response = await apiClient.get<any>("/categories");
    return response.data.data;
  },
};
