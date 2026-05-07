import dotenv from "dotenv";
import { DatabaseService } from "../infrastructure/services/index.js";
import { CategoryModel } from "../infrastructure/persistence/schemas.js";

dotenv.config();

const categories = [
  {
    name: "Electronics",
    slug: "electronics",
    description: "Devices, gadgets, and smart accessories.",
  },
  {
    name: "Fashion",
    slug: "fashion",
    description: "Clothing, bags, shoes, and personal style essentials.",
  },
  {
    name: "Home & Garden",
    slug: "home-garden",
    description: "Furniture, decor, kitchenware, and home improvement picks.",
  },
  {
    name: "Beauty & Personal Care",
    slug: "beauty-personal-care",
    description: "Skincare, cosmetics, grooming, and wellness products.",
  },
  {
    name: "Sports & Outdoors",
    slug: "sports-outdoors",
    description: "Fitness gear, outdoor equipment, and active lifestyle goods.",
  },
  {
    name: "Toys & Games",
    slug: "toys-games",
    description: "Collectibles, family games, and playtime favorites.",
  },
  {
    name: "Books & Media",
    slug: "books-media",
    description: "Books, magazines, vinyl, and media collectibles.",
  },
  {
    name: "Food & Beverages",
    slug: "food-beverages",
    description: "Packaged food, specialty drinks, and gourmet items.",
  },
  {
    name: "Automotive",
    slug: "automotive",
    description: "Car accessories, maintenance items, and travel gear.",
  },
  {
    name: "Other",
    slug: "other",
    description: "Everything else that does not fit a main category.",
  },
];

const databaseService = new DatabaseService();

async function seedCategories() {
  await databaseService.connect();

  for (const category of categories) {
    await CategoryModel.findOneAndUpdate(
      { slug: category.slug },
      {
        ...category,
        isActive: true,
      },
      {
        new: true,
        upsert: true,
      },
    );
  }

  console.log(`Seeded ${categories.length} categories`);
}

seedCategories()
  .catch((error) => {
    console.error("Failed to seed categories:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await databaseService.disconnect();
  });
