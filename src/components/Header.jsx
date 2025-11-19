import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="top-bar">
        <div className="social-links">
          <a href="#" aria-label="Email"><span>@</span></a>
          <a href="#" aria-label="Facebook"><span>f</span></a>
          <a href="#" aria-label="Instagram"><span>📷</span></a>
          <a href="#" aria-label="Pinterest"><span>P</span></a>
        </div>
        <nav className="top-nav">
          <Link to="/">Corner</Link>
          <Link to="/">Magazine</Link>
          <Link to="/">About Us</Link>
          <Link to="/">Track my Order</Link>
          <Link to="/">FAQ</Link>
          <Link to="/">Contact</Link>
        </nav>
      </div>

      <div className="main-header">
        <Link to="/" className="logo">
          <div className="logo-icon">
            <div className="logo-eyes">
              <span className="eye"></span>
              <span className="eye"></span>
            </div>
          </div>
          <div className="logo-text">
            <span className="logo-little">Toy</span>
            <span className="logo-learners">World</span>
          </div>
        </Link>

        <nav className="main-nav">
          <Link to="/holiday-gifts" className="nav-item">
            <span className="nav-icon">🎄</span> Holiday Gifts
          </Link>
          <Link to="/all-collections" className="nav-item">
            <span className="nav-icon">🎁</span> All Collections
          </Link>
          <Link to="/type-of-toys" className="nav-item">
            <span className="nav-icon">🎲</span> Type of Toys
          </Link>
          <Link to="/shop-by-age" className="nav-item">
            <span className="nav-icon">😊</span> Shop by Age
          </Link>
        </nav>

        <div className="header-actions">
          <button className="icon-btn" aria-label="Search">
            <span>🔍</span>
          </button>
          <button className="icon-btn cart-btn" aria-label="Cart">
            <span>🛒</span>
            <span className="cart-badge">0</span>
          </button>
          <Link to="/" className="login-btn">
            Login <span className="arrow">→</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
