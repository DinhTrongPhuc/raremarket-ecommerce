import type { FC } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Cart.css";
import { useCart } from "@hooks/useCart";
import { useAuth } from "@hooks/useAuth";
import { formatPrice } from "@utils/helpers";
import { ROUTES } from "@utils/constants";

export const Cart: FC = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateCartItem, totalPrice } = useCart();
  const { isAuthenticated } = useAuth();
  const handleCheckout = () => {
    navigate(ROUTES.CHECKOUT);
  };

  if (!isAuthenticated) {
    return (
      <div className="cart-page">
        <div className="container">
          <h1>Shopping Cart</h1>
          <div className="empty-state">
            <p>
              Please <Link to={ROUTES.LOGIN}>login</Link> to view your cart
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <h1>Shopping Cart</h1>
          <div className="empty-state">
            <p>Your cart is empty</p>
            <Link to={ROUTES.PRODUCTS} className="btn btn-primary">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1>Shopping Cart</h1>

        <div className="cart-layout">
          <div className="cart-items">
            {cart.items.map((item) => (
              <div key={item.productId} className="cart-item">
                <div className="item-info">
                  <h3>{item.productName}</h3>
                  <p>{formatPrice(item.price)}</p>
                </div>

                <div className="item-quantity">
                  <button
                    onClick={() =>
                      updateCartItem(
                        item.productId,
                        Math.max(1, item.quantity - 1),
                      )
                    }
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) =>
                      updateCartItem(
                        item.productId,
                        parseInt(e.target.value) || 1,
                      )
                    }
                  />
                  <button
                    onClick={() =>
                      updateCartItem(item.productId, item.quantity + 1)
                    }
                  >
                    +
                  </button>
                </div>

                <div className="item-total">
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.productId)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="summary-total">
              <span>Total:</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>

            <button className="checkout-btn" onClick={handleCheckout}>
              Proceed to Checkout
            </button>
            <Link to={ROUTES.PRODUCTS} className="continue-shopping">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
