import React from 'react';
import { ChevronRight, ChevronLeft, Star, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import './Shop.css';

const salesProducts = [
    {
        id: 1,
        name: 'Minimalist Analog Watch',
        price: 129.00,
        original: 160.00,
        rating: 4.5,
        reviews: 42,
        image: '/cat-accessories.png',
        tag: '-20% OFF'
    },
    {
        id: 2,
        name: 'Vintage Sunglasses',
        price: 62.30,
        original: 89.00,
        rating: 4.8,
        reviews: 128,
        image: '/cat-fashion.png',
        tag: '-30% OFF'
    },
    {
        id: 3,
        name: "Urban Leather Backpack",
        price: 126.65,
        original: 149.00,
        rating: 4.2,
        reviews: 56,
        image: '/cat-accessories.png',
        tag: '-15% OFF'
    },
    {
        id: 4,
        name: 'Home Smart Speaker',
        price: 59.99,
        original: 79.99,
        rating: 4.6,
        reviews: 210,
        image: '/cat-electronics.png',
        tag: '-25% OFF'
    },
    {
        id: 5,
        name: 'Modern Desk Lamp',
        price: 27.00,
        original: 45.00,
        rating: 4.3,
        reviews: 15,
        image: '/cat-home.png',
        tag: '-40% OFF'
    },
    {
        id: 6,
        name: 'Designer Handbag',
        price: 224.10,
        original: 249.00,
        rating: 4.9,
        reviews: 89,
        image: '/cat-fashion.png',
        tag: '-10% OFF'
    },
    {
        id: 7,
        name: 'Nordic Lounge Chair',
        price: 299.00,
        original: 350.00,
        rating: 4.6,
        reviews: 34,
        image: '/cat-home.png',
        tag: '-14% OFF'
    },
    {
        id: 8,
        name: 'Wireless Pro Headphones',
        price: 199.00,
        original: 249.00,
        rating: 4.8,
        reviews: 254,
        image: '/prod-headphones.png',
        tag: '-20% OFF'
    },
    {
        id: 9,
        name: 'Summer Floral Dress',
        price: 41.99,
        original: 59.99,
        rating: 4.4,
        reviews: 67,
        image: '/cat-fashion.png',
        tag: '-30% OFF'
    }
];

const SalesShop = () => {
    return (
        <div className="shop-page sales-shop">
            <div className="container">
                <div className="breadcrumbs">
                    <Link to="/">Home</Link> <ChevronRight size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /> Sale
                </div>

                <div className="page-header">
                    <h1 className="page-title">
                        <Tag className="sales-icon" color="#EF4444" fill="#EF4444" size={32} />
                        Flash Sale
                    </h1>
                    <span className="sales-subtitle">Discover amazing deals with up to 50% off on selected items.</span>
                </div>

                <div className="shop-layout">
                    {/* Sidebar */}
                    <aside className="shop-sidebar">
                        <div className="filter-section">
                            <h3>Discount</h3>
                            <ul className="filter-list">
                                <li className="filter-item active" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                                    <span>All Sales</span>
                                    <span className="filter-pill-red">86</span>
                                </li>
                                <li className="filter-item">
                                    <span>50% Off or more</span>
                                    <span className="filter-count">12</span>
                                </li>
                                <li className="filter-item">
                                    <span>30% - 50% Off</span>
                                    <span className="filter-count">34</span>
                                </li>
                                <li className="filter-item">
                                    <span>10% - 30% Off</span>
                                    <span className="filter-count">40</span>
                                </li>
                            </ul>
                        </div>

                        <div className="filter-section">
                            <h3>Categories</h3>
                            <ul className="filter-list">
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="checkbox" /> Electronics
                                    </label>
                                </li>
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="checkbox" /> Fashion
                                    </label>
                                </li>
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="checkbox" /> Home & Living
                                    </label>
                                </li>
                                <li className="filter-item">
                                    <label className="checkbox-label">
                                        <input type="checkbox" /> Accessories
                                    </label>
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

                    </aside>

                    {/* Main Grid */}
                    <main>
                        <div className="shop-controls">
                            <span className="results-count">Showing <strong>1-9</strong> of <strong>86</strong> sales</span>
                            <div className="sort-box">
                                Sort by:
                                <select className="sort-select">
                                    <option>Biggest Discount</option>
                                    <option>Price: Low to High</option>
                                    <option>Price: High to Low</option>
                                    <option>Most Popular</option>
                                </select>
                            </div>
                        </div>

                        <div className="shop-grid">
                            {salesProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>

                        <div className="pagination">
                            <button className="page-btn" disabled><ChevronLeft size={18} /></button>
                            <button className="page-btn active">1</button>
                            <button className="page-btn">2</button>
                            <button className="page-btn">3</button>
                            <span style={{ display: 'flex', alignItems: 'end', padding: '0 0.5rem' }}>...</span>
                            <button className="page-btn">8</button>
                            <button className="page-btn"><ChevronRight size={18} /></button>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default SalesShop;
