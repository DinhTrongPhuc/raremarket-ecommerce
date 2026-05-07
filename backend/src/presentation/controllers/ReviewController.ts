import { Request, Response } from "express";
import {
  CreateReviewUseCase,
  ListProductReviewsUseCase,
} from "./../../application/use_cases/ReviewUseCases";
import { ProductRepository } from "./../../infrastructure/persistence/repositories/ProductRepository";
import { ReviewRepository } from "./../../infrastructure/persistence/repositories/ReviewRepository";

const reviewRepository = new ReviewRepository();
const productRepository = new ProductRepository();

export class ReviewController {
  async createReview(req: Request, res: Response): Promise<any> {
    try {
      const userId = req.userId;

      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const { productId, rating, comment } = req.body;

      if (!productId || !rating || !comment?.trim()) {
        return res.status(400).json({ message: "Product, rating, and comment are required" });
      }

      const product = await productRepository.findById(productId);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      if (product.sellerId === userId) {
        return res.status(400).json({ message: "You cannot review your own product" });
      }

      const existingReview = await reviewRepository.findByUserAndProduct(
        userId,
        productId,
      );
      if (existingReview) {
        return res
          .status(400)
          .json({ message: "You have already reviewed this product" });
      }

      const createReviewUseCase = new CreateReviewUseCase(reviewRepository);
      const review = await createReviewUseCase.execute({
        productId,
        rating: Number(rating),
        comment: comment.trim(),
        userId,
        sellerId: product.sellerId,
      });

      await this.syncProductRating(productId);

      return res.status(201).json({
        message: "Review created successfully",
        review,
      });
    } catch (error) {
      return res.status(400).json({ message: (error as Error).message });
    }
  }

  async listProductReviews(req: Request, res: Response): Promise<any> {
    try {
      const { productId } = req.params;

      if (!productId) {
        return res.status(400).json({ message: "Product ID is required" });
      }

      const product = await productRepository.findById(productId);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      const listProductReviewsUseCase = new ListProductReviewsUseCase(
        reviewRepository,
      );
      const reviews = await listProductReviewsUseCase.execute(productId);

      return res.json({
        message: "Reviews retrieved successfully",
        data: reviews,
        total: reviews.length,
      });
    } catch (error) {
      return res.status(500).json({ message: (error as Error).message });
    }
  }

  private async syncProductRating(productId: string): Promise<void> {
    const reviews = await reviewRepository.findByProductId(productId);
    const totalReviews = reviews.length;
    const rating =
      totalReviews === 0
        ? 0
        : reviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews;

    await productRepository.update(productId, {
      rating: Number(rating.toFixed(1)),
      totalReviews,
    });
  }
}

export const reviewController = new ReviewController();
