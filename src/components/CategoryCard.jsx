import { Link } from 'react-router-dom';
import './CategoryCard.css';

const CategoryCard = ({ category }) => {
  return (
    <Link 
      to={`/category/${category.id}`} 
      className="category-card"
      style={{ '--category-color': category.color }}
    >
      <div className="category-content">
        <span className="category-icon">{category.icon}</span>
        <h3 className="category-name">{category.name}</h3>
        <p className="category-description">{category.description}</p>
        <button className="category-btn">Shop Now</button>
      </div>
      <div className="category-image-wrapper">
        <img src={category.image} alt={category.name} className="category-image" />
      </div>
    </Link>
  );
};

export default CategoryCard;
