import { create } from "zustand";
import type { Category } from "@types";
import { categoryService } from "@services/categoryService";

interface CategoryStore {
  categories: Category[];
  isLoading: boolean;
  error: string | null;
  fetchCategories: () => Promise<void>;
}

export const useCategoryStore = create<CategoryStore>((set) => ({
  categories: [],
  isLoading: false,
  error: null,

  fetchCategories: async () => {
    set({ isLoading: true, error: null });
    try {
      const categories = await categoryService.getAll();
      set({ categories, isLoading: false });
    } catch (error: any) {
      set({
        error: error?.response?.data?.message || error.message,
        isLoading: false,
      });
    }
  },
}));
