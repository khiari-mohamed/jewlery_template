import React from 'react';
import '../styles/QuickView.css';
import { LuX, LuHeart, LuShoppingCart, LuMinus, LuPlus } from 'react-icons/lu';

const QuickView = ({ product, isOpen, onClose }) => {
  if (!isOpen || !product) return null;

  return (
    <div className="quickview-overlay" onClick={onClose}>
      <div className="quickview-modal" onClick={(e) => e.stopPropagation()}>
        <button className="quickview-close" onClick={onClose}>
          <LuX size={24} />
        </button>
        
        <div className="quickview-content">
          <div className="quickview-image">
            <img src={product.image} alt={product.name} />
          </div>
          
          <div className="quickview-details">
            <h2>{product.name}</h2>
            <div className="quickview-price">
              <span className="current-price">${product.price?.toLocaleString()}</span>
              {product.originalPrice && (
                <span className="original-price">${product.originalPrice.toLocaleString()}</span>
              )}
            </div>
            
            <p className="quickview-description">
              Premium quality jewelry crafted with attention to detail and finest materials.
            </p>
            
            <div className="quickview-quantity">
              <label>Quantity:</label>
              <div className="quantity-controls">
                <button className="qty-btn">
                  <LuMinus size={16} />
                </button>
                <span className="qty-number">1</span>
                <button className="qty-btn">
                  <LuPlus size={16} />
                </button>
              </div>
            </div>
            
            <div className="quickview-actions">
              <button className="add-to-cart-btn">
                <LuShoppingCart size={20} />
                Add to Cart
              </button>
              <button className="wishlist-btn">
                <LuHeart size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickView;