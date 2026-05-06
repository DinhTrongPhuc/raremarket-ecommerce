import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Cart } from "@types";

interface CartStore {
  cart: Cart | null;
  addToCart: (
    productId: string,
    productName: string,
    price: number,
    quantity: number,
  ) => void;
  removeFromCart: (productId: string) => void;
  updateCartItem: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

const recalculateCart = (cart: Cart): Cart => {
  const items = cart.items.filter((item) => item.quantity > 0);

  return {
    ...cart,
    items,
    totalItems: items.reduce((acc, item) => acc + item.quantity, 0),
    totalPrice: items.reduce((acc, item) => acc + item.price * item.quantity, 0),
    updatedAt: new Date(),
  };
};

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      cart: null,

      addToCart: (
        productId: string,
        productName: string,
        price: number,
        quantity: number,
      ) => {
        set((state) => {
          const baseCart =
            state.cart ??
            ({
              id: `cart-${Date.now()}`,
              userId: "",
              items: [],
              totalItems: 0,
              totalPrice: 0,
              updatedAt: new Date(),
            } satisfies Cart);

          const existingItem = baseCart.items.find(
            (item) => item.productId === productId,
          );

          const items = existingItem
            ? baseCart.items.map((item) =>
                item.productId === productId
                  ? { ...item, quantity: item.quantity + quantity }
                  : item,
              )
            : [...baseCart.items, { productId, productName, price, quantity }];

          return {
            cart: recalculateCart({
              ...baseCart,
              items,
            }),
          };
        });
      },

      removeFromCart: (productId: string) => {
        set((state) => {
          if (!state.cart) return state;

          return {
            cart: recalculateCart({
              ...state.cart,
              items: state.cart.items.filter((item) => item.productId !== productId),
            }),
          };
        });
      },

      updateCartItem: (productId: string, quantity: number) => {
        set((state) => {
          if (!state.cart) return state;

          return {
            cart: recalculateCart({
              ...state.cart,
              items: state.cart.items.map((item) =>
                item.productId === productId ? { ...item, quantity } : item,
              ),
            }),
          };
        });
      },

      clearCart: () => {
        set({ cart: null });
      },

      getTotalPrice: () => {
        const state = get();
        return state.cart?.totalPrice || 0;
      },

      getTotalItems: () => {
        const state = get();
        return state.cart?.totalItems || 0;
      },
    }),
    {
      name: "raremarket-cart",
    },
  ),
);
