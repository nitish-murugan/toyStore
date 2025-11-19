import { Link } from 'react-router-dom';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="product-image-container">
        {product.discount && (
          <div className="discount-badge">{product.discount}% OFF</div>
        )}
        <img src={product.image} alt={product.name} className="product-image" />
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <div className="product-pricing">
          {product.originalPrice && (
            <span className="original-price">Rs. {product.originalPrice.toLocaleString()}</span>
          )}
          <span className="current-price">Rs. {product.price.toLocaleString()}</span>
        </div>
        <div className="product-rating">
          <span className="stars">⭐ {product.rating}</span>
          <span className="reviews">({product.reviews} reviews)</span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
