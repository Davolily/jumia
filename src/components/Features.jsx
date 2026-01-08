import React from 'react';
import { Truck, ShieldCheck, Headset } from 'lucide-react';
import './Features.css';

const Features = () => {
    return (
        <section className="features-section">
            <div className="container">
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon-wrapper blue">
                            <Truck size={24} />
                        </div>
                        <div className="feature-info">
                            <h3>Free Shipping</h3>
                            <p>On all orders over $50</p>
                        </div>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon-wrapper green">
                            <ShieldCheck size={24} />
                        </div>
                        <div className="feature-info">
                            <h3>Secure Payment</h3>
                            <p>100% secure checkout</p>
                        </div>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon-wrapper purple">
                            <Headset size={24} />
                        </div>
                        <div className="feature-info">
                            <h3>24/7 Support</h3>
                            <p>Dedicated support team</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;
