import { Link } from 'react-router-dom';
import CategoryCard from '../components/CategoryCard';
import { categories } from '../data/productsData';
import './TypeOfToys.css';

const TypeOfToys = () => {
  return (
    <div className="type-of-toys-page">
      <div className="toys-hero">
        <div className="container">
          <div className="toys-hero-content">
            <span className="toys-icon">🎲</span>
            <h1 className="toys-title">Type of Toys</h1>
            <p className="toys-description">
              Discover toys organized by type - from educational to active play
            </p>
            <div className="toys-stats">
              <span className="stat-item">{categories.length} Categories</span>
              <span className="stat-divider">•</span>
              <span className="stat-item">All Age Groups</span>
              <span className="stat-divider">•</span>
              <span className="stat-item">Premium Quality</span>
            </div>
          </div>
        </div>
      </div>

      <div className="toys-content">
        <div className="container">
          <div className="section-header">
            <h2>Browse by Category</h2>
            <p>Find the perfect toy for every interest and skill level</p>
          </div>

          <div className="categories-grid">
            {categories.map(category => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>

          <div className="info-section">
            <div className="info-grid">
              <div className="info-card">
                <span className="info-icon">🎓</span>
                <h3>Educational Value</h3>
                <p>All toys are designed to promote learning and development</p>
              </div>
              <div className="info-card">
                <span className="info-icon">✅</span>
                <h3>Safety Certified</h3>
                <p>Meets all international safety standards and regulations</p>
              </div>
              <div className="info-card">
                <span className="info-icon">🌟</span>
                <h3>Top Quality</h3>
                <p>Carefully selected from trusted brands worldwide</p>
              </div>
              <div className="info-card">
                <span className="info-icon">💝</span>
                <h3>Age Appropriate</h3>
                <p>Every toy is clearly labeled with recommended age ranges</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TypeOfToys;
