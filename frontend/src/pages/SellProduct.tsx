import { useEffect, useState, type FC, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { showError, showSuccess } from "@components/Toast";
import { productService } from "@services/productService";
import { useCategoryStore } from "@store/categoryStore";
import { PRODUCT_CATEGORIES, ROUTES } from "@utils/constants";
import "./SellProduct.css";

export const SellProduct: FC = () => {
  const navigate = useNavigate();
  const { categories, fetchCategories } = useCategoryStore();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: PRODUCT_CATEGORIES[0],
    stock: "",
    imageUrl: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    if (categories.length > 0 && !categories.some((item) => item.name === formData.category)) {
      setFormData((current) => ({
        ...current,
        category: categories[0].name,
      }));
    }
  }, [categories, formData.category]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.description.trim() ||
      !formData.price ||
      !formData.stock
    ) {
      showError("Please complete all required fields");
      return;
    }

    setIsSubmitting(true);

    try {
      await productService.create({
        name: formData.name.trim(),
        description: formData.description.trim(),
        price: Number(formData.price),
        category: formData.category,
        stock: Number(formData.stock),
        images: formData.imageUrl.trim() ? [formData.imageUrl.trim()] : [],
      });
      showSuccess("Product published successfully");
      navigate(ROUTES.PRODUCTS);
    } catch (error: any) {
      const message =
        error?.response?.data?.message || error?.message || "Failed to publish product";
      showError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="sell-page">
      <div className="container">
        <div className="sell-shell">
          <div className="sell-heading">
            <p>Marketplace Listing</p>
            <h1>Publish a Product</h1>
          </div>

          <form className="sell-form" onSubmit={handleSubmit}>
            <div className="sell-grid">
              <div className="form-group">
                <label htmlFor="name">Product Name</label>
                <input
                  id="name"
                  value={formData.name}
                  onChange={(event) =>
                    setFormData({ ...formData, name: event.target.value })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="category">Category</label>
                <select
                  id="category"
                  value={formData.category}
                  onChange={(event) =>
                    setFormData({ ...formData, category: event.target.value })
                  }
                >
                  {(categories.length > 0 ? categories.map((item) => item.name) : PRODUCT_CATEGORIES).map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="price">Price</label>
                <input
                  id="price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={(event) =>
                    setFormData({ ...formData, price: event.target.value })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="stock">Stock</label>
                <input
                  id="stock"
                  type="number"
                  min="1"
                  value={formData.stock}
                  onChange={(event) =>
                    setFormData({ ...formData, stock: event.target.value })
                  }
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="imageUrl">Image URL</label>
              <input
                id="imageUrl"
                type="url"
                value={formData.imageUrl}
                onChange={(event) =>
                  setFormData({ ...formData, imageUrl: event.target.value })
                }
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                rows={6}
                value={formData.description}
                onChange={(event) =>
                  setFormData({ ...formData, description: event.target.value })
                }
                required
              />
            </div>

            <div className="sell-actions">
              <Link to={ROUTES.PRODUCTS} className="sell-link">
                Cancel
              </Link>
              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Publishing..." : "Publish Product"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
