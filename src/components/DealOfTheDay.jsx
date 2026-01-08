import React from 'react';
import './DealOfTheDay.css';

const DealOfTheDay = () => {
    return (
        <section className="deal-section">
            <div className="container">
                <div className="deal-container">
                    <div className="deal-content">
                        <span className="deal-label">Deal of the Day</span>
                        <h2 className="deal-title">Premium Noise Cancelling Headphones</h2>
                        <p className="deal-desc">
                            Experience crystal clear sound with our top-rated headphones.
                            Limited time offer includes free carrying case.
                        </p>

                        <div className="timer-row">
                            <div className="timer-box">
                                <span className="time-val">08</span>
                                <span className="time-label">Hours</span>
                            </div>
                            <div className="timer-box">
                                <span className="time-val">45</span>
                                <span className="time-label">Mins</span>
                            </div>
                            <div className="timer-box">
                                <span className="time-val">12</span>
                                <span className="time-label">Secs</span>
                            </div>
                        </div>

                        <div className="price-row">
                            <div>
                                <span className="price">$199</span>
                                <span className="price-original">$299</span>
                            </div>
                            <button className="btn btn-primary">Buy Now</button>
                        </div>
                    </div>

                    <div className="deal-image-wrapper">
                        <img
                            src="/prod-headphones.png"
                            alt="Headphones"
                            className="deal-image"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DealOfTheDay;
