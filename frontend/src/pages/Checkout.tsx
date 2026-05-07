import { useState, type FC, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@hooks/useAuth";
import { useCart } from "@hooks/useCart";
import { orderService } from "@services/orderService";
import { paymentService } from "@services/paymentService";
import { showError, showSuccess } from "@components/Toast";
import { formatPrice } from "@utils/helpers";
import { ROUTES } from "@utils/constants";
import "./Checkout.css";

export const Checkout: FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { cart, totalPrice, clearCart } = useCart();
  const [shippingAddress, setShippingAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cash_on_delivery");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isAuthenticated) {
    return (
      <div className="checkout-page">
        <div className="container">
          <h1>Checkout</h1>
          <div className="checkout-empty">
            <p>
              Please <Link to={ROUTES.LOGIN}>login</Link> to continue checkout
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="checkout-page">
        <div className="container">
          <h1>Checkout</h1>
          <div className="checkout-empty">
            <p>Your cart is empty</p>
            <Link to={ROUTES.PRODUCTS} className="checkout-link">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!shippingAddress.trim()) {
      showError("Shipping address is required");
      return;
    }

    setIsSubmitting(true);

    try {
      if (paymentMethod === "momo" || paymentMethod === "zalopay") {
        const response = await paymentService.createPayment(paymentMethod, {
          items: cart.items,
          shippingAddress: shippingAddress.trim(),
        });

        window.location.href = response.paymentUrl;
        return;
      }

      await Promise.all(
        cart.items.map((item) =>
          orderService.create({
            productId: item.productId,
            quantity: item.quantity,
            shippingAddress: shippingAddress.trim(),
            paymentMethod,
          }),
        ),
      );

      clearCart();
      showSuccess("Order created successfully");
      navigate(ROUTES.ORDERS);
    } catch (error: any) {
      const message =
        error?.response?.data?.message || error?.message || "Checkout failed";
      showError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="checkout-page">
      <div className="container">
        <h1>Checkout</h1>

        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <div className="checkout-section">
              <h2>Shipping</h2>
              <label htmlFor="shippingAddress">Shipping Address</label>
              <textarea
                id="shippingAddress"
                value={shippingAddress}
                onChange={(event) => setShippingAddress(event.target.value)}
                placeholder="Street, city, state, postal code"
                rows={5}
                required
              />
            </div>

            <div className="checkout-section">
              <h2>Payment</h2>
              <label htmlFor="paymentMethod">Payment Method</label>
              <select
                id="paymentMethod"
                value={paymentMethod}
                onChange={(event) => setPaymentMethod(event.target.value)}
              >
                <option value="cash_on_delivery">Cash on Delivery</option>
                <option value="bank_transfer">Bank Transfer</option>
                <option value="credit_card">Credit Card</option>
                <option value="momo">Momo</option>
                <option value="zalopay">ZaloPay</option>
              </select>
            </div>

            <button
              type="submit"
              className="place-order-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Placing Order..." : "Place Order"}
            </button>
          </form>

          <aside className="checkout-summary">
            <h2>Your Items</h2>
            <div className="checkout-items">
              {cart.items.map((item) => (
                <div key={item.productId} className="checkout-item">
                  <div>
                    <h3>{item.productName}</h3>
                    <p>Qty: {item.quantity}</p>
                  </div>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="checkout-total">
              <span>Total</span>
              <strong>{formatPrice(totalPrice)}</strong>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
