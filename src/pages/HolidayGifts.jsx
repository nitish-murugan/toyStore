import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/productsData';
import './HolidayGifts.css';

const HolidayGifts = () => {
  // Get products with high discounts for holiday gifts
  const holidayGifts = products.filter(p => p.discount >= 30);

  return (
    <div className="holiday-gifts-page">
      <div className="holiday-hero">
        <div className="container">
          <div className="holiday-hero-content">
            <span className="holiday-icon">🎄</span>
            <h1 className="holiday-title">Holiday Gifts</h1>
            <p className="holiday-description">
              Perfect gifts for the holiday season - carefully selected toys that bring joy and learning
            </p>
            <div className="holiday-stats">
              <span className="stat-badge">🎁 Special Discounts</span>
              <span className="stat-badge">🚚 Fast Delivery</span>
              <span className="stat-badge">🎀 Gift Wrapping Available</span>
            </div>
          </div>
        </div>
      </div>

      <div className="holiday-content">
        <div className="container">
          <div className="section-header">
            <h2>Best Holiday Picks</h2>
            <p>Top-rated toys perfect for gifting this season</p>
          </div>

          <div className="products-grid">
            {holidayGifts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HolidayGifts;
