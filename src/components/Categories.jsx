import React from 'react';
import { ArrowRight } from 'lucide-react';
import './Categories.css';

const Categories = () => {
    const categories = [
        { name: 'Electronics', image: '/cat-electronics.png' },
        { name: 'Fashion', image: '/cat-fashion.png' },
        { name: 'Home & Living', image: '/cat-home.png' },
        { name: 'Accessories', image: '/cat-accessories.png' },
    ];

    return (
        <section className="categories-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Shop by Category</h2>
                    <a href="#" className="view-all">
                        View all <ArrowRight size={16} />
                    </a>
                </div>

                <div className="categories-grid">
                    {categories.map((cat, index) => (
                        <div key={index} className="category-card">
                            <img src={cat.image} alt={cat.name} className="category-image" />
                            <div className="category-overlay">
                                <h3 className="category-name">{cat.name}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Categories;
