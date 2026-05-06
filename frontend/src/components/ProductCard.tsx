import type { FC } from "react";
import type { Product } from "@types";
import { formatPrice } from "@utils/helpers";
import "./ProductCard.css";

interface ProductCardProps {
  product: Product;
  onViewDetails: (id: string) => void;
  onAddToCart?: (product: Product) => void;
}

export const ProductCard: FC<ProductCardProps> = ({
  product,
  onViewDetails,
  onAddToCart,
}) => {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.images[0] || "/placeholder.png"} alt={product.name} />
        {product.isFeatured && <span className="featured-badge">Featured</span>}
      </div>

      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <p className="product-description">
          {product.description.substring(0, 100)}...
        </p>

        <div className="product-meta">
          <span className="rating">⭐ {product.rating.toFixed(1)}</span>
          <span className="reviews">({product.totalReviews} reviews)</span>
        </div>

        <div className="product-footer">
          <span className="price">{formatPrice(product.price)}</span>
          <span className="stock">{product.stock} in stock</span>
        </div>

        <div className="product-actions">
          <button
            className="btn btn-outline"
            onClick={() => onViewDetails(product.id)}
          >
            View Details
          </button>
          {onAddToCart && product.stock > 0 && (
            <button
              className="btn btn-primary"
              onClick={() => onAddToCart(product)}
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
