import { Link } from 'react-router-dom';
import './Banner.css';

const Banner = () => {
  return (
    <>
      <div className="promo-bar">
        <div className="promo-item" style={{ background: '#FF6B35' }}>
          <span className="promo-icon">📦</span>
          <span>Free Returns Within 14 Days</span>
        </div>
        <div className="promo-item" style={{ background: '#FF1493' }}>
          <span className="promo-icon">🚚</span>
          <span>Free Shipping on all orders over $90</span>
        </div>
        <div className="promo-item" style={{ background: '#00BFFF' }}>
          <span className="promo-icon">🎁</span>
          <span>Free Gift for orders over $120</span>
        </div>
      </div>

      <div className="main-banner">
        <div className="banner-content">
          <h1 className="banner-title">
            <span className="title-early">EARLY</span>
            <span className="title-black">Black Friday</span>
            <span className="title-sale">SALE</span>
          </h1>
          <div className="banner-offer">
            <p className="offer-text">
              <span className="offer-highlight">EXTRA 15% OFF</span> early picks with code
            </p>
            <p className="offer-code">EARLY15 when you spend $99+.</p>
          </div>
          <a href="#special-sales" className="shop-btn">
            Shop Early Deals ›
          </a>
          <p className="offer-expiry">Offer ends Sunday, November 23rd, 2025 at 11:59 PM.</p>
        </div>
        <div className="banner-image-section">
          <div className="toy-collection">
            <div className="toy-item toy-robot">🤖</div>
            <div className="toy-item toy-camera">📷</div>
            <div className="toy-item toy-headphone">🎧</div>
            <div className="toy-item toy-game">🎮</div>
          </div>
        </div>
      </div>

      <div className="hero-banner">
        <div className="hero-content">
          <div className="hero-icon">▶️</div>
          <h2 className="hero-title">Smarter Way to Play</h2>
          <p className="hero-description">
            At ToyWorld we offer top-quality toys<br />
            and games to spark curiosity and inspire<br />
            creativity.
          </p>
          <div className="hero-buttons">
            <Link to="/" className="hero-btn primary">Best Toys 2025 🔥</Link>
            <Link to="/category/1" className="hero-btn secondary">Shop AI Robots ⭐</Link>
          </div>
          <div className="hero-rating">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="customers">+80,000 Happy Customers</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Banner;
