import { apiClient } from "./apiClient";
import type { Order } from "@types";

export interface CreateOrderRequest {
  productId: string;
  quantity: number;
  shippingAddress: string;
  paymentMethod: string;
}

export interface UpdateOrderRequest {
  status?:
    | "pending"
    | "confirmed"
    | "shipped"
    | "delivered"
    | "cancelled"
    | "refunded";
  trackingNumber?: string;
}

export const orderService = {
  create: async (data: CreateOrderRequest): Promise<Order> => {
    const response = await apiClient.post<any>("/orders", data);
    return response.data.order;
  },

  getById: async (id: string): Promise<Order> => {
    const response = await apiClient.get<any>(`/orders/${id}`);
    return response.data.order;
  },

  getMyOrders: async (page?: number, limit?: number): Promise<any> => {
    const response = await apiClient.get("/orders/user/my-orders", {
      params: { page, limit },
    });
    return response.data;
  },

  update: async (id: string, data: UpdateOrderRequest): Promise<Order> => {
    const response = await apiClient.put<any>(`/orders/${id}`, data);
    return response.data.order;
  },

  cancel: async (id: string): Promise<Order> => {
    const response = await apiClient.put<any>(`/orders/${id}/cancel`, {});
    return response.data.order;
  },
};
