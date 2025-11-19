import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/productsData';
import './AllCollections.css';

const AllCollections = () => {
  return (
    <div className="all-collections-page">
      <div className="collections-hero">
        <div className="container">
          <div className="collections-hero-content">
            <span className="collections-icon">🎁</span>
            <h1 className="collections-title">All Collections</h1>
            <p className="collections-description">
              Explore our complete range of educational and fun toys for all ages
            </p>
            <div className="collections-count">
              <span className="count-badge">{products.length} Products Available</span>
            </div>
          </div>
        </div>
      </div>

      <div className="collections-content">
        <div className="container">
          <div className="filter-bar">
            <div className="filter-group">
              <label>Sort By:</label>
              <select className="filter-select">
                <option value="featured">Featured</option>
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="discount">Best Deals</option>
              </select>
            </div>
          </div>

          <div className="products-grid">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllCollections;
