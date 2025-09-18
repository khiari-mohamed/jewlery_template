import React, { useState, useMemo } from 'react';
import '../styles/Boutique.css';
import { LuEye, LuHeart, LuShoppingCart, LuFilter, LuX } from 'react-icons/lu';
import QuickView from './QuickView';
import { useQuickView } from './useQuickView';
import { useCart } from './CartContext';
import { useWishlist } from './WishlistContext';

const Boutique = () => {
  const { isQuickViewOpen, selectedProduct, openQuickView, closeQuickView } = useQuickView();
  const { addToCart } = useCart();
  const { addToWishlist } = useWishlist();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [filters, setFilters] = useState({
    category: '',
    priceRange: '',
    sortBy: 'name'
  });

  const allProducts = [
    { id: 1, name: "Lush Ring", price: 1200, originalPrice: 1500, discount: "OFF 20%", image: "/images/4.webp", category: "rings" },
    { id: 2, name: "Classic Ring", price: 1200, image: "/images/5.webp", category: "rings" },
    { id: 3, name: "Diamond Ring", price: 1200, image: "/images/r1.webp", category: "rings" },
    { id: 4, name: "Gold Ring", price: 950, image: "/images/r2.webp", category: "rings" },
    { id: 5, name: "Silver Ring", price: 750, image: "/images/r3.webp", category: "rings" },
    { id: 6, name: "Ruby Ring", price: 1400, image: "/images/r4.webp", category: "rings" },
    { id: 7, name: "Pearl Necklace", price: 2200, image: "/images/n1.webp", category: "necklaces" },
    { id: 8, name: "Gold Necklace", price: 1800, image: "/images/n2.webp", category: "necklaces" },
    { id: 9, name: "Diamond Necklace", price: 3500, image: "/images/n3.webp", category: "necklaces" },
    { id: 10, name: "Silver Necklace", price: 1200, image: "/images/n4.webp", category: "necklaces" },
    { id: 11, name: "Gold Earrings", price: 800, image: "/images/4.webp", category: "earrings" },
    { id: 12, name: "Diamond Earrings", price: 1500, image: "/images/5.webp", category: "earrings" },
    { id: 13, name: "Pearl Earrings", price: 600, image: "/images/r1.webp", category: "earrings" },
    { id: 14, name: "Silver Bracelet", price: 450, image: "/images/r2.webp", category: "bracelets" },
    { id: 15, name: "Gold Bracelet", price: 1100, image: "/images/r3.webp", category: "bracelets" },
    { id: 16, name: "Diamond Bracelet", price: 2800, image: "/images/r4.webp", category: "bracelets" }
  ];

  const filteredProducts = useMemo(() => {
    let filtered = [...allProducts];

    if (filters.category) {
      filtered = filtered.filter(product => product.category === filters.category);
    }

    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split('-').map(Number);
      filtered = filtered.filter(product => product.price >= min && product.price <= max);
    }

    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'price-low': return a.price - b.price;
        case 'price-high': return b.price - a.price;
        case 'name': return a.name.localeCompare(b.name);
        default: return 0;
      }
    });

    return filtered;
  }, [filters]);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({ ...prev, [filterType]: value }));
  };

  const clearFilters = () => {
    setFilters({ category: '', priceRange: '', sortBy: 'name' });
  };

  return (
    <div className="boutique-page">
      <div className="boutique-header">
        <div className="container">
          <h1>Our Boutique</h1>
          <p>Discover our complete collection of fine jewelry</p>
        </div>
      </div>

      <div className="boutique-content">
        <div className="container">
          <div className="boutique-layout">
            <button 
              className="filter-toggle"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
              <LuFilter /> Filters
            </button>

            <div className={`filter-sidebar ${isSidebarOpen ? 'open' : ''}`}>
              <div className="sidebar-header">
                <h3>Filters</h3>
                <button 
                  className="close-sidebar"
                  onClick={() => setIsSidebarOpen(false)}
                >
                  <LuX />
                </button>
              </div>

              <div className="filter-section">
                <h4>Category</h4>
                <div className="filter-options">
                  {['rings', 'necklaces', 'earrings', 'bracelets'].map(category => (
                    <label key={category} className="filter-option">
                      <input
                        type="radio"
                        name="category"
                        value={category}
                        checked={filters.category === category}
                        onChange={(e) => handleFilterChange('category', e.target.value)}
                      />
                      <span>{category.charAt(0).toUpperCase() + category.slice(1)}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="filter-section">
                <h4>Price Range</h4>
                <div className="filter-options">
                  {[
                    { label: 'Under $500', value: '0-500' },
                    { label: '$500 - $1000', value: '500-1000' },
                    { label: '$1000 - $2000', value: '1000-2000' },
                    { label: 'Above $2000', value: '2000-10000' }
                  ].map(range => (
                    <label key={range.value} className="filter-option">
                      <input
                        type="radio"
                        name="priceRange"
                        value={range.value}
                        checked={filters.priceRange === range.value}
                        onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                      />
                      <span>{range.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="filter-section">
                <h4>Sort By</h4>
                <select 
                  value={filters.sortBy}
                  onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                  className="sort-select"
                >
                  <option value="name">Name</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>

              <button className="clear-filters" onClick={clearFilters}>
                Clear All Filters
              </button>
            </div>

            <div className="products-grid">
              <div className="products-header">
                <span className="results-count">{filteredProducts.length} Products</span>
              </div>
              
              <div className="products-list">
                {filteredProducts.map(product => (
                  <div key={product.id} className="boutique-product-card">
                    {product.discount && (
                      <span className="discount-badge">{product.discount}</span>
                    )}
                    <div className="product-image">
                      <img src={product.image} alt={product.name} />
                      <div className="product-overlay">
                        <div className="product-actions">
                          <button className="action-btn" onClick={() => openQuickView(product)}>
                            <LuEye size={18} />
                          </button>
                          <button className="action-btn" onClick={() => addToWishlist(product)}>
                            <LuHeart size={18} />
                          </button>
                          <button className="action-btn" onClick={() => addToCart(product)}>
                            <LuShoppingCart size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="product-info">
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
            </div>
          </div>
        </div>
      </div>

      <QuickView 
        product={selectedProduct} 
        isOpen={isQuickViewOpen} 
        onClose={closeQuickView} 
      />
    </div>
  );
};

export default Boutique;