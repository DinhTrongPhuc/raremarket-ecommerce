import { Router } from "express";
import { authController } from "../controllers/AuthController.js";
import { authenticateToken } from "../middleware/index.js";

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
