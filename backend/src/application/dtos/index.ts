// User DTOs
export interface CreateUserDTO {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: "buyer" | "seller" | "admin";
}

export interface UpdateUserDTO {
  firstName?: string;
  lastName?: string;
  avatar?: string;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
}

export interface LoginDTO {
  email: string;
  password: string;
}

export interface UserResponseDTO {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string | undefined;
  phone?: string | undefined;
  address?: string | undefined;
  city?: string | undefined;
  country?: string | undefined;
  role: string;
  isVerified: boolean;
  createdAt: Date;
}

// Product DTOs
export interface CreateProductDTO {
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  images?: string[];
}

export interface UpdateProductDTO {
  name?: string;
  description?: string;
  price?: number;
  category?: string;
  stock?: number;
  images?: string[];
  isFeatured?: boolean;
  isActive?: boolean;
}

export interface ProductResponseDTO {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  sellerId: string;
  images: string[];
  stock: number;
  rating: number;
  totalReviews: number;
  isFeatured: boolean;
  isActive: boolean;
  createdAt: Date;
}

export interface ProductsFilterDTO {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

// Order DTOs
export interface CreateOrderDTO {
  productId: string;
  quantity: number;
  shippingAddress: string;
  paymentMethod: string;
}

export interface UpdateOrderDTO {
  status?:
    | "pending"
    | "confirmed"
    | "shipped"
    | "delivered"
    | "cancelled"
    | "refunded";
  trackingNumber?: string;
}

export interface OrderResponseDTO {
  id: string;
  userId: string;
  sellerId: string;
  productId: string;
  quantity: number;
  totalPrice: number;
  status: string;
  shippingAddress: string;
  paymentMethod: string;
  trackingNumber?: string | undefined;
  createdAt: Date;
}

// Review DTOs
export interface CreateReviewDTO {
  productId: string;
  rating: number;
  comment: string;
}

export interface UpdateReviewDTO {
  rating?: number;
  comment?: string;
}

export interface ReviewResponseDTO {
  id: string;
  productId: string;
  userId: string;
  sellerId: string;
  rating: number;
  comment: string;
  reviewerName?: string | undefined;
  createdAt: Date;
}

export interface CategoryResponseDTO {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  isActive: boolean;
  createdAt: Date;
}

// Cart DTOs
export interface AddToCartDTO {
  productId: string;
  quantity: number;
}

export interface UpdateCartItemDTO {
  productId: string;
  quantity: number;
}

export interface CartResponseDTO {
  id: string;
  userId: string;
  items: Array<{
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }>;
  totalItems: number;
  totalPrice: number;
  updatedAt: Date;
}

// Pagination DTOs
export interface PaginationDTO {
  page: number;
  limit: number;
}

export interface PaginatedResponseDTO<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Auth Response DTOs
export interface LoginResponseDTO {
  user: UserResponseDTO;
  token: string;
  expiresIn: string;
}

export interface AuthTokenDTO {
  token: string;
  expiresIn: string;
}

// Error Response DTOs
export interface ErrorResponseDTO {
  statusCode: number;
  message: string;
  errors?: Record<string, any>;
  timestamp: Date;
  path: string;
}
