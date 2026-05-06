import { Router } from "express";
import { authController } from "@presentation/controllers/AuthController";
import { authenticateToken } from "@presentation/middleware";

const router = Router();

// Public routes
router.post("/register", (req, res) => authController.register(req, res));
router.post("/login", (req, res) => authController.login(req, res));

// Protected routes
router.get("/profile", authenticateToken, (req, res) =>
  authController.getProfile(req, res),
);
router.put("/profile", authenticateToken, (req, res) =>
  authController.updateProfile(req, res),
);

export default router;
