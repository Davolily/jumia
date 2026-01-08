import React from 'react';
import { Search, User, Heart, ShoppingCart, Store, Menu } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
    const location = useLocation();

    const isActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <header className="header">
            <div className="container">
                <div className="header-top">
                    <div className="mobile-menu-btn" style={{ display: 'none' }}>
                        <Menu size={24} />
                    </div>
                    <Link to="/" className="logo">
                        <div className="logo-icon">
                            <Store size={24} />
                        </div>
                        General Store
                    </Link>

                    <div className="search-bar">
                        <Search className="search-icon" size={20} />
                        <input
                            type="text"
                            placeholder="Search for products, brands and more"
                            className="search-input"
                        />
                    </div>

                    <div className="nav-actions">
                        <div className="action-item">
                            <User size={24} />
                        </div>
                        <div className="action-item">
                            <Heart size={24} />
                        </div>
                        <div className="action-item">
                            <ShoppingCart size={24} />
                            <span className="cart-badge">2</span>
                        </div>
                    </div>
                </div>
            </div>

            <nav className="header-nav">
                <div className="container">
                    <ul className="nav-list">
                        <li><Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link></li>
                        <li><Link to="/shop" className={`nav-link ${isActive('/shop')}`}>Shop All</Link></li>
                        <li><Link to="/men" className={`nav-link ${isActive('/men')}`}>Men</Link></li>
                        <li><Link to="/women" className={`nav-link ${isActive('/women')}`}>Women</Link></li>
                        <li><Link to="/electronics" className={`nav-link ${isActive('/electronics')}`}>Electronics</Link></li>
                        <li><Link to="/home-living" className={`nav-link ${isActive('/home-living')}`}>Home & Living</Link></li>
                        <li><Link to="/sale" className={`nav-link sale ${isActive('/sale')}`}>Sale</Link></li>
                    </ul>
                </div>
            </nav>
        </header>
    );
};

export default Header;
