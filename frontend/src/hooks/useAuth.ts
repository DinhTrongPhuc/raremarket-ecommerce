import { useAuthStore } from "@store/authStore";

export const useAuth = () => {
  const {
    user,
    token,
    isLoading,
    error,
    login,
    register,
    logout,
    setUser,
    hydrate,
  } = useAuthStore();

  const isAuthenticated = !!token;

  const isBuyer = user?.role === "buyer";
  const isSeller = user?.role === "seller";
  const isAdmin = user?.role === "admin";

  return {
    user,
    token,
    isLoading,
    error,
    isAuthenticated,
    isBuyer,
    isSeller,
    isAdmin,
    login,
    register,
    logout,
    setUser,
    hydrate,
  };
};
