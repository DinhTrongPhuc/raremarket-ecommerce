import { useEffect, useState, type FC } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@hooks/useAuth";
import { orderService } from "@services/orderService";
import { showError, showSuccess } from "@components/Toast";
import { ORDER_STATUS_LABELS, ROUTES } from "@utils/constants";
import { formatDate, formatPrice } from "@utils/helpers";
import type { Order } from "@types";
import "./Orders.css";

export const Orders: FC = () => {
  const { isAuthenticated } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadOrders = async () => {
    try {
      setIsLoading(true);
      const response = await orderService.getMyOrders();
      setOrders(response.data || []);
    } catch (error: any) {
      const message =
        error?.response?.data?.message || error?.message || "Failed to load orders";
      showError(message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadOrders();
      return;
    }

    setIsLoading(false);
  }, [isAuthenticated]);

  const handleCancel = async (orderId: string) => {
    try {
      await orderService.cancel(orderId);
      showSuccess("Order cancelled");
      loadOrders();
    } catch (error: any) {
      const message =
        error?.response?.data?.message || error?.message || "Failed to cancel order";
      showError(message);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="orders-page">
        <div className="container">
          <h1>My Orders</h1>
          <div className="orders-empty">
            <p>
              Please <Link to={ROUTES.LOGIN}>login</Link> to view your orders
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="container">
        <h1>My Orders</h1>

        {isLoading ? (
          <div className="orders-empty">
            <p>Loading orders...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="orders-empty">
            <p>No orders yet</p>
            <Link to={ROUTES.PRODUCTS} className="orders-link">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <article key={order.id} className="order-card">
                <div className="order-top">
                  <div>
                    <h2>Order #{order.id.slice(0, 8)}</h2>
                    <p>{formatDate(order.createdAt)}</p>
                  </div>
                  <span className={`status-pill status-${order.status}`}>
                    {ORDER_STATUS_LABELS[order.status]}
                  </span>
                </div>

                <div className="order-grid">
                  <div>
                    <span>Product ID</span>
                    <strong>{order.productId}</strong>
                  </div>
                  <div>
                    <span>Quantity</span>
                    <strong>{order.quantity}</strong>
                  </div>
                  <div>
                    <span>Total</span>
                    <strong>{formatPrice(order.totalPrice)}</strong>
                  </div>
                  <div>
                    <span>Payment</span>
                    <strong>{order.paymentMethod}</strong>
                  </div>
                </div>

                <div className="order-footer">
                  <p>{order.shippingAddress}</p>
                  {["pending", "confirmed"].includes(order.status) && (
                    <button onClick={() => handleCancel(order.id)}>
                      Cancel Order
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
