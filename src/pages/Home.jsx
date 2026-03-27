import React from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">خليك دايمًا سابق بخطوة</h1>
          <p className="hero-subtitle" style={{ fontSize: '20px' }}>
اكتشف مجموعتنا المميزة من أجهزة اللابتوب، الحواسيب المكتبية , والإكسسوارات الحديثة .          </p>
          <div className="hero-actions">
            <button className="btn-primary">
             ! اطلب الان  <ArrowRight size={20} />
            </button>
            <button className="btn-secondary">استكشف الاجهزة المتاحة</button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-glow"></div>
          <img 
            src="https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=1000" 
            alt="Premium laptop" 
            className="hero-image"
          />
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="section-header">
          <h2 className="section-title">التصنيفات</h2>
          <button className="view-all-btn">View All <ChevronRight size={16} /></button>
        </div>
        <div className="categories-grid">
          {categories.map((category) => (
            <div key={category.id} className="category-card">
              <img src={category.image} alt={category.name} className="category-image" />
              <div className="category-overlay">
                <h3 className="category-name">{category.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Most Selling Products Section */}
      <section className="products-section">
        <div className="section-header">
          <h2 className="section-title">الاكثر مبيعا </h2>
          <p className="section-subtitle">Our top-rated performance machines</p>
        </div>
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
      
      {/* Newsletter / CTA */}
      <section className="cta-section">
        <div className="cta-container">
          <h2>Upgrade Your Setup Today</h2>
          <p>Join Hilal Computers Pro program to get exclusive discounts and early access to new releases.</p>
          <div className="cta-form">
            <input type="email" placeholder="Enter your email address" />
            <button className="btn-primary">Subscribe</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
