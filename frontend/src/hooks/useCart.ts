import { useCartStore } from "@store/cartStore";

export const useCart = () => {
  const {
    cart,
    addToCart,
    removeFromCart,
    updateCartItem,
    clearCart,
    getTotalPrice,
    getTotalItems,
  } = useCartStore();

  return {
    cart,
    addToCart,
    removeFromCart,
    updateCartItem,
    clearCart,
    totalPrice: getTotalPrice(),
    totalItems: getTotalItems(),
  };
};
