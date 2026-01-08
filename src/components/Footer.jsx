import React from 'react';
import { Store, Twitter, Facebook, Instagram } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">

                <div className="newsletter-section">
                    <div className="newsletter-card">
                        <div className="newsletter-content">
                            <h3>Subscribe to our newsletter</h3>
                            <p>Get 10% off your first order and stay updated with latest trends.</p>
                        </div>
                        <form className="newsletter-form">
                            <input type="email" placeholder="Enter your email address" className="newsletter-input" />
                            <button className="subscribe-btn">Subscribe</button>
                        </form>
                    </div>
                </div>

                <div className="footer-main">
                    <div className="footer-grid">
                        <div className="footer-brand">
                            <div className="logo">
                                <div className="logo-icon">
                                    <Store size={20} />
                                </div>
                                General Store
                            </div>
                            <p>
                                Your one-stop destination for quality products at unbeatable prices.
                                We bring the best of fashion, electronics, and home decor to your doorstep.
                            </p>
                            <div className="social-links">
                                <a href="#" className="social-icon"><Twitter size={18} /></a>
                                <a href="#" className="social-icon"><Facebook size={18} /></a>
                                <a href="#" className="social-icon"><Instagram size={18} /></a>
                            </div>
                        </div>

                        <div className="footer-col">
                            <h4>Shop</h4>
                            <ul className="footer-links">
                                <li><a href="#">Electronics</a></li>
                                <li><a href="#">Men's Fashion</a></li>
                                <li><a href="#">Women's Fashion</a></li>
                                <li><a href="#">Home & Living</a></li>
                                <li><a href="#">New Arrivals</a></li>
                            </ul>
                        </div>

                        <div className="footer-col">
                            <h4>Customer Care</h4>
                            <ul className="footer-links">
                                <li><a href="#">Contact Us</a></li>
                                <li><a href="#">Shipping Policy</a></li>
                                <li><a href="#">Returns & Exchanges</a></li>
                                <li><a href="#">FAQs</a></li>
                                <li><a href="#">Privacy Policy</a></li>
                            </ul>
                        </div>

                        <div className="footer-col">
                            <h4>Company</h4>
                            <ul className="footer-links">
                                <li><a href="#">About Us</a></li>
                                <li><a href="#">Careers</a></li>
                                <li><a href="#">Blog</a></li>
                                <li><a href="#">Press</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="footer-bottom">
                        <p>© 2023 General Store Inc. All rights reserved.</p>
                        <div className="payment-methods">
                            <span className="payment-badge">VISA</span>
                            <span className="payment-badge">Mastercard</span>
                            <span className="payment-badge">Paypal</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
