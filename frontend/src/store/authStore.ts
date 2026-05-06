import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User, AuthState } from "@types";
import {
  getToken,
  setToken as persistToken,
  removeToken,
} from "@utils/helpers";
import { authService } from "@services/authService";

interface AuthStore extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  register: (
    username: string,
    email: string,
    password: string,
    firstName: string,
    lastName: string,
  ) => Promise<void>;
  logout: () => void;
  setUser: (user: User | null) => void;
  setToken: (token: string) => void;
  hydrate: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      token: getToken(),
      isLoading: false,
      error: null,

      login: async (email: string, password: string) => {
        set({ isLoading: true, error: null });
        try {
          const response = await authService.login({ email, password });
          persistToken(response.token);
          set({ user: response.user, token: response.token, isLoading: false });
        } catch (error: any) {
          set({ error: error.message, isLoading: false });
          throw error;
        }
      },

      register: async (
        username: string,
        email: string,
        password: string,
        firstName: string,
        lastName: string,
      ) => {
        set({ isLoading: true, error: null });
        try {
          await authService.register({
            username,
            email,
            password,
            firstName,
            lastName,
          });
          set({ isLoading: false });
        } catch (error: any) {
          set({ error: error.message, isLoading: false });
          throw error;
        }
      },

      logout: () => {
        removeToken();
        set({ user: null, token: null, error: null });
      },

      setUser: (user: User | null) => {
        set({ user });
      },

      setToken: (token: string) => {
        persistToken(token);
        set({ token });
      },

      hydrate: async () => {
        const token = getToken();
        if (!token) {
          set({ user: null, token: null, isLoading: false });
          return;
        }

        set({ isLoading: true, token });
        try {
          const user = await authService.getProfile();
          set({ user, token, isLoading: false });
        } catch (error) {
          removeToken();
          set({ user: null, token: null, isLoading: false });
        }
      },
    }),
    {
      name: "raremarket-auth",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
      }),
    },
  ),
);
