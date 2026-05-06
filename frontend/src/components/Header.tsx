import type { FC } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@hooks/useAuth";
import { ROUTES } from "@utils/constants";
import "./Header.css";

export const Header: FC = () => {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to={ROUTES.HOME} className="logo">
            RareMarket
          </Link>

          <nav className="nav">
            <ul>
              <li>
                <Link to={ROUTES.PRODUCTS}>Products</Link>
              </li>
              {isAuthenticated && (
                <>
                  <li>
                    <Link to={ROUTES.SELL_PRODUCT}>Sell</Link>
                  </li>
                  <li>
                    <Link to={ROUTES.CART}>Cart</Link>
                  </li>
                  <li>
                    <Link to={ROUTES.ORDERS}>Orders</Link>
                  </li>
                </>
              )}
            </ul>
          </nav>

          <div className="auth-section">
            {isAuthenticated ? (
              <>
                <span className="user-info">{user?.firstName}</span>
                <button className="logout-btn" onClick={logout}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to={ROUTES.LOGIN} className="link">
                  Login
                </Link>
                <Link to={ROUTES.REGISTER} className="link primary">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
