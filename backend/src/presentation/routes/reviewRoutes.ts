import { Router } from "express";
import { reviewController } from "@presentation/controllers/ReviewController";
import { authenticateToken } from "@presentation/middleware";

const router = Router();

router.get("/product/:productId", (req, res) =>
  reviewController.listProductReviews(req, res),
);
router.post("/", authenticateToken, (req, res) =>
  reviewController.createReview(req, res),
);

export default router;
