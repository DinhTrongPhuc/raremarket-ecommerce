import type { Review } from "@types";
import { apiClient } from "./apiClient";

export interface CreateReviewRequest {
  productId: string;
  rating: number;
  comment: string;
}

export const reviewService = {
  getByProductId: async (productId: string): Promise<Review[]> => {
    const response = await apiClient.get<any>(`/reviews/product/${productId}`);
    return response.data.data;
  },

  create: async (data: CreateReviewRequest): Promise<Review> => {
    const response = await apiClient.post<any>("/reviews", data);
    return response.data.review;
  },
};
