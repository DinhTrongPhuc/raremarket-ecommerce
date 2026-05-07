import { IReviewDocument, ReviewModel } from "../schemas.js";
import { IReviewRepository } from "../../../domain/interfaces/index.js";
import { Review } from "../../../domain/entities/index.js";

export class ReviewRepository implements IReviewRepository {
  async create(data: Partial<Review>): Promise<Review> {
    try {
      const review = new ReviewModel(data);
      const savedReview = await review.save();
      const populatedReview = await savedReview.populate("userId", "username firstName lastName");
      return this.mapToEntity(populatedReview);
    } catch (error) {
      throw new Error(`Failed to create review: ${error}`);
    }
  }

  async findById(id: string): Promise<Review | null> {
    try {
      const review = await ReviewModel.findById(id).populate(
        "userId",
        "username firstName lastName",
      );
      return review ? this.mapToEntity(review) : null;
    } catch (error) {
      throw new Error(`Failed to find review: ${error}`);
    }
  }

  async findAll(page: number = 1, limit: number = 20): Promise<Review[]> {
    try {
      const skip = (page - 1) * limit;
      const reviews = await ReviewModel.find()
        .populate("userId", "username firstName lastName")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);
      return reviews.map((review) => this.mapToEntity(review));
    } catch (error) {
      throw new Error(`Failed to find reviews: ${error}`);
    }
  }

  async findByProductId(productId: string): Promise<Review[]> {
    try {
      const reviews = await ReviewModel.find({ productId })
        .populate("userId", "username firstName lastName")
        .sort({ createdAt: -1 });
      return reviews.map((review) => this.mapToEntity(review));
    } catch (error) {
      throw new Error(`Failed to find reviews by product: ${error}`);
    }
  }

  async findByUserAndProduct(
    userId: string,
    productId: string,
  ): Promise<Review | null> {
    try {
      const review = await ReviewModel.findOne({ userId, productId }).populate(
        "userId",
        "username firstName lastName",
      );
      return review ? this.mapToEntity(review) : null;
    } catch (error) {
      throw new Error(`Failed to find review by user and product: ${error}`);
    }
  }

  async update(id: string, data: Partial<Review>): Promise<Review | null> {
    try {
      const review = await ReviewModel.findByIdAndUpdate(id, data, {
        new: true,
      }).populate("userId", "username firstName lastName");
      return review ? this.mapToEntity(review) : null;
    } catch (error) {
      throw new Error(`Failed to update review: ${error}`);
    }
  }

  async delete(id: string): Promise<boolean> {
    try {
      const result = await ReviewModel.findByIdAndDelete(id);
      return result !== null;
    } catch (error) {
      throw new Error(`Failed to delete review: ${error}`);
    }
  }

  private mapToEntity(doc: IReviewDocument): Review {
    const review = new Review(
      doc._id.toString(),
      doc.productId.toString(),
      this.getUserId(doc),
      doc.sellerId.toString(),
      doc.rating,
      doc.comment,
    );
    const reviewerName = this.getReviewerName(doc);
    if (reviewerName) {
      review.reviewerName = reviewerName;
    }
    review.createdAt = doc.createdAt;
    review.updatedAt = doc.updatedAt;
    return review;
  }

  private getUserId(doc: IReviewDocument): string {
    if (typeof doc.userId === "object" && "toString" in doc.userId) {
      return doc.userId.toString();
    }
    return String(doc.userId);
  }

  private getReviewerName(doc: IReviewDocument): string | undefined {
    const user = doc.userId as unknown as {
      username?: string;
      firstName?: string;
      lastName?: string;
    };

    if (!user || typeof user !== "object") {
      return undefined;
    }

    const fullName = [user.firstName, user.lastName].filter(Boolean).join(" ").trim();
    return fullName || user.username;
  }
}
