import { useParams, Link, useNavigate } from 'react-router-dom';
import { getCategoryById, getProductsByCategory } from '../data/productsData';
import ProductCard from '../components/ProductCard';
import './CategoryPage.css';

const CategoryPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const category = getCategoryById(id);
  const products = getProductsByCategory(parseInt(id));

  if (!category) {
    return (
      <div className="container" style={{ padding: '100px 40px', textAlign: 'center' }}>
        <h2>Category not found</h2>
        <Link to="/" className="back-btn">Go back to home</Link>
      </div>
    );
  }

  return (
    <div className="category-page">
      <div 
        className="category-hero"
        style={{ background: `linear-gradient(135deg, ${category.color} 0%, ${category.color}dd 100%)` }}
      >
        <div className="container">
          <button onClick={() => navigate(-1)} className="back-button-white">
            ← Back
          </button>
          <div className="category-hero-content">
            <span className="category-hero-icon">{category.icon}</span>
            <h1 className="category-hero-title">{category.name}</h1>
            <p className="category-hero-description">{category.description}</p>
            <div className="category-stats">
              <span className="stat-item">{products.length} Products</span>
              <span className="stat-divider">•</span>
              <span className="stat-item">Best Quality</span>
              <span className="stat-divider">•</span>
              <span className="stat-item">Fast Shipping</span>
            </div>
          </div>
        </div>
      </div>

      <div className="category-content">
        <div className="container">
          <div className="category-header">
            <h2 className="products-title">All {category.name}</h2>
            <div className="filter-controls">
              <select className="sort-select">
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {products.length > 0 ? (
            <div className="category-products-grid">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="no-products">
              <p>No products found in this category.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
