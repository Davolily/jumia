import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero-section">
            <div className="container">
                <div className="hero-card">
                    <div className="hero-content">
                        <span className="tag">New Arrivals</span>
                        <h1 className="hero-title">
                            Summer Sale <br />
                            is <span className="highlight">Live</span>
                        </h1>
                        <p className="hero-description">
                            Get up to 50% off on top brands. Upgrade your wardrobe and gadgets with our exclusive summer collection before they're gone.
                        </p>
                        <div className="hero-actions">
                            <button className="btn btn-primary">Shop Now</button>
                            <button className="btn btn-outline">View Deals</button>
                        </div>
                    </div>
                    <div className="hero-image-container">
                        <img
                            src="/hero-image.png"
                            alt="Summer Sale Shopping"
                            className="hero-image"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
