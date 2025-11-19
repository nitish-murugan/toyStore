import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProductById } from '../data/productsData';
import './ProductPage.css';

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);

  if (!product) {
    return (
      <div className="container" style={{ padding: '100px 40px', textAlign: 'center' }}>
        <h2>Product not found</h2>
        <Link to="/" className="back-btn">Go back to home</Link>
      </div>
    );
  }

  return (
    <div className="product-page">
      <div className="container">
        <button onClick={() => navigate(-1)} className="back-button">
          ← Back
        </button>

        <div className="product-detail">
          <div className="product-image-section">
            <div className="main-product-image">
              {product.discount && (
                <div className="large-discount-badge">{product.discount}% OFF</div>
              )}
              <img src={product.image} alt={product.name} />
            </div>
          </div>

          <div className="product-details-section">
            <div className="breadcrumb">
              <Link to="/">Home</Link> / <Link to={`/category/${product.category}`}>Category</Link> / {product.name}
            </div>

            <h1 className="product-title">{product.name}</h1>

            <div className="product-rating-section">
              <span className="rating-stars">⭐ {product.rating}</span>
              <span className="rating-count">({product.reviews} reviews)</span>
              {product.inStock ? (
                <span className="stock-badge in-stock">✓ In Stock</span>
              ) : (
                <span className="stock-badge out-stock">Out of Stock</span>
              )}
            </div>

            <div className="product-price-section">
              {product.originalPrice && (
                <span className="original-price-large">Rs. {product.originalPrice.toLocaleString()}</span>
              )}
              <span className="current-price-large">Rs. {product.price.toLocaleString()}</span>
              {product.discount && (
                <span className="savings">You Save: Rs. {(product.originalPrice - product.price).toLocaleString()} ({product.discount}%)</span>
              )}
            </div>

            <div className="product-description">
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>

            <div className="product-features">
              <h3>Key Features</h3>
              <ul>
                {product.features.map((feature, index) => (
                  <li key={index}>✓ {feature}</li>
                ))}
              </ul>
            </div>

            <div className="product-age">
              <h3>Age Range</h3>
              <p className="age-badge">{product.ageRange}</p>
            </div>

            <div className="product-actions">
              <div className="quantity-selector">
                <button className="qty-btn">-</button>
                <span className="qty-value">1</span>
                <button className="qty-btn">+</button>
              </div>
              <button className="add-to-cart-btn">🛒 Add to Cart</button>
              <button className="buy-now-btn">Buy Now</button>
            </div>

            <div className="product-benefits">
              <div className="benefit-item">
                <span className="benefit-icon">🚚</span>
                <span>Free Shipping Over $90</span>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">↩️</span>
                <span>14 Days Return Policy</span>
              </div>
              <div className="benefit-item">
                <span className="benefit-icon">🎁</span>
                <span>Free Gift Over $120</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
