import dotenv from "dotenv";
import bcrypt from "bcrypt";
import { DatabaseService } from "../infrastructure/services/index.js";
import { ProductModel, UserModel } from "../infrastructure/persistence/schemas.js";

dotenv.config();

const testSeller = {
  username: "test_seller",
  email: "seller@test.com",
  password: "Test1234",
  firstName: "Test",
  lastName: "Seller",
  role: "seller" as const,
};

const products = [
  {
    name: "Wireless Bluetooth Headphones",
    description:
      "Over-ear headphones with noise reduction, soft ear cushions, and 30-hour battery life.",
    price: 129.99,
    category: "Electronics",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    ],
    stock: 25,
    rating: 4.6,
    totalReviews: 18,
    isFeatured: true,
    isActive: true,
  },
  {
    name: "Smart Fitness Watch",
    description:
      "Water-resistant smartwatch with heart-rate tracking, sleep monitoring, and workout modes.",
    price: 89.5,
    category: "Electronics",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
    ],
    stock: 40,
    rating: 4.4,
    totalReviews: 31,
    isFeatured: true,
    isActive: true,
  },
  {
    name: "Minimal Canvas Backpack",
    description:
      "Durable everyday backpack with padded laptop sleeve and multiple organizer pockets.",
    price: 54.99,
    category: "Fashion",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
    ],
    stock: 60,
    rating: 4.2,
    totalReviews: 12,
    isFeatured: false,
    isActive: true,
  },
  {
    name: "Ceramic Pour Over Coffee Set",
    description:
      "Manual coffee brewer set with ceramic dripper, glass server, and reusable filter.",
    price: 38.75,
    category: "Home & Garden",
    images: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800",
    ],
    stock: 35,
    rating: 4.8,
    totalReviews: 24,
    isFeatured: false,
    isActive: true,
  },
  {
    name: "Yoga Mat Pro",
    description:
      "Non-slip exercise mat with dense cushioning for yoga, pilates, and home workouts.",
    price: 29.99,
    category: "Sports & Outdoors",
    images: [
      "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=800",
    ],
    stock: 75,
    rating: 4.5,
    totalReviews: 27,
    isFeatured: false,
    isActive: true,
  },
  {
    name: "Natural Skincare Starter Kit",
    description:
      "Daily skincare set with cleanser, toner, moisturizer, and travel pouch.",
    price: 46,
    category: "Beauty & Personal Care",
    images: [
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800",
    ],
    stock: 32,
    rating: 4.3,
    totalReviews: 16,
    isFeatured: true,
    isActive: true,
  },
];

const databaseService = new DatabaseService();

async function seedProducts() {
  await databaseService.connect();

  const hashedPassword = await bcrypt.hash(testSeller.password, 10);
  const seller = await UserModel.findOneAndUpdate(
    { email: testSeller.email },
    {
      $setOnInsert: {
        username: testSeller.username,
        email: testSeller.email,
        password: hashedPassword,
        firstName: testSeller.firstName,
        lastName: testSeller.lastName,
        role: testSeller.role,
        isVerified: true,
        isBanned: false,
      },
    },
    { new: true, upsert: true },
  );

  for (const product of products) {
    await ProductModel.findOneAndUpdate(
      { name: product.name, sellerId: seller._id },
      { ...product, sellerId: seller._id },
      { new: true, upsert: true },
    );
  }

  console.log(`Seeded ${products.length} products for ${testSeller.email}`);
}

seedProducts()
  .catch((error) => {
    console.error("Failed to seed products:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await databaseService.disconnect();
  });
