import {
  CreateReviewDTO,
  ReviewResponseDTO,
} from "@application/dtos";
import { IUseCase } from "@domain/interfaces";
import { ReviewRepository } from "@infrastructure/persistence/repositories/ReviewRepository";
import { v4 as uuidv4 } from "uuid";

export class CreateReviewUseCase
  implements
    IUseCase<
      CreateReviewDTO & { userId: string; sellerId: string },
      ReviewResponseDTO
    >
{
  constructor(private reviewRepository: ReviewRepository) {}

  async execute(
    request: CreateReviewDTO & { userId: string; sellerId: string },
  ): Promise<ReviewResponseDTO> {
    const review = await this.reviewRepository.create({
      id: uuidv4(),
      productId: request.productId,
      userId: request.userId,
      sellerId: request.sellerId,
      rating: request.rating,
      comment: request.comment,
    });

    return {
      id: review.id,
      productId: review.productId,
      userId: review.userId,
      sellerId: review.sellerId,
      rating: review.rating,
      comment: review.comment,
      reviewerName: review.reviewerName,
      createdAt: review.createdAt,
    };
  }
}

export class ListProductReviewsUseCase
  implements IUseCase<string, ReviewResponseDTO[]>
{
  constructor(private reviewRepository: ReviewRepository) {}

  async execute(productId: string): Promise<ReviewResponseDTO[]> {
    const reviews = await this.reviewRepository.findByProductId(productId);

    return reviews.map((review) => ({
      id: review.id,
      productId: review.productId,
      userId: review.userId,
      sellerId: review.sellerId,
      rating: review.rating,
      comment: review.comment,
      reviewerName: review.reviewerName,
      createdAt: review.createdAt,
    }));
  }
}
