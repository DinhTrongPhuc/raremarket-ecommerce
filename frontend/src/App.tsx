import { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";
import { useAuth } from "@hooks/useAuth";
import { Header } from "@components/Header";
import { Toast } from "@components/Toast";
import { Home } from "@pages/Home";
import { Products } from "@pages/Products";
import { Login, Register } from "@pages/Auth";
import { Cart } from "@pages/Cart";
import { Checkout } from "@pages/Checkout";
import { Orders } from "@pages/Orders";
import { PaymentResult } from "@pages/PaymentResult";
import { ProductDetail } from "@pages/ProductDetail";
import { SellProduct } from "@pages/SellProduct";
import { ROUTES } from "@utils/constants";
import { setAppNavigate } from "@utils/navigation";
import "./App.css";

function NavigationBridge() {
  const navigate = useNavigate();

  useEffect(() => {
    setAppNavigate(navigate);
    return () => setAppNavigate(null);
  }, [navigate]);

  return null;
}

function App() {
  const { hydrate, isAuthenticated } = useAuth();

  useEffect(() => {
    hydrate();
  }, []);

  return (
    <Router>
      <NavigationBridge />
      <div className="app">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path={ROUTES.HOME} element={<Home />} />
            <Route
              path={ROUTES.LOGIN}
              element={
                isAuthenticated ? <Navigate to={ROUTES.HOME} /> : <Login />
              }
            />
            <Route
              path={ROUTES.REGISTER}
              element={
                isAuthenticated ? <Navigate to={ROUTES.HOME} /> : <Register />
              }
            />
            <Route path={ROUTES.PRODUCTS} element={<Products />} />
            <Route path={ROUTES.PRODUCT_DETAIL} element={<ProductDetail />} />
            <Route
              path={ROUTES.SELL_PRODUCT}
              element={
                isAuthenticated ? (
                  <SellProduct />
                ) : (
                  <Navigate to={ROUTES.LOGIN} />
                )
              }
            />
            <Route
              path={ROUTES.CART}
              element={
                isAuthenticated ? <Cart /> : <Navigate to={ROUTES.LOGIN} />
              }
            />
            <Route
              path={ROUTES.CHECKOUT}
              element={
                isAuthenticated ? <Checkout /> : <Navigate to={ROUTES.LOGIN} />
              }
            />
            <Route path={ROUTES.PAYMENT_RESULT} element={<PaymentResult />} />
            <Route
              path={ROUTES.ORDERS}
              element={
                isAuthenticated ? <Orders /> : <Navigate to={ROUTES.LOGIN} />
              }
            />
            <Route path="*" element={<Navigate to={ROUTES.HOME} />} />
          </Routes>
        </main>
        <Toast />
      </div>
    </Router>
  );
}

export default App;
