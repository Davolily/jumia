import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import ProductCard from './ProductCard';
import './TrendingProducts.css';

const products = [
    {
        id: 1,
        name: 'Minimalist Analog Watch',
        price: 129.00,
        original: 169.00,
        rating: 4.5,
        reviews: 42,
        image: '/cat-accessories.png', // Reusing asset
        tag: '-23%'
    },
    {
        id: 2,
        name: 'Vintage Sunglasses',
        price: 89.00,
        original: null,
        rating: 4.8,
        reviews: 123,
        image: '/cat-accessories.png', // Reusing asset
        tag: null
    },
    {
        id: 3,
        name: 'Urban Leather Backpack',
        price: 149.00,
        original: null,
        rating: 5.0,
        reviews: 58,
        image: '/cat-fashion.png', // Reusing asset
        tag: 'New'
    },
    {
        id: 4,
        name: 'Home Smart Speaker',
        price: 79.99,
        original: null,
        rating: 4.7,
        reviews: 210,
        image: '/cat-electronics.png', // Reusing asset
        tag: null
    }
];

const TrendingProducts = () => {
    return (
        <section className="trending-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Trending Now</h2>
                    <div className="nav-arrows">
                        {/* Arrows could go here */}
                    </div>
                </div>

                <div className="products-grid">
                    {products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrendingProducts;
