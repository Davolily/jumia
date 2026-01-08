import React from 'react';
import { ChevronRight, ChevronLeft, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import './Shop.css';

const homeProducts = [
    {
        id: 1,
        name: 'Nordic Lounge Chair',
        price: 299.00,
        original: 350.00,
        rating: 4.6,
        reviews: 34,
        image: '/cat-home.png',
        tag: '-15%'
    },
    {
        id: 2,
        name: 'Modern Desk Lamp',
        price: 45.00,
        original: null,
        rating: 4.8,
        reviews: 156,
        image: '/cat-home.png',
        tag: 'Best Seller'
    },
    {
        id: 3,
        name: 'Ceramic Vase Set',
        price: 39.99,
        original: null,
        rating: 4.5,
        reviews: 42,
        image: '/cat-home.png',
        tag: null
    },
    {
        id: 4,
        name: "Luxury Cotton Bedding",
        price: 129.00,
        original: 159.00,
        rating: 4.9,
        reviews: 210,
        image: '/cat-home.png',
        tag: 'Sale'
    },
    {
        id: 5,
        name: 'Abstract Wall Art',
        price: 89.00,
        original: null,
        rating: 4.7,
        reviews: 67,
        image: '/cat-home.png',
        tag: null
    },
    {
        id: 6,
        name: "Minimalist Coffee Table",
        price: 199.00,
        original: null,
        rating: 4.4,
        reviews: 28,
        image: '/cat-home.png',
        tag: 'New'
    },
    {
        id: 7,
        name: 'Handwoven Area Rug',
        price: 159.00,
        original: null,
        rating: 4.8,
        reviews: 56,
        image: '/cat-home.png',
        tag: null
    },
    {
        id: 8,
        name: 'Indoor Plant Stand',
        price: 35.00,
        original: null,
        rating: 4.3,
        reviews: 89,
        image: '/cat-home.png',
        tag: null
    },
    {
        id: 9,
        name: 'Aroma Diffuser',
        price: 49.99,
        original: null,
        rating: 4.6,
        reviews: 142,
        image: '/cat-home.png',
        tag: null
    }
];

const HomeLivingShop = () => {
    return (
        <div className="shop-page">
            <div className="container">
                <div className="breadcrumbs">
                    <Link to="/">Home</Link> <ChevronRight size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /> Home & Living
                </div>

                <h1 className="page-title">Home & Living</h1>

                <div className="shop-layout">
                    {/* Sidebar */}
                    <aside className="shop-sidebar">
                        <div className="filter-section">
                            <h3>Categories</h3>
                            <ul className="filter-list">
                                <li className="filter-item active">
                                    <span>All Home</span>
                                    <span className="filter-count">156</span>
                                </li>
                                <li className="filter-item">
                                    <span>Furniture</span>
                                    <span className="filter-count">64</span>
                                </li>
                                <li className="filter-item">
                                    <span>Decor</span>
                                    <span className="filter-count">42</span>
                                </li>
                                <li className="filter-item">
                                    <span>Bedding</span>
                                    <span className="filter-count">28</span>
                                </li>
                                <li className="filter-item">
                                    <span>Lighting</span>
                                    <span className="filter-count">22</span>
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
                                        <input type="checkbox" /> IKEA
                                    </label>
                                </li>
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="checkbox" defaultChecked /> West Elm
                                    </label>
                                </li>
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="checkbox" /> Pottery Barn
                                    </label>
                                </li>
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="checkbox" /> CB2
                                    </label>
                                </li>
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="checkbox" /> Crate & Barrel
                                    </label>
                                </li>
                            </ul>
                        </div>

                        <div className="filter-section">
                            <h3>Ratings</h3>
                            <ul className="filter-list">
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="radio" name="rating-home" />
                                        <div style={{ display: 'flex', gap: '2px' }}>
                                            {[1, 2, 3, 4].map(i => <Star key={i} size={14} fill="#FBBF24" color="#FBBF24" />)}
                                            <Star size={14} color="#D1D5DB" />
                                        </div>
                                        & Up
                                    </label>
                                </li>
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="radio" name="rating-home" />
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
                            <span className="results-count">Showing <strong>1-9</strong> of <strong>156</strong> results</span>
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
                            {homeProducts.map(product => (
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

export default HomeLivingShop;
