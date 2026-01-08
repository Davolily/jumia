import React from 'react';
import { ChevronRight, ChevronLeft, Star } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import './Shop.css';

const shopProducts = [
    {
        id: 1,
        name: 'Minimalist Analog Watch',
        price: 129.00,
        original: 180.00,
        rating: 4.5,
        reviews: 42,
        image: '/cat-accessories.png',
        tag: '-20%'
    },
    {
        id: 2,
        name: 'Vintage Sunglasses',
        price: 89.00,
        original: null,
        rating: 4.8,
        reviews: 128,
        image: '/cat-accessories.png',
        tag: null
    },
    {
        id: 3,
        name: 'Urban Leather Backpack',
        price: 149.00,
        original: null,
        rating: 4.2,
        reviews: 56,
        image: '/cat-fashion.png',
        tag: 'New'
    },
    {
        id: 4,
        name: 'Home Smart Speaker',
        price: 79.99,
        original: null,
        rating: 4.9,
        reviews: 210,
        image: '/cat-electronics.png',
        tag: null
    },
    {
        id: 5,
        name: 'Modern Desk Lamp',
        price: 45.00,
        original: null,
        rating: 4.0,
        reviews: 15,
        image: '/cat-home.png',
        tag: null
    },
    {
        id: 6,
        name: 'Designer Handbag',
        price: 249.00,
        original: null,
        rating: 5.0,
        reviews: 89,
        image: '/cat-accessories.png',
        tag: 'Hot'
    },
    {
        id: 7,
        name: 'Nordic Lounge Chair',
        price: 299.00,
        original: 350.00,
        rating: 4.6,
        reviews: 34,
        image: '/cat-home.png',
        tag: null
    },
    {
        id: 8,
        name: 'Wireless Pro Headphones',
        price: 199.00,
        original: 249.00,
        rating: 4.8,
        reviews: 254,
        image: '/prod-headphones.png',
        tag: null
    },
    {
        id: 9,
        name: 'Summer Floral Dress',
        price: 59.99,
        original: null,
        rating: 4.4,
        reviews: 67,
        image: '/cat-fashion.png',
        tag: null
    }
];

const Shop = () => {
    return (
        <div className="shop-page">
            <div className="container">
                <div className="breadcrumbs">
                    Home <ChevronRight size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /> Shop All
                </div>

                <h1 className="page-title">Shop All Products</h1>

                <div className="shop-layout">
                    {/* Sidebar */}
                    <aside className="shop-sidebar">
                        <div className="filter-section">
                            <h3>Categories</h3>
                            <ul className="filter-list">
                                <li className="filter-item active">
                                    <span>All Products</span>
                                    <span className="filter-count">124</span>
                                </li>
                                <li className="filter-item">
                                    <span>Electronics</span>
                                    <span className="filter-count">42</span>
                                </li>
                                <li className="filter-item">
                                    <span>Fashion</span>
                                    <span className="filter-count">56</span>
                                </li>
                                <li className="filter-item">
                                    <span>Home & Living</span>
                                    <span className="filter-count">18</span>
                                </li>
                                <li className="filter-item">
                                    <span>Accessories</span>
                                    <span className="filter-count">8</span>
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
                                        <input type="checkbox" /> Nike
                                    </label>
                                </li>
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="checkbox" /> Adidas
                                    </label>
                                </li>
                            </ul>
                        </div>

                        <div className="filter-section">
                            <h3>Ratings</h3>
                            <ul className="filter-list">
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="radio" name="rating" />
                                        <div style={{ display: 'flex', gap: '2px' }}>
                                            {[1, 2, 3, 4].map(i => <Star key={i} size={14} fill="#FBBF24" color="#FBBF24" />)}
                                            <Star size={14} color="#D1D5DB" />
                                        </div>
                                        & Up
                                    </label>
                                </li>
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="radio" name="rating" />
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
                            <span className="results-count">Showing <strong>1-9</strong> of <strong>124</strong> results</span>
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
                            {shopProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>

                        <div className="pagination">
                            <button className="page-btn" disabled><ChevronLeft size={18} /></button>
                            <button className="page-btn active">1</button>
                            <button className="page-btn">2</button>
                            <button className="page-btn">3</button>
                            <span style={{ display: 'flex', alignItems: 'end', padding: '0 0.5rem' }}>...</span>
                            <button className="page-btn">12</button>
                            <button className="page-btn"><ChevronRight size={18} /></button>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default Shop;
