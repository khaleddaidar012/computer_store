import React from 'react';
import { Link } from 'react-router-dom';
import { Monitor, Search, ShoppingCart, Menu } from 'lucide-react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo-section">
          <Link to="/" className="logo">
            <Monitor className="logo-icon" size={28} />
            <span className="logo-text">هلال كمبيوتر</span>
          </Link>
        </div>
        
        <div className="search-section">
          <div className="search-bar">
            <input type="text" placeholder="Search laptops, accessories..." />
            <button className="search-btn">
              <Search size={20} />
            </button>
          </div>
        </div>

        <nav className="nav-actions">
          <Link to="/" className="nav-link" style={{ fontSize: '20px' }}>لابتوب</Link>
          <Link to="/" className="nav-link" style={{ fontSize: '20px' }}>كمبيوتر </Link>
          <Link to="/" className="nav-link" style={{ fontSize: '20px' }}>اكسسوارات</Link>
          
          <button className="cart-btn">
            <ShoppingCart size={24} />
            <span className="cart-badge">3</span>
          </button>
          <button className="menu-btn">
            <Menu size={24} />
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
