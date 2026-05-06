import { create } from "zustand";
import type { Product } from "@types";
import { productService } from "@services/productService";

interface ProductStore {
  products: Product[];
  selectedProduct: Product | null;
  isLoading: boolean;
  error: string | null;
  fetchProducts: (filters?: any) => Promise<void>;
  fetchProductById: (id: string) => Promise<void>;
  createProduct: (data: any) => Promise<void>;
  updateProduct: (id: string, data: any) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  setSelectedProduct: (product: Product | null) => void;
  reset: () => void;
}

export const useProductStore = create<ProductStore>((set) => ({
  products: [],
  selectedProduct: null,
  isLoading: false,
  error: null,

  fetchProducts: async (filters?: any) => {
    set({ isLoading: true, error: null });
    try {
      const response = await productService.getAll(filters);
      set({ products: response.data, isLoading: false });
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },

  fetchProductById: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const product = await productService.getById(id);
      set({ selectedProduct: product, isLoading: false });
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },

  createProduct: async (data: any) => {
    set({ isLoading: true, error: null });
    try {
      const product = await productService.create(data);
      set((state) => ({
        products: [...state.products, product],
        isLoading: false,
      }));
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
      throw error;
    }
  },

  updateProduct: async (id: string, data: any) => {
    set({ isLoading: true, error: null });
    try {
      const product = await productService.update(id, data);
      set((state) => ({
        products: state.products.map((p) => (p.id === id ? product : p)),
        selectedProduct:
          state.selectedProduct?.id === id ? product : state.selectedProduct,
        isLoading: false,
      }));
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
      throw error;
    }
  },

  deleteProduct: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await productService.delete(id);
      set((state) => ({
        products: state.products.filter((p) => p.id !== id),
        isLoading: false,
      }));
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
      throw error;
    }
  },

  setSelectedProduct: (product: Product | null) => {
    set({ selectedProduct: product });
  },

  reset: () => {
    set({ products: [], selectedProduct: null, error: null });
  },
}));
