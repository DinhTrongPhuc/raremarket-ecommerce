import { useEffect, useState, type FC, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { showError, showSuccess } from "@components/Toast";
import { useAuth } from "@hooks/useAuth";
import { useCart } from "@hooks/useCart";
import { reviewService } from "@services/reviewService";
import { useProductStore } from "@store/productStore";
import type { Review } from "@types";
import { formatDate, formatPrice, generateStars } from "@utils/helpers";
import { ROUTES } from "@utils/constants";
import "./ProductDetail.css";

export const ProductDetail: FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const { selectedProduct, isLoading, error, fetchProductById } = useProductStore();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  useEffect(() => {
    if (id) {
      fetchProductById(id);
      loadReviews(id);
    }
  }, [id]);

  const loadReviews = async (productId: string) => {
    try {
      const data = await reviewService.getByProductId(productId);
      setReviews(data);
    } catch (reviewError: any) {
      const message =
        reviewError?.response?.data?.message ||
        reviewError?.message ||
        "Failed to load reviews";
      showError(message);
    }
  };

  const handleAddToCart = () => {
    if (!selectedProduct) {
      return;
    }

    if (!isAuthenticated) {
      showError("Please login to add items to cart");
      navigate(ROUTES.LOGIN);
      return;
    }

    addToCart(selectedProduct.id, selectedProduct.name, selectedProduct.price, 1);
    showSuccess(`${selectedProduct.name} added to cart`);
  };

  const handleReviewSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!id) {
      return;
    }

    if (!isAuthenticated) {
      showError("Please login to submit a review");
      navigate(ROUTES.LOGIN);
      return;
    }

    if (!reviewForm.comment.trim()) {
      showError("Review comment is required");
      return;
    }

    setIsSubmittingReview(true);

    try {
      await reviewService.create({
        productId: id,
        rating: reviewForm.rating,
        comment: reviewForm.comment.trim(),
      });
      showSuccess("Review submitted");
      setReviewForm({ rating: 5, comment: "" });
      await Promise.all([fetchProductById(id), loadReviews(id)]);
    } catch (reviewError: any) {
      const message =
        reviewError?.response?.data?.message ||
        reviewError?.message ||
        "Failed to submit review";
      showError(message);
    } finally {
      setIsSubmittingReview(false);
    }
  };

  if (isLoading) {
    return (
      <div className="product-detail-page">
        <div className="container">
          <div className="product-detail-empty">
            <p>Loading product...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !selectedProduct) {
    return (
      <div className="product-detail-page">
        <div className="container">
          <div className="product-detail-empty">
            <p>{error || "Product not found"}</p>
            <Link to={ROUTES.PRODUCTS} className="detail-link">
              Back to products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <div className="container">
        <div className="product-detail-layout">
          <div className="product-detail-media">
            <img
              src={selectedProduct.images[0] || "/placeholder.png"}
              alt={selectedProduct.name}
            />
          </div>

          <div className="product-detail-info">
            <p className="detail-category">{selectedProduct.category}</p>
            <h1>{selectedProduct.name}</h1>
            <div className="detail-rating">
              <span>{generateStars(selectedProduct.rating)}</span>
              <span>{selectedProduct.totalReviews} reviews</span>
            </div>
            <p className="detail-price">{formatPrice(selectedProduct.price)}</p>
            <p className="detail-description">{selectedProduct.description}</p>
            <p className="detail-stock">
              {selectedProduct.stock > 0
                ? `${selectedProduct.stock} items available`
                : "Out of stock"}
            </p>

            <div className="detail-actions">
              <button
                className="detail-primary"
                onClick={handleAddToCart}
                disabled={selectedProduct.stock <= 0}
              >
                Add to Cart
              </button>
              <Link to={ROUTES.PRODUCTS} className="detail-secondary">
                Back to Products
              </Link>
            </div>
          </div>
        </div>

        <section className="reviews-section">
          <div className="reviews-header">
            <h2>Reviews</h2>
            <span>{reviews.length} total</span>
          </div>

          <form className="review-form" onSubmit={handleReviewSubmit}>
            <div className="review-form-row">
              <div className="review-field">
                <label htmlFor="rating">Rating</label>
                <select
                  id="rating"
                  value={reviewForm.rating}
                  onChange={(event) =>
                    setReviewForm((current) => ({
                      ...current,
                      rating: Number(event.target.value),
                    }))
                  }
                >
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <option key={rating} value={rating}>
                      {rating} star{rating > 1 ? "s" : ""}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="review-field">
              <label htmlFor="comment">Comment</label>
              <textarea
                id="comment"
                rows={4}
                value={reviewForm.comment}
                onChange={(event) =>
                  setReviewForm((current) => ({
                    ...current,
                    comment: event.target.value,
                  }))
                }
                placeholder="Share your experience with this product"
              />
            </div>

            <button type="submit" disabled={isSubmittingReview}>
              {isSubmittingReview ? "Submitting..." : "Submit Review"}
            </button>
          </form>

          {reviews.length === 0 ? (
            <div className="reviews-empty">
              <p>No reviews yet</p>
            </div>
          ) : (
            <div className="reviews-list">
              {reviews.map((review) => (
                <article key={review.id} className="review-card">
                  <div className="review-card-top">
                    <div>
                      <h3>{review.reviewerName || "Marketplace User"}</h3>
                      <p>{formatDate(review.createdAt)}</p>
                    </div>
                    <span>{generateStars(review.rating)}</span>
                  </div>
                  <p>{review.comment}</p>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
