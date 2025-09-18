import React from 'react';
import '../styles/ProductGallery.css';
import { HiOutlineShoppingBag, HiOutlineEye, HiOutlineHeart } from 'react-icons/hi';
import QuickView from './QuickView';
import { useQuickView } from './useQuickView';
import { useCart } from './CartContext';
import { useWishlist } from './WishlistContext';

const ProductGallery = () => {
  const { isQuickViewOpen, selectedProduct, openQuickView, closeQuickView } = useQuickView();
  const { addToCart } = useCart();
  const { addToWishlist } = useWishlist();
  const products = [
    { id: 1, name: 'Diamond Ring', price: 2999, image: '/images/home1.webp', category: 'Rings' },
    { id: 2, name: 'Gold Necklace', price: 1899, image: '/images/home2.webp', category: 'Necklaces' },
    { id: 3, name: 'Pearl Earrings', price: 899, image: '/images/home-3.webp', category: 'Earrings' },
    { id: 4, name: 'Ruby Bracelet', price: 1299, image: '/images/home-4.webp', category: 'Bracelets' }
  ];

  return (
    <section className="product-gallery" id="collections">
      <div className="container">
        <div className="section-header">
          <h2>Our <span className="gold-text">Collections</span></h2>
          <p>Handpicked pieces that define luxury and elegance</p>
        </div>
        
        <div className="product-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <div className="product-overlay">
                  <div className="product-actions">
                    <button className="action-btn" title="Add to Cart" onClick={() => addToCart(product)}>
                      <HiOutlineShoppingBag size={22} />
                    </button>
                    <button className="action-btn" title="Quick View" onClick={() => openQuickView(product)}>
                      <HiOutlineEye size={22} />
                    </button>
                    <button className="action-btn" title="Add to Wishlist" onClick={() => addToWishlist(product)}>
                      <HiOutlineHeart size={22} />
                    </button>
                  </div>
                </div>
              </div>
              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3>{product.name}</h3>
                <p className="product-price gold-text">${product.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <QuickView 
        product={selectedProduct} 
        isOpen={isQuickViewOpen} 
        onClose={closeQuickView} 
      />
    </section>
  );
};

export default ProductGallery;