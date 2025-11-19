import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/productsData';
import './ShopByAge.css';

const ShopByAge = () => {
  const [selectedAge, setSelectedAge] = useState('all');

  const ageRanges = [
    { id: 'all', label: 'All Ages', range: null },
    { id: '0-3', label: '0-3 Years', range: [0, 3] },
    { id: '3-5', label: '3-5 Years', range: [3, 5] },
    { id: '5-8', label: '5-8 Years', range: [5, 8] },
    { id: '8-12', label: '8-12 Years', range: [8, 12] },
    { id: '12+', label: '12+ Years', range: [12, 100] }
  ];

  const parseAgeRange = (ageString) => {
    const match = ageString.match(/(\d+)-(\d+)/);
    if (match) {
      return [parseInt(match[1]), parseInt(match[2])];
    }
    return [0, 100];
  };

  const filterProductsByAge = () => {
    if (selectedAge === 'all') return products;

    const selectedRange = ageRanges.find(range => range.id === selectedAge);
    if (!selectedRange || !selectedRange.range) return products;

    return products.filter(product => {
      const [minAge, maxAge] = parseAgeRange(product.ageRange);
      const [filterMin, filterMax] = selectedRange.range;
      
      return (minAge <= filterMax && maxAge >= filterMin);
    });
  };

  const filteredProducts = filterProductsByAge();

  return (
    <div className="shop-by-age-page">
      <div className="age-hero">
        <div className="container">
          <div className="age-hero-content">
            <span className="age-icon">😊</span>
            <h1 className="age-title">Shop by Age</h1>
            <p className="age-description">
              Find age-appropriate toys perfectly suited for your child's development stage
            </p>
          </div>
        </div>
      </div>

      <div className="age-content">
        <div className="container">
          <div className="age-filter-section">
            <h2 className="filter-title">Select Age Range</h2>
            <div className="age-buttons">
              {ageRanges.map(range => (
                <button
                  key={range.id}
                  className={`age-button ${selectedAge === range.id ? 'active' : ''}`}
                  onClick={() => setSelectedAge(range.id)}
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>

          <div className="results-section">
            <div className="results-header">
              <h3>{filteredProducts.length} Products Found</h3>
              {selectedAge !== 'all' && (
                <button className="clear-filter" onClick={() => setSelectedAge('all')}>
                  Clear Filter ✕
                </button>
              )}
            </div>

            {filteredProducts.length > 0 ? (
              <div className="products-grid">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="no-results">
                <span className="no-results-icon">🔍</span>
                <h3>No products found</h3>
                <p>Try selecting a different age range</p>
              </div>
            )}
          </div>

          <div className="age-guide">
            <h2>Age Selection Guide</h2>
            <div className="guide-grid">
              <div className="guide-card">
                <span className="guide-icon">👶</span>
                <h3>0-3 Years</h3>
                <p>Focus on sensory development, motor skills, and basic cause-and-effect learning</p>
              </div>
              <div className="guide-card">
                <span className="guide-icon">🧒</span>
                <h3>3-5 Years</h3>
                <p>Encourage creativity, imagination, and early problem-solving skills</p>
              </div>
              <div className="guide-card">
                <span className="guide-icon">👦</span>
                <h3>5-8 Years</h3>
                <p>Support reading, math skills, and more complex creative projects</p>
              </div>
              <div className="guide-card">
                <span className="guide-icon">👧</span>
                <h3>8-12 Years</h3>
                <p>Challenge with advanced STEM concepts and strategic thinking</p>
              </div>
              <div className="guide-card">
                <span className="guide-icon">🧑</span>
                <h3>12+ Years</h3>
                <p>Engage with sophisticated hobbies and skill-building activities</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopByAge;
