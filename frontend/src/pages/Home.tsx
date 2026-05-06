import type { FC } from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "@utils/constants";
import "./Home.css";

export const Home: FC = () => {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to RareMarket</h1>
          <p>Discover rare and unique products from sellers around the world</p>
          <Link to={ROUTES.PRODUCTS} className="cta-btn">
            Start Shopping
          </Link>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Why Choose RareMarket?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🛍️</div>
              <h3>Wide Selection</h3>
              <p>
                Browse thousands of rare and unique products from verified
                sellers
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure Trading</h3>
              <p>Safe transactions with buyer and seller protection</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⭐</div>
              <h3>Trusted Reviews</h3>
              <p>Make informed decisions with authentic ratings and reviews</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3>Fast Shipping</h3>
              <p>Quick and reliable delivery to your doorstep</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <h2>Ready to start your journey?</h2>
          <div className="cta-buttons">
            <Link to={ROUTES.REGISTER} className="cta-btn primary">
              Create Account
            </Link>
            <Link to={ROUTES.PRODUCTS} className="cta-btn secondary">
              Browse Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
