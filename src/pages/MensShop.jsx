import React from 'react';
import { ChevronRight, ChevronLeft, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import './Shop.css';

const menProducts = [
    {
        id: 1,
        name: "Men's Chronograph Watch",
        price: 149.00,
        original: 180.00,
        rating: 4.5,
        reviews: 42,
        image: '/cat-accessories.png',
        tag: '-20%'
    },
    {
        id: 2,
        name: 'Classic Aviator Sunglasses',
        price: 110.00,
        original: null,
        rating: 4.8,
        reviews: 128,
        image: '/cat-accessories.png',
        tag: null
    },
    {
        id: 3,
        name: 'Leather Laptop Backpack',
        price: 149.00,
        original: null,
        rating: 4.2,
        reviews: 56,
        image: '/cat-fashion.png',
        tag: 'New'
    },
    {
        id: 4,
        name: "Oxford Button-Down Shirt",
        price: 55.00,
        original: null,
        rating: 4.4,
        reviews: 85,
        image: '/cat-fashion.png',
        tag: null
    },
    {
        id: 5,
        name: 'Heritage Leather Messenger',
        price: 110.00,
        original: 130.00,
        rating: 5.0,
        reviews: 102,
        image: '/cat-accessories.png',
        tag: 'Hot'
    },
    {
        id: 6,
        name: "Men's Casual Linen Pants",
        price: 49.99,
        original: null,
        rating: 4.3,
        reviews: 67,
        image: '/cat-fashion.png',
        tag: null
    },
    {
        id: 7,
        name: 'Sport Edition Watch',
        price: 129.00,
        original: 150.00,
        rating: 4.0,
        reviews: 34,
        image: '/cat-accessories.png',
        tag: null
    },
    {
        id: 8,
        name: 'Wayfarer Sunglasses',
        price: 145.00,
        original: null,
        rating: 4.8,
        reviews: 254,
        image: '/cat-accessories.png',
        tag: null
    },
    {
        id: 9,
        name: 'Noise-Cancelling Headphones',
        price: 199.00,
        original: 249.00,
        rating: 4.7,
        reviews: 67,
        image: '/prod-headphones.png',
        tag: null
    }
];

const MensShop = () => {
    return (
        <div className="shop-page">
            <div className="container">
                <div className="breadcrumbs">
                    <Link to="/">Home</Link> <ChevronRight size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /> Men's
                </div>

                <h1 className="page-title">Men's Collection</h1>

                <div className="shop-layout">
                    {/* Sidebar */}
                    <aside className="shop-sidebar">
                        <div className="filter-section">
                            <h3>Categories</h3>
                            <ul className="filter-list">
                                <li className="filter-item active">
                                    <span>All Men's</span>
                                    <span className="filter-count">86</span>
                                </li>
                                <li className="filter-item">
                                    <span>Clothing</span>
                                    <span className="filter-count">42</span>
                                </li>
                                <li className="filter-item">
                                    <span>Shoes</span>
                                    <span className="filter-count">24</span>
                                </li>
                                <li className="filter-item">
                                    <span>Accessories</span>
                                    <span className="filter-count">14</span>
                                </li>
                                <li className="filter-item">
                                    <span>Grooming</span>
                                    <span className="filter-count">6</span>
                                </li>
                            </ul>
                        </div>

                        <div className="filter-section">
                            <h3>Size</h3>
                            <div className="size-grid">
                                {['XS', 'S', 'M', 'L', 'XL', '2XL'].map(size => (
                                    <button key={size} className={`size-btn ${size === 'M' ? 'active' : ''}`}>
                                        {size}
                                    </button>
                                ))}
                            </div>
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
                                        <input type="checkbox" /> Nike
                                    </label>
                                </li>
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="checkbox" defaultChecked /> Adidas
                                    </label>
                                </li>
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="checkbox" /> Levi's
                                    </label>
                                </li>
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="checkbox" /> Tommy Hilfiger
                                    </label>
                                </li>
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="checkbox" /> Calvin Klein
                                    </label>
                                </li>
                            </ul>
                        </div>

                        <div className="filter-section">
                            <h3>Ratings</h3>
                            <ul className="filter-list">
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="radio" name="rating-men" />
                                        <div style={{ display: 'flex', gap: '2px' }}>
                                            {[1, 2, 3, 4].map(i => <Star key={i} size={14} fill="#FBBF24" color="#FBBF24" />)}
                                            <Star size={14} color="#D1D5DB" />
                                        </div>
                                        & Up
                                    </label>
                                </li>
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="radio" name="rating-men" />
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
                            <span className="results-count">Showing <strong>1-9</strong> of <strong>86</strong> results</span>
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
                            {menProducts.map(product => (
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

export default MensShop;
