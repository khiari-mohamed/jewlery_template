import React, { useState } from 'react';
import '../styles/Header.css';
import { LuSearch, LuShoppingBag, LuUser, LuLogOut, LuHeart, LuMenu, LuX } from 'react-icons/lu';
import { useCart } from './CartContext';
import { useAuth } from './AuthContext';
import { useWishlist } from './WishlistContext';

const Header = ({ onBackToHome, onNavigateToWishlist, onNavigateToAbout, onNavigateToContact, onNavigateToBoutique }) => {
  const { openCart, getItemCount } = useCart();
  const { user, openAuthModal, logout } = useAuth();
  const { getWishlistCount } = useWishlist();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  return (
    <header className="header">
      <div className="container">
        <div className="nav-content">
          <div className="logo" onClick={onBackToHome} style={{ cursor: onBackToHome ? 'pointer' : 'default' }}>
            LUXE
          </div>
          <nav className="nav-menu">
            <a href="#home">Home</a>
            <a href="#boutique" onClick={(e) => { e.preventDefault(); onNavigateToBoutique?.(); }}>Boutique</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); onNavigateToAbout?.(); }}>About</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); onNavigateToContact?.(); }}>Contact</a>
          </nav>
          
          <div className="mobile-actions">
            <span className="mobile-cart-icon" onClick={openCart}>
              <LuShoppingBag size={22} strokeWidth={1.5} />
              {getItemCount() > 0 && (
                <span className="cart-badge">{getItemCount()}</span>
              )}
            </span>
            <button 
              className="mobile-menu-btn" 
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsMobileMenuOpen(!isMobileMenuOpen);
              }}
            >
              {isMobileMenuOpen ? <LuX size={24} /> : <LuMenu size={24} />}
            </button>
          </div>
          
          {isMobileMenuOpen && <div className="mobile-overlay" onClick={() => setIsMobileMenuOpen(false)}></div>}
          
          <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`} onClick={(e) => e.stopPropagation()}>
            <div className="mobile-search">
              <LuSearch size={20} />
              <span>Search</span>
            </div>
            <a href="#home" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
            <a href="#boutique" onClick={(e) => { e.preventDefault(); onNavigateToBoutique?.(); setIsMobileMenuOpen(false); }}>Boutique</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); onNavigateToAbout?.(); setIsMobileMenuOpen(false); }}>About</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); onNavigateToContact?.(); setIsMobileMenuOpen(false); }}>Contact</a>
          </div>
          <div className="nav-icons">
            <span className="icon">
              <LuSearch size={22} strokeWidth={1.5} />
            </span>
            <span className="icon wishlist-icon" onClick={onNavigateToWishlist}>
              <LuHeart size={22} strokeWidth={1.5} />
              {getWishlistCount() > 0 && (
                <span className="wishlist-badge">{getWishlistCount()}</span>
              )}
            </span>
            <span className="icon cart-icon" onClick={openCart}>
              <LuShoppingBag size={22} strokeWidth={1.5} />
              {getItemCount() > 0 && (
                <span className="cart-badge">{getItemCount()}</span>
              )}
            </span>
            {user ? (
              <div className="user-menu">
                <span className="user-email">{user.email}</span>
                <button className="icon logout-btn" onClick={logout}>
                  <LuLogOut size={22} strokeWidth={1.5} />
                </button>
              </div>
            ) : (
              <span className="icon" onClick={() => openAuthModal('login')}>
                <LuUser size={22} strokeWidth={1.5} />
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;