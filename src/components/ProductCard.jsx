import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    return (
        <div className="product-card">
            <div className="product-image-box">
                <img src={product.image} alt={product.name} className="product-img" />
                {product.tag && (
                    <span className={`product-tag ${product.tag.toLowerCase()}`}>
                        {product.tag}
                    </span>
                )}
            </div>
            <div className="product-details">
                <div className="rating">
                    {[...Array(5)].map((_, i) => (
                        <Star
                            key={i}
                            size={14}
                            fill={i < Math.floor(product.rating) ? "#FBBF24" : "none"}
                            color={i < Math.floor(product.rating) ? "#FBBF24" : "#D1D5DB"}
                        />
                    ))}
                    <span className="review-count">({product.reviews})</span>
                </div>
                <h3 className="product-title">{product.name}</h3>
                <div className="product-footer">
                    <div className="price-box">
                        <span className="current-price">${product.price}</span>
                        {product.original && <span className="original-price">${product.original}</span>}
                    </div>
                </div>
                <button className="add-cart-btn">
                    <ShoppingCart size={16} /> Add to Cart
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
