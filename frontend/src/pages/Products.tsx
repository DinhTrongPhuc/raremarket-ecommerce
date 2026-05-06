import { useEffect, useState, type FC } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@hooks/useAuth";
import { useProductStore } from "@store/productStore";
import { useCategoryStore } from "@store/categoryStore";
import { useCart } from "@hooks/useCart";
import { ProductCard } from "@components/ProductCard";
import { Skeleton } from "@components/Loading";
import { showSuccess, showError } from "@components/Toast";
import { ROUTES } from "@utils/constants";
import "./Products.css";

export const Products: FC = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { products, isLoading, error, fetchProducts } = useProductStore();
  const { categories, fetchCategories } = useCategoryStore();
  const { addToCart } = useCart();
  const [filters, setFilters] = useState({
    category: "",
    search: "",
    page: 1,
    limit: 20,
  });

  useEffect(() => {
    fetchProducts(filters);
  }, [filters]);

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAddToCart = (product: any) => {
    if (!isAuthenticated) {
      showError("Please login to add items to cart");
      navigate(ROUTES.LOGIN);
      return;
    }

    addToCart(product.id, product.name, product.price, 1);
    showSuccess(`${product.name} added to cart!`);
  };

  const handleViewDetails = (id: string) => {
    navigate(`/products/${id}`);
  };

  if (error) {
    return <div className="error">Failed to load products</div>;
  }

  return (
    <div className="products-page">
      <div className="container">
        <div className="products-layout">
          <aside className="filters-sidebar">
            <h3>Filters</h3>

            <div className="filter-group">
              <label>Search</label>
              <input
                type="text"
                placeholder="Search products..."
                value={filters.search}
                onChange={(e) =>
                  setFilters({ ...filters, search: e.target.value, page: 1 })
                }
                className="filter-input"
              />
            </div>

            <div className="filter-group">
              <label>Category</label>
              <select
                value={filters.category}
                onChange={(e) =>
                  setFilters({ ...filters, category: e.target.value, page: 1 })
                }
                className="filter-input"
              >
                <option value="">All Categories</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </aside>

          <main className="products-main">
            <h1>Products</h1>

            {isLoading ? (
              <div className="products-grid">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton key={i} height="300px" />
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="empty-state">
                <p>No products found</p>
              </div>
            ) : (
              <div className="products-grid">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onViewDetails={handleViewDetails}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};
