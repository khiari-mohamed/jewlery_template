import React from 'react';
import '../styles/Wishlist.css';
import { LuHeart, LuShoppingCart, LuEye, LuX } from 'react-icons/lu';

const Wishlist = ({ wishlistItems, removeFromWishlist, addToCart, openQuickView }) => {
  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-page">
        <div className="container">
          <div className="wishlist-header">
            <h1>My Wishlist</h1>
            <p>Save your favorite jewelry pieces</p>
          </div>
          <div className="empty-wishlist">
            <LuHeart size={80} className="empty-heart" />
            <h2>Your wishlist is empty</h2>
            <p>Start adding items you love to see them here</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="container">
        <div className="wishlist-header">
          <h1>My Wishlist</h1>
          <p>{wishlistItems.length} item{wishlistItems.length !== 1 ? 's' : ''} saved</p>
        </div>
        
        <div className="wishlist-grid">
          {wishlistItems.map(item => (
            <div key={item.id} className="wishlist-card">
              <button 
                className="remove-wishlist" 
                onClick={() => removeFromWishlist(item.id)}
              >
                <LuX size={18} />
              </button>
              
              <div className="wishlist-image">
                <img src={item.image} alt={item.name} />
                <div className="wishlist-overlay">
                  <div className="wishlist-actions">
                    <button 
                      className="wishlist-action-btn"
                      onClick={() => openQuickView(item)}
                    >
                      <LuEye size={18} />
                    </button>
                    <button 
                      className="wishlist-action-btn"
                      onClick={() => addToCart(item)}
                    >
                      <LuShoppingCart size={18} />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="wishlist-info">
                <h3>{item.name}</h3>
                <div className="wishlist-price">
                  <span className="current-price">${item.price?.toLocaleString()}</span>
                  {item.originalPrice && (
                    <span className="original-price">${item.originalPrice.toLocaleString()}</span>
                  )}
                </div>
                <button 
                  className="add-to-cart-btn"
                  onClick={() => addToCart(item)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;