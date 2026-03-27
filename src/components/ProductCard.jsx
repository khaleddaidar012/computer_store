import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <div className="product-badge">New Arrival</div>
        <img src={product.image} alt={product.name} className="product-image" />
        <div className="product-actions-overlay">
          <button className="quick-add-btn">
            <ShoppingCart size={20} />
            <span>اطلب الان</span>
          </button>
        </div>
      </div>
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <Link to={`/product/${product.id}`} className="product-title-link">
          <h3 className="product-title" style={{ fontSize: '20px' }}>{product.name}</h3>
        </Link>
        <div className="product-rating">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} className={i < Math.floor(product.rating) ? "star-filled" : "star-empty"} />
          ))}
          <span className="rating-count">({product.reviews})</span>
        </div>
        <div className="product-price">ج {product.price.toFixed(2)}</div>
      </div>
    </div>
  );
};

export default ProductCard;
