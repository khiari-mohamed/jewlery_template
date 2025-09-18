import React from 'react';
import '../styles/JewelrySection.css';
import { LuEye, LuHeart, LuShoppingCart } from 'react-icons/lu';
import QuickView from './QuickView';
import { useQuickView } from './useQuickView';
import { useCart } from './CartContext';

const JewelrySection = () => {
  const { isQuickViewOpen, selectedProduct, openQuickView, closeQuickView } = useQuickView();
  const { addToCart } = useCart();
  const products = [
    {
      id: 1,
      name: "Lush Ring",
      price: 1200,
      originalPrice: 1500,
      discount: "OFF 20%",
      image: "/images/4.webp"
    },
    {
      id: 2,
      name: "Classic Ring",
      price: 1200,
      image: "/images/5.webp"
    },
    {
      id: 3,
      name: "Diamond Ring",
      price: 1200,
      image: "/images/r1.webp"
    },
    {
      id: 4,
      name: "Gold Ring",
      price: 950,
      image: "/images/r2.webp"
    },
    {
      id: 5,
      name: "Silver Ring",
      price: 750,
      image: "/images/r3.webp"
    },
    {
      id: 6,
      name: "Ruby Ring",
      price: 1400,
      image: "/images/r4.webp"
    },
    {
      id: 7,
      name: "Pearl Necklace",
      price: 2200,
      image: "/images/n1.webp"
    },
    {
      id: 8,
      name: "Gold Necklace",
      price: 1800,
      image: "/images/n2.webp"
    },
    {
      id: 9,
      name: "Diamond Necklace",
      price: 3500,
      image: "/images/n3.webp"
    },
    {
      id: 10,
      name: "Silver Necklace",
      price: 1200,
      image: "/images/n4.webp"
    }
  ];

  return (
    <section className="jewelry-section">
      <div className="container">
        <div className="jewelry-content">
          <div className="promo-block">
            <div className="promo-image">
              <img src="/images/xc.webp" alt="Pandora Ring" />
              <div className="promo-overlay">
                <p className="promo-subtitle">Pandora Rings</p>
                <h2 className="promo-title">Handpicked products</h2>
                <p className="promo-description">
                  Fine silver and gold bands with intricate details and gemstone accents
                </p>
                <button className="promo-btn">HAVE A LOOK</button>
              </div>
            </div>
          </div>
          
          <div className="products-container">
            <div className="top-products">
              {products.slice(0, 2).map(product => (
                <div key={product.id} className="product-card-jewelry">
                  {product.discount && (
                    <span className="discount-badge">{product.discount}</span>
                  )}
                  <div className="product-image-jewelry">
                    <img src={product.image} alt={product.name} />
                    <div className="product-overlay-jewelry">
                      <div className="product-actions-jewelry">
                        <button className="action-btn-jewelry" onClick={() => openQuickView(product)}>
                          <LuEye size={18} />
                        </button>
                        <button className="action-btn-jewelry">
                          <LuHeart size={18} />
                        </button>
                        <button className="action-btn-jewelry" onClick={() => addToCart(product)}>
                          <LuShoppingCart size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="product-info-jewelry">
                    <h3>{product.name}</h3>
                    <div className="price-container">
                      <span className="current-price">${product.price.toLocaleString()}</span>
                      {product.originalPrice && (
                        <span className="original-price">${product.originalPrice.toLocaleString()}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="bottom-products">
              {products.slice(2).map(product => (
                <div key={product.id} className="product-card-small">
                  <div className="product-image-small">
                    <img src={product.image} alt={product.name} />
                    <div className="product-overlay-small">
                      <div className="product-actions-small">
                        <button className="action-btn-small" onClick={() => openQuickView(product)}>
                          <LuEye size={14} />
                        </button>
                        <button className="action-btn-small">
                          <LuHeart size={14} />
                        </button>
                        <button className="action-btn-small" onClick={() => addToCart(product)}>
                          <LuShoppingCart size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="product-info-small">
                    <h4>{product.name}</h4>
                    <span className="price-small">${product.price.toLocaleString()}</span>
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

export default JewelrySection;