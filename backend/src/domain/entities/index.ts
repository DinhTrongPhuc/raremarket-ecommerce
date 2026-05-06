import { IEntity } from "../interfaces";

export class User implements IEntity {
  id: string;
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  avatar?: string | undefined;
  phone?: string | undefined;
  address?: string | undefined;
  city?: string | undefined;
  country?: string | undefined;
  role: "buyer" | "seller" | "admin";
  isVerified: boolean;
  isBanned: boolean;
  createdAt: Date;
  updatedAt: Date;

  constructor(
    id: string,
    username: string,
    email: string,
    password: string,
    firstName: string,
    lastName: string,
    role: "buyer" | "seller" | "admin" = "buyer",
  ) {
    this.id = id;
    this.username = username;
    this.email = email;
    this.password = password;
    this.firstName = firstName;
    this.lastName = lastName;
    this.role = role;
    this.isVerified = false;
    this.isBanned = false;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }
}

export class Product implements IEntity {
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
  updatedAt: Date;

  constructor(
    id: string,
    name: string,
    description: string,
    price: number,
    category: string,
    sellerId: string,
    stock: number,
  ) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.price = price;
    this.category = category;
    this.sellerId = sellerId;
    this.stock = stock;
    this.images = [];
    this.rating = 0;
    this.totalReviews = 0;
    this.isFeatured = false;
    this.isActive = true;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }
}

export class Order implements IEntity {
  id: string;
  userId: string;
  sellerId: string;
  productId: string;
  quantity: number;
  totalPrice: number;
  status:
    | "pending"
    | "confirmed"
    | "shipped"
    | "delivered"
    | "cancelled"
    | "refunded";
  shippingAddress: string;
  paymentMethod: string;
  trackingNumber?: string | undefined;
  createdAt: Date;
  updatedAt: Date;

  constructor(
    id: string,
    userId: string,
    sellerId: string,
    productId: string,
    quantity: number,
    totalPrice: number,
    shippingAddress: string,
  ) {
    this.id = id;
    this.userId = userId;
    this.sellerId = sellerId;
    this.productId = productId;
    this.quantity = quantity;
    this.totalPrice = totalPrice;
    this.shippingAddress = shippingAddress;
    this.status = "pending";
    this.paymentMethod = "";
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }
}

export class Review implements IEntity {
  id: string;
  productId: string;
  userId: string;
  sellerId: string;
  rating: number;
  comment: string;
  reviewerName?: string | undefined;
  createdAt: Date;
  updatedAt: Date;

  constructor(
    id: string,
    productId: string,
    userId: string,
    sellerId: string,
    rating: number,
    comment: string,
  ) {
    this.id = id;
    this.productId = productId;
    this.userId = userId;
    this.sellerId = sellerId;
    this.rating = rating;
    this.comment = comment;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }
}

export class Cart implements IEntity {
  id: string;
  userId: string;
  items: Array<{
    productId: string;
    quantity: number;
    price: number;
  }>;
  totalItems: number;
  totalPrice: number;
  createdAt: Date;
  updatedAt: Date;

  constructor(id: string, userId: string) {
    this.id = id;
    this.userId = userId;
    this.items = [];
    this.totalItems = 0;
    this.totalPrice = 0;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }
}

export class Category implements IEntity {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;

  constructor(id: string, name: string, slug: string) {
    this.id = id;
    this.name = name;
    this.slug = slug;
    this.isActive = true;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }
}
