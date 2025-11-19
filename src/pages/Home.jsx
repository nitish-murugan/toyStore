import Banner from '../components/Banner';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';
import { products, categories } from '../data/productsData';
import './Home.css';

const Home = () => {
  // Get featured products (products on sale)
  const featuredProducts = products.filter(p => p.discount >= 30).slice(0, 4);

  return (
    <div className="home">
      <Banner />

      {/* Special Sales Section */}
      <section id="special-sales" className="section special-sales">
        <div className="container">
          <div className="section-header">
            <span className="section-icon">✨</span>
            <h2 className="section-title">Special sales</h2>
          </div>
          <div className="products-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section categories">
        <div className="container">
          <div className="section-header">
            <span className="section-icon">⚡</span>
            <h2 className="section-title">Shop your favourite categories</h2>
          </div>
          <div className="categories-grid">
            {categories.map(category => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Brand Partners */}
      <section className="section brands">
        <div className="container">
          <div className="brands-scroll">
            <div className="brand-item">WASHINGTONIAN</div>
            <div className="brand-item">Fatherly</div>
            <div className="brand-item">Cheapsim™</div>
            <div className="brand-item">TWO MAMA BEARS</div>
            <div className="brand-item">RCI</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="footer-logo">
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
              </div>
              <p className="footer-description">
                Your ultimate destination for quality toys and games that spark curiosity and inspire creativity.
              </p>
            </div>
            <div className="footer-section">
              <h4>Shop</h4>
              <ul>
                <li><a href="/">All Collections</a></li>
                <li><a href="/">Holiday Gifts</a></li>
                <li><a href="/">Best Toys 2025</a></li>
                <li><a href="/">New Arrivals</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Support</h4>
              <ul>
                <li><a href="/">FAQ</a></li>
                <li><a href="/">Contact Us</a></li>
                <li><a href="/">Track Order</a></li>
                <li><a href="/">Returns</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>About</h4>
              <ul>
                <li><a href="/">About Us</a></li>
                <li><a href="/">Magazine</a></li>
                <li><a href="/">Corner</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 ToyWorld. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
