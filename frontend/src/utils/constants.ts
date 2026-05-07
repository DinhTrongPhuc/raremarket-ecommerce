export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";
export const JWT_TOKEN_KEY = "raremarket_auth_token";

export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  PRODUCTS: "/products",
  PRODUCT_DETAIL: "/products/:id",
  SELL_PRODUCT: "/sell",
  CART: "/cart",
  CHECKOUT: "/checkout",
  PAYMENT_RESULT: "/payment-result",
  ORDERS: "/orders",
  ORDER_DETAIL: "/orders/:id",
  PROFILE: "/profile",
  SELLER_DASHBOARD: "/seller/dashboard",
  ADMIN_DASHBOARD: "/admin/dashboard",
};

export const PRODUCT_CATEGORIES = [
  "Electronics",
  "Fashion",
  "Home & Garden",
  "Beauty & Personal Care",
  "Sports & Outdoors",
  "Toys & Games",
  "Books & Media",
  "Food & Beverages",
  "Automotive",
  "Other",
];

export const ORDER_STATUS = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  SHIPPED: "shipped",
  DELIVERED: "delivered",
  CANCELLED: "cancelled",
  REFUNDED: "refunded",
};

export const ORDER_STATUS_LABELS = {
  pending: "Pending",
  confirmed: "Confirmed",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
  refunded: "Refunded",
};

export const ORDER_STATUS_COLORS = {
  pending: "#FFA500",
  confirmed: "#4169E1",
  shipped: "#87CEEB",
  delivered: "#32CD32",
  cancelled: "#FF6347",
  refunded: "#FFD700",
};

export const USER_ROLES = {
  BUYER: "buyer",
  SELLER: "seller",
  ADMIN: "admin",
};

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,
};
