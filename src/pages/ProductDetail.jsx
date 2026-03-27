import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { ShoppingCart, Heart, ShieldCheck, Truck, ArrowLeft, Star } from 'lucide-react';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <Link to="/" className="back-link"><ArrowLeft size={16} /> Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <div className="breadcrumb">
        <Link to="/">Home</Link> / <span>{product.category}</span> / <span>{product.name}</span>
      </div>

      <div className="product-detail-container">
        {/* Gallery Section */}
        <div className="product-gallery">
          <div className="main-image-container">
            <img src={product.image} alt={product.name} className="main-image" />
          </div>
          {/* Mock thumbnail placeholders */}
          <div className="thumbnail-list">
            <div className="thumbnail active"><img src={product.image} alt="" /></div>
            <div className="thumbnail"><img src={product.image} alt="" /></div>
            <div className="thumbnail"><img src={product.image} alt="" /></div>
          </div>
        </div>

        {/* Info Section */}
        <div className="product-info-section">
          <div className="product-header">
            <h1 className="product-title">{product.name}</h1>
            <div className="product-meta">
              <div className="product-rating">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className={i < Math.floor(product.rating) ? "star-filled" : "star-empty"} />
                ))}
                <span>{product.rating} ({product.reviews} reviews)</span>
              </div>
              <span className="stock-status">In Stock</span>
            </div>
          </div>

          <div className="product-price-container">
            <span className="product-price">${product.price.toFixed(2)}</span>
            <span className="product-shipping">Free shipping available</span>
          </div>

          <p className="product-description">{product.description}</p>

          <div className="product-actions">
            <div className="quantity-selector">
              <button className="qty-btn">-</button>
              <input type="number" defaultValue="1" min="1" className="qty-input" />
              <button className="qty-btn">+</button>
            </div>
            
            <button className="btn-add-to-cart">
              <ShoppingCart size={20} /> Add to Cart
            </button>
            <button className="btn-wishlist">
              <Heart size={20} />
            </button>
          </div>

          <div className="product-perks">
            <div className="perk">
              <Truck size={24} className="perk-icon" />
              <div>
                <strong>Free Delivery</strong>
                <p>Enter postal code for Delivery Availability</p>
              </div>
            </div>
            <div className="perk">
              <ShieldCheck size={24} className="perk-icon" />
              <div>
                <strong>Return Delivery</strong>
                <p>Free 30 Days Delivery Returns. Details</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Specifications Section */}
      <section className="product-specs-section">
        <h2>Technical Specifications</h2>
        <div className="specs-table">
          {Object.entries(product.specs).map(([key, value]) => (
            <div className="spec-row" key={key}>
              <div className="spec-key">{key}</div>
              <div className="spec-value">{value}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
