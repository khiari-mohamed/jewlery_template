import React from 'react';
import '../styles/MenJewelry.css';
import { LuEye, LuHeart, LuShoppingCart } from 'react-icons/lu';
import QuickView from './QuickView';
import { useQuickView } from './useQuickView';
import { useCart } from './CartContext';

const MenJewelry = () => {
  const { isQuickViewOpen, selectedProduct, openQuickView, closeQuickView } = useQuickView();
  const { addToCart } = useCart();
  const products = [
    {
      id: 1,
      name: "Classic Watch",
      price: 1500,
      image: "/men/V1.jpg",
      hoverImage: "/men/V2.jpg"
    },
    {
      id: 2,
      name: "Gold Bracelet",
      price: 800,
      image: "/men/v3.jpg",
      hoverImage: "/men/v4.jpg"
    },
    {
      id: 3,
      name: "Silver Ring",
      price: 950,
      image: "/men/V2.jpg",
      hoverImage: "/men/V1.jpg"
    },
    {
      id: 4,
      name: "Luxury Chain",
      price: 1200,
      image: "/men/v4.jpg",
      hoverImage: "/men/v3.jpg"
    },
    {
      id: 5,
      name: "Premium Watch",
      price: 2200,
      image: "/men/V1.jpg",
      hoverImage: "/men/V2.jpg"
    },
    {
      id: 6,
      name: "Designer Bracelet",
      price: 750,
      image: "/men/v3.jpg",
      hoverImage: "/men/v4.jpg"
    }
  ];

  return (
    <section className="men-jewelry-section">
      <div className="men-hero">
        <img src="/images/2024-TITAN-BG-Hero-3200x1120.jpeg" alt="Men's Jewelry" />
      </div>
      
      <div className="men-content">
        <div className="container">
          <div className="section-header">
            <h2>Men's Collection</h2>
            <p>Sophisticated jewelry designed for the modern gentleman</p>
          </div>
          
          <div className="men-products-layout">
            <div className="men-left-products">
              {products.slice(0, 3).map(product => (
                <div key={product.id} className="men-product-card">
                  <div className="men-product-image">
                    <img src={product.image} alt={product.name} className="main-image" />
                    <img src={product.hoverImage} alt={product.name} className="hover-image" />
                    <div className="men-product-overlay">
                      <div className="men-product-actions">
                        <button className="men-action-btn" onClick={() => openQuickView(product)}>
                          <LuEye size={18} />
                        </button>
                        <button className="men-action-btn">
                          <LuHeart size={18} />
                        </button>
                        <button className="men-action-btn" onClick={() => addToCart(product)}>
                          <LuShoppingCart size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="men-product-info">
                    <h3>{product.name}</h3>
                    <span className="men-product-price">${product.price.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="men-gif-container">
              <img src="/men/vg.gif" alt="Men's Collection" />
            </div>
            
            <div className="men-right-products">
              {products.slice(3, 6).map(product => (
                <div key={product.id} className="men-product-card">
                  <div className="men-product-image">
                    <img src={product.image} alt={product.name} className="main-image" />
                    <img src={product.hoverImage} alt={product.name} className="hover-image" />
                    <div className="men-product-overlay">
                      <div className="men-product-actions">
                        <button className="men-action-btn" onClick={() => openQuickView(product)}>
                          <LuEye size={18} />
                        </button>
                        <button className="men-action-btn">
                          <LuHeart size={18} />
                        </button>
                        <button className="men-action-btn" onClick={() => addToCart(product)}>
                          <LuShoppingCart size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="men-product-info">
                    <h3>{product.name}</h3>
                    <span className="men-product-price">${product.price.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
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

export default MenJewelry;