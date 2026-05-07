import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCart } from "@hooks/useCart";
import { showSuccess, showError } from "@components/Toast";
import { ROUTES } from "@utils/constants";
import "./Checkout.css";

export const PaymentResult = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { clearCart } = useCart();

  const query = new URLSearchParams(location.search);
  const status = query.get("status") || "unknown";
  const message = query.get("message") || "Payment completed";

  useEffect(() => {
    if (status === "success") {
      clearCart();
      showSuccess("Thanh toán Momo thành công. Đơn hàng sẽ được xử lý.");
    }

    if (status !== "success") {
      showError(`Payment result: ${message}`);
    }

    const timer = setTimeout(() => {
      navigate(ROUTES.ORDERS);
    }, 2500);

    return () => clearTimeout(timer);
  }, [clearCart, message, navigate, status]);

  return (
    <div className="checkout-page">
      <div className="container">
        <h1>Payment Result</h1>
        <div className="checkout-summary">
          <p>Status: {status}</p>
          <p>{message}</p>
          <p>Bạn sẽ được chuyển hướng tới trang đơn hàng.</p>
        </div>
      </div>
    </div>
  );
};
