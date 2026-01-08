import React from 'react';
import { ChevronRight, ChevronLeft, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import './Shop.css';

const womenProducts = [
    {
        id: 1,
        name: 'Elegant Floral Midi Dress',
        price: 64.00,
        original: 75.00,
        rating: 4.5,
        reviews: 82,
        image: '/cat-fashion.png',
        tag: '-15%'
    },
    {
        id: 2,
        name: 'Oversized Cat-Eye Sunglasses',
        price: 45.00,
        original: null,
        rating: 4.9,
        reviews: 156,
        image: '/cat-accessories.png',
        tag: null
    },
    {
        id: 3,
        name: 'Leather Crossbody Bag',
        price: 129.00,
        original: null,
        rating: 4.2,
        reviews: 41,
        image: '/cat-accessories.png',
        tag: 'New'
    },
    {
        id: 4,
        name: "Rose Gold Wireless Speaker",
        price: 79.99,
        original: 99.00,
        rating: 4.8,
        reviews: 210,
        image: '/cat-electronics.png',
        tag: null
    },
    {
        id: 5,
        name: 'Minimalist Pendant Necklace',
        price: 35.00,
        original: null,
        rating: 4.1,
        reviews: 24,
        image: '/cat-accessories.png',
        tag: null
    },
    {
        id: 6,
        name: "Gold Plated Wrist Watch",
        price: 119.00,
        original: null,
        rating: 4.7,
        reviews: 96,
        image: '/cat-accessories.png',
        tag: 'Hot'
    },
    {
        id: 7,
        name: 'Cotton Linen Blouse',
        price: 42.00,
        original: null,
        rating: 4.3,
        reviews: 34,
        image: '/cat-fashion.png',
        tag: null
    },
    {
        id: 8,
        name: 'Designer Silk Scarf',
        price: 85.00,
        original: null,
        rating: 4.8,
        reviews: 254,
        image: '/cat-fashion.png',
        tag: null
    },
    {
        id: 9,
        name: 'Slim Fit Denim Jeans',
        price: 55.00,
        original: 65.00,
        rating: 4.4,
        reviews: 67,
        image: '/cat-fashion.png',
        tag: null
    }
];

const WomensShop = () => {
    return (
        <div className="shop-page">
            <div className="container">
                <div className="breadcrumbs">
                    <Link to="/">Home</Link> <ChevronRight size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /> Women's
                </div>

                <h1 className="page-title">Women's Collection</h1>

                <div className="shop-layout">
                    {/* Sidebar */}
                    <aside className="shop-sidebar">
                        <div className="filter-section">
                            <h3>Categories</h3>
                            <ul className="filter-list">
                                <li className="filter-item active">
                                    <span>All Women's</span>
                                    <span className="filter-count">124</span>
                                </li>
                                <li className="filter-item">
                                    <span>Clothing</span>
                                    <span className="filter-count">68</span>
                                </li>
                                <li className="filter-item">
                                    <span>Shoes</span>
                                    <span className="filter-count">32</span>
                                </li>
                                <li className="filter-item">
                                    <span>Accessories</span>
                                    <span className="filter-count">18</span>
                                </li>
                                <li className="filter-item">
                                    <span>Jewelry</span>
                                    <span className="filter-count">6</span>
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
                                        <input type="checkbox" /> Zara
                                    </label>
                                </li>
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="checkbox" defaultChecked /> H&M
                                    </label>
                                </li>
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="checkbox" /> Gucci
                                    </label>
                                </li>
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="checkbox" /> Prada
                                    </label>
                                </li>
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="checkbox" /> Chanel
                                    </label>
                                </li>
                            </ul>
                        </div>

                        <div className="filter-section">
                            <h3>Ratings</h3>
                            <ul className="filter-list">
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="radio" name="rating-women" />
                                        <div style={{ display: 'flex', gap: '2px' }}>
                                            {[1, 2, 3, 4].map(i => <Star key={i} size={14} fill="#FBBF24" color="#FBBF24" />)}
                                            <Star size={14} color="#D1D5DB" />
                                        </div>
                                        & Up
                                    </label>
                                </li>
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="radio" name="rating-women" />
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
                            {womenProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>

                        <div className="pagination">
                            <button className="page-btn" disabled><ChevronLeft size={18} /></button>
                            <button className="page-btn active">1</button>
                            <button className="page-btn">2</button>
                            <button className="page-btn">3</button>
                            <span style={{ display: 'flex', alignItems: 'end', padding: '0 0.5rem' }}>...</span>
                            <button className="page-btn">10</button>
                            <button className="page-btn"><ChevronRight size={18} /></button>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default WomensShop;
