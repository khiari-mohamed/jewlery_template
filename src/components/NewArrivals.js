import React from 'react';
import '../styles/NewArrivals.css';
import QuickView from './QuickView';
import { useQuickView } from './useQuickView';
import { HiOutlineShoppingBag, HiOutlineEye, HiOutlineHeart } from 'react-icons/hi';
import { useCart } from './CartContext';

const NewArrivals = () => {
  const { isQuickViewOpen, selectedProduct, openQuickView, closeQuickView } = useQuickView();
  const { addToCart } = useCart();
  const featuredProducts = [
    {
      id: 1,
      image: '/images/sec1.webp',
      title: 'Vivaldi me',
      subtitle: "Diamond's Haven",
      description: 'Rhoncus dolor purus non enim. Aliquam vestibulum morbi blandit cursus.'
    },
    {
      id: 2,
      image: '/images/sec2.webp',
      title: 'Elegance Ring',
      subtitle: 'Golden Beauty',
      description: 'Rhoncus dolor purus non enim. Aliquam vestibulum morbi blandit cursus.'
    },
    {
      id: 3,
      image: '/images/sec3.webp',
      title: 'Royal Chain',
      subtitle: 'Premium Collection',
      description: 'Rhoncus dolor purus non enim. Aliquam vestibulum morbi blandit cursus.'
    }
  ];

  const gridProducts = [
    { id: 7, name: 'Diamond Ring', price: 2999, image: '/images/home1.webp' },
    { id: 8, name: 'Gold Necklace', price: 1899, image: '/images/home2.webp' },
    { id: 9, name: 'Pearl Earrings', price: 899, image: '/images/home-3.webp' },
    { id: 10, name: 'Ruby Bracelet', price: 1299, image: '/images/home-4.webp' }
  ];

  return (
    <section className="new-arrivals">
      {/* Featured Products Row */}
      <div className="featured-section">
        <div className="featured-grid">
          {featuredProducts.map(product => (
            <div key={product.id} className="featured-item">
              <div className="featured-image">
                <img src={product.image} alt={product.title} />
                <div className="featured-overlay">
                  <div className="featured-content">
                    <h3>{product.title}</h3>
                    <h4>{product.subtitle}</h4>
                    <p>{product.description}</p>
                    <button className="shop-btn">SHOP NOW</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Title Section */}
      <div className="title-section">
        <h2>New Arrivals</h2>
      </div>

      {/* Product Grid */}
      <div className="product-grid-section">
        <div className="product-grid">
          {gridProducts.map(product => (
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
                    <button className="action-btn" title="Add to Wishlist">
                      <HiOutlineHeart size={22} />
                    </button>
                  </div>
                </div>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="price">${product.price.toLocaleString()}</p>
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

export default NewArrivals;