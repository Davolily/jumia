import React from 'react';
import { ChevronRight, ChevronLeft, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import './Shop.css';

const electronicsProducts = [
    {
        id: 1,
        name: 'Wireless Pro Headphones',
        price: 199.00,
        original: 249.00,
        rating: 4.8,
        reviews: 254,
        image: '/prod-headphones.png',
        tag: '-20%'
    },
    {
        id: 2,
        name: 'Home Smart Speaker',
        price: 79.99,
        original: null,
        rating: 4.9,
        reviews: 210,
        image: '/cat-electronics.png',
        tag: 'Best Seller'
    },
    {
        id: 3,
        name: '4K Ultra HD Monitor',
        price: 299.00,
        original: 340.00,
        rating: 4.6,
        reviews: 89,
        image: '/cat-electronics.png',
        tag: null
    },
    {
        id: 4,
        name: "Smart Watch Series 5",
        price: 349.00,
        original: null,
        rating: 4.7,
        reviews: 142,
        image: '/cat-accessories.png',
        tag: 'New'
    },
    {
        id: 5,
        name: 'Bluetooth Earbuds',
        price: 59.99,
        original: null,
        rating: 4.3,
        reviews: 56,
        image: '/prod-headphones.png',
        tag: null
    },
    {
        id: 6,
        name: "Mechanical Keyboard",
        price: 129.00,
        original: null,
        rating: 4.8,
        reviews: 112,
        image: '/cat-electronics.png',
        tag: null
    },
    {
        id: 7,
        name: 'Gaming Mouse',
        price: 49.99,
        original: 65.00,
        rating: 4.5,
        reviews: 78,
        image: '/cat-electronics.png',
        tag: 'Sale'
    },
    {
        id: 8,
        name: 'Tablet Pro 11"',
        price: 599.00,
        original: null,
        rating: 4.9,
        reviews: 67,
        image: '/cat-electronics.png',
        tag: null
    },
    {
        id: 9,
        name: 'Portable Power Bank',
        price: 29.99,
        original: null,
        rating: 4.4,
        reviews: 320,
        image: '/cat-electronics.png',
        tag: null
    }
];

const ElectronicsShop = () => {
    return (
        <div className="shop-page">
            <div className="container">
                <div className="breadcrumbs">
                    <Link to="/">Home</Link> <ChevronRight size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /> Electronics
                </div>

                <h1 className="page-title">Electronics</h1>

                <div className="shop-layout">
                    {/* Sidebar */}
                    <aside className="shop-sidebar">
                        <div className="filter-section">
                            <h3>Categories</h3>
                            <ul className="filter-list">
                                <li className="filter-item active">
                                    <span>All Electronics</span>
                                    <span className="filter-count">84</span>
                                </li>
                                <li className="filter-item">
                                    <span>Audio</span>
                                    <span className="filter-count">32</span>
                                </li>
                                <li className="filter-item">
                                    <span>Wearables</span>
                                    <span className="filter-count">24</span>
                                </li>
                                <li className="filter-item">
                                    <span>Computers</span>
                                    <span className="filter-count">18</span>
                                </li>
                                <li className="filter-item">
                                    <span>Accessories</span>
                                    <span className="filter-count">10</span>
                                </li>
                            </ul>
                        </div>

                        <div className="filter-section">
                            <h3>Price Range</h3>
                            <div className="price-inputs">
                                <input type="text" placeholder="$ Min" className="price-input" />
                                <span>-</span>
                                <input type="text" placeholder="$ Max" className="price-input" />
                            </div>
                            <button className="apply-btn">Apply</button>
                        </div>

                        <div className="filter-section">
                            <h3>Brands</h3>
                            <ul className="filter-list">
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="checkbox" /> Apple
                                    </label>
                                </li>
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="checkbox" defaultChecked /> Samsung
                                    </label>
                                </li>
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="checkbox" /> Sony
                                    </label>
                                </li>
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="checkbox" /> Logitech
                                    </label>
                                </li>
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="checkbox" /> Bose
                                    </label>
                                </li>
                            </ul>
                        </div>

                        <div className="filter-section">
                            <h3>Ratings</h3>
                            <ul className="filter-list">
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="radio" name="rating-elec" />
                                        <div style={{ display: 'flex', gap: '2px' }}>
                                            {[1, 2, 3, 4].map(i => <Star key={i} size={14} fill="#FBBF24" color="#FBBF24" />)}
                                            <Star size={14} color="#D1D5DB" />
                                        </div>
                                        & Up
                                    </label>
                                </li>
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="radio" name="rating-elec" />
                                        <div style={{ display: 'flex', gap: '2px' }}>
                                            {[1, 2, 3].map(i => <Star key={i} size={14} fill="#FBBF24" color="#FBBF24" />)}
                                            <Star size={14} color="#D1D5DB" />
                                            <Star size={14} color="#D1D5DB" />
                                        </div>
                                        & Up
                                    </label>
                                </li>
                            </ul>
                        </div>
                    </aside>

                    {/* Main Grid */}
                    <main>
                        <div className="shop-controls">
                            <span className="results-count">Showing <strong>1-9</strong> of <strong>84</strong> results</span>
                            <div className="sort-box">
                                Sort by:
                                <select className="sort-select">
                                    <option>Most Popular</option>
                                    <option>Price: Low to High</option>
                                    <option>Price: High to Low</option>
                                    <option>Newest</option>
                                </select>
                            </div>
                        </div>

                        <div className="shop-grid">
                            {electronicsProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>

                        <div className="pagination">
                            <button className="page-btn" disabled><ChevronLeft size={18} /></button>
                            <button className="page-btn active">1</button>
                            <button className="page-btn">2</button>
                            <button className="page-btn">3</button>
                            <span style={{ display: 'flex', alignItems: 'end', padding: '0 0.5rem' }}>...</span>
                            <button className="page-btn">9</button>
                            <button className="page-btn"><ChevronRight size={18} /></button>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default ElectronicsShop;
