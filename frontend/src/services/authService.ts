import { apiClient } from "./apiClient";
import type { User } from "@types";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: "buyer" | "seller";
}

export interface LoginResponse {
  user: User;
  token: string;
  expiresIn: string;
}

export const authService = {
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    const response = await apiClient.post<any>("/auth/login", data);
    return {
      user: response.data.user,
      token: response.data.token,
      expiresIn: response.data.expiresIn,
    };
  },

  register: async (data: RegisterRequest): Promise<User> => {
    const response = await apiClient.post<any>("/auth/register", data);
    return response.data.user;
  },

  getProfile: async (): Promise<User> => {
    const response = await apiClient.get<any>("/auth/profile");
    return response.data.user;
  },

  updateProfile: async (data: Partial<User>): Promise<User> => {
    const response = await apiClient.put<any>("/auth/profile", data);
    return response.data.user;
  },

  logout: (): void => {
    localStorage.removeItem("raremarket_auth_token");
  },
};
