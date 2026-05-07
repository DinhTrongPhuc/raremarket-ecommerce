import { apiClient } from "./apiClient";
import type { CartItem } from "@types";

export type PaymentProvider = "momo" | "zalopay";

export interface CreatePaymentRequest {
  items: CartItem[];
  shippingAddress: string;
}

export interface CreatePaymentResponse {
  paymentUrl: string;
  transactionRef: string;
}

export const paymentService = {
  createPayment: async (
    provider: PaymentProvider,
    data: CreatePaymentRequest,
  ): Promise<CreatePaymentResponse> => {
    const response = await apiClient.post<any>(`/payments/${provider}`, data);
    return response.data;
  },
};
