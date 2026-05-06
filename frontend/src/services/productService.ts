import { apiClient } from "./apiClient";
import type { Product, FilterOptions } from "@types";

export interface CreateProductRequest {
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  images?: string[];
}

export interface UpdateProductRequest {
  name?: string;
  description?: string;
  price?: number;
  category?: string;
  stock?: number;
  images?: string[];
  isFeatured?: boolean;
  isActive?: boolean;
}

export const productService = {
  getAll: async (filters?: FilterOptions): Promise<any> => {
    const response = await apiClient.get("/products", { params: filters });
    return response.data;
  },

  getById: async (id: string): Promise<Product> => {
    const response = await apiClient.get<any>(`/products/${id}`);
    return response.data.product;
  },

  create: async (data: CreateProductRequest): Promise<Product> => {
    const response = await apiClient.post<any>("/products", data);
    return response.data.product;
  },

  update: async (id: string, data: UpdateProductRequest): Promise<Product> => {
    const response = await apiClient.put<any>(`/products/${id}`, data);
    return response.data.product;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/products/${id}`);
  },

  search: async (query: string): Promise<Product[]> => {
    const response = await apiClient.get<any>("/products", {
      params: { search: query },
    });
    return response.data.data;
  },
};
