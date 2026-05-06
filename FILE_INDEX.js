#!/usr/bin/env node

/**
 * RareMarket Project File Index
 * Complete list of all files in the project
 */

const fs = require("fs");
const path = require("path");

const fileIndex = {
  "Backend Configuration": [
    "backend/package.json",
    "backend/tsconfig.json",
    "backend/.env.example",
    "backend/.eslintrc.json",
    "backend/.gitignore",
    "backend/Dockerfile",
  ],
  "Backend Domain Layer": [
    "backend/src/domain/entities/index.ts",
    "backend/src/domain/interfaces/index.ts",
  ],
  "Backend Application Layer": [
    "backend/src/application/dtos/index.ts",
    "backend/src/application/use_cases/UserUseCases.ts",
    "backend/src/application/use_cases/ProductUseCases.ts",
    "backend/src/application/use_cases/OrderUseCases.ts",
  ],
  "Backend Infrastructure Layer": [
    "backend/src/infrastructure/persistence/schemas.ts",
    "backend/src/infrastructure/persistence/repositories/UserRepository.ts",
    "backend/src/infrastructure/persistence/repositories/ProductRepository.ts",
    "backend/src/infrastructure/persistence/repositories/OrderRepository.ts",
    "backend/src/infrastructure/services/index.ts",
  ],
  "Backend Presentation Layer": [
    "backend/src/presentation/controllers/AuthController.ts",
    "backend/src/presentation/controllers/ProductController.ts",
    "backend/src/presentation/controllers/OrderController.ts",
    "backend/src/presentation/middleware/index.ts",
    "backend/src/presentation/routes/authRoutes.ts",
    "backend/src/presentation/routes/productRoutes.ts",
    "backend/src/presentation/routes/orderRoutes.ts",
  ],
  "Backend Shared Layer": [
    "backend/src/shared/constants/index.ts",
    "backend/src/index.ts",
  ],
  "Frontend Configuration": [
    "frontend/package.json",
    "frontend/tsconfig.json",
    "frontend/tsconfig.node.json",
    "frontend/vite.config.ts",
    "frontend/index.html",
    "frontend/.eslintrc.json",
    "frontend/.gitignore",
    "frontend/Dockerfile",
  ],
  "Frontend Types": ["frontend/src/types/index.ts"],
  "Frontend Utils": [
    "frontend/src/utils/constants.ts",
    "frontend/src/utils/helpers.ts",
  ],
  "Frontend Services": [
    "frontend/src/services/apiClient.ts",
    "frontend/src/services/authService.ts",
    "frontend/src/services/productService.ts",
    "frontend/src/services/orderService.ts",
  ],
  "Frontend Hooks": [
    "frontend/src/hooks/useAuth.ts",
    "frontend/src/hooks/useCart.ts",
    "frontend/src/hooks/useAsync.ts",
  ],
  "Frontend Store": [
    "frontend/src/store/authStore.ts",
    "frontend/src/store/productStore.ts",
    "frontend/src/store/cartStore.ts",
  ],
  "Frontend Components": [
    "frontend/src/components/Header.tsx",
    "frontend/src/components/Header.css",
    "frontend/src/components/ProductCard.tsx",
    "frontend/src/components/ProductCard.css",
    "frontend/src/components/Loading.tsx",
    "frontend/src/components/Loading.css",
    "frontend/src/components/Toast.tsx",
  ],
  "Frontend Pages": [
    "frontend/src/pages/Home.tsx",
    "frontend/src/pages/Home.css",
    "frontend/src/pages/Products.tsx",
    "frontend/src/pages/Products.css",
    "frontend/src/pages/Auth.tsx",
    "frontend/src/pages/Auth.css",
    "frontend/src/pages/Cart.tsx",
    "frontend/src/pages/Cart.css",
  ],
  "Frontend Styles": ["frontend/src/index.css", "frontend/src/App.css"],
  "Frontend App": ["frontend/src/App.tsx", "frontend/src/main.tsx"],
  "Project Documentation": [
    "README.md",
    "START_HERE.md",
    "GETTING_STARTED.md",
    "API_EXAMPLES.md",
    "DEPLOYMENT_GUIDE.md",
    "PROJECT_SUMMARY.md",
    "CONTRIBUTING.md",
  ],
  "DevOps & Setup": [
    "docker-compose.yml",
    "setup.sh",
    "setup.bat",
    ".gitignore",
  ],
};

// Print summary
console.log(
  "\n╔════════════════════════════════════════════════════════════════╗",
);
console.log("║           RareMarket Project - Complete File Index           ║");
console.log(
  "╚════════════════════════════════════════════════════════════════╝\n",
);

let totalFiles = 0;

Object.entries(fileIndex).forEach(([category, files]) => {
  console.log(`\n📁 ${category}`);
  console.log("─".repeat(60));
  files.forEach((file) => {
    console.log(`  ✓ ${file}`);
    totalFiles++;
  });
});

console.log("\n" + "═".repeat(60));
console.log(`\n📊 Statistics:`);
console.log(`   Total Files: ${totalFiles}`);
console.log(`   Categories: ${Object.keys(fileIndex).length}`);
console.log(`\n✅ Project is ready!`);
console.log(`\n📖 Next Steps:`);
console.log(`   1. Read START_HERE.md`);
console.log(`   2. Read GETTING_STARTED.md`);
console.log(`   3. Run setup.sh (Unix/Mac) or setup.bat (Windows)`);
console.log(`\n`);
