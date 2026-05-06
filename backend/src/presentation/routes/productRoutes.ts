import { Router } from "express";
import { productController } from "@presentation/controllers/ProductController";
import { authenticateToken } from "@presentation/middleware";

const router = Router();

// Public routes
router.get("/", (req, res) => productController.listProducts(req, res));
router.get("/:id", (req, res) => productController.getProduct(req, res));

// Protected routes
router.post("/", authenticateToken, (req, res) =>
  productController.createProduct(req, res),
);
router.put("/:id", authenticateToken, (req, res) =>
  productController.updateProduct(req, res),
);
router.delete("/:id", authenticateToken, (req, res) =>
  productController.deleteProduct(req, res),
);

export default router;
