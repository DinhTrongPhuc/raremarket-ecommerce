import { Router } from "express";
import { reviewController } from "../controllers/ReviewController.js";
import { authenticateToken } from "../middleware/index.js";

const router = Router();

router.get("/product/:productId", (req, res) =>
  reviewController.listProductReviews(req, res),
);
router.post("/", authenticateToken, (req, res) =>
  reviewController.createReview(req, res),
);

export default router;
