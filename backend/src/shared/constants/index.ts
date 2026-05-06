export const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5000/api";
export const JWT_TOKEN_KEY = "raremarket_auth_token";

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,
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

export const USER_ROLES = {
  BUYER: "buyer",
  SELLER: "seller",
  ADMIN: "admin",
};

export const ERROR_MESSAGES = {
  UNAUTHORIZED: "Unauthorized access",
  FORBIDDEN: "Forbidden",
  NOT_FOUND: "Not found",
  BAD_REQUEST: "Bad request",
  INTERNAL_ERROR: "Internal server error",
  VALIDATION_ERROR: "Validation error",
};

export const SUCCESS_MESSAGES = {
  CREATED: "Created successfully",
  UPDATED: "Updated successfully",
  DELETED: "Deleted successfully",
  RETRIEVED: "Retrieved successfully",
};
