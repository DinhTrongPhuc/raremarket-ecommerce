import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import helmet from "helmet";
import { DatabaseService } from "./infrastructure/services/index.js";
import {
  errorHandler,
  notFoundHandler,
} from "./presentation/middleware/index.js";
import authRoutes from "./presentation/routes/authRoutes.js";
import productRoutes from "./presentation/routes/productRoutes.js";
import orderRoutes from "./presentation/routes/orderRoutes.js";
import paymentRoutes from "./presentation/routes/paymentRoutes.js";
import categoryRoutes from "./presentation/routes/categoryRoutes.js";
import reviewRoutes from "./presentation/routes/reviewRoutes.js";

console.log("Starting RareMarket Backend...");

const app = express();
const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || "localhost";

// Middleware
app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/reviews", reviewRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Server is running" });
});

// 404 handler
app.use(notFoundHandler);

// Error handler
app.use(errorHandler);

// Initialize and start server
const databaseService = new DatabaseService();

const startServer = async () => {
  try {
    await databaseService.connect();
    app.listen(PORT, () => {
      console.log(`Server is running on http://${HOST}:${PORT}`);
      console.log(`API: http://${HOST}:${PORT}/api`);
      console.log(`Health check: http://${HOST}:${PORT}/api/health`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();

export default app;
