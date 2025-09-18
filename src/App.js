import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import ProductGallery from './components/ProductGallery';
import JewelrySection from './components/JewelrySection';
import MenJewelry from './components/MenJewelry';
import HeroSwiper from './components/HeroSwiper';
import NewArrivals from './components/NewArrivals';
import Footer from './components/Footer';
import ShoppingCart from './components/ShoppingCart';
import Checkout from './components/Checkout';
import Wishlist from './components/Wishlist';
import About from './components/About';
import Contact from './components/Contact';
import Boutique from './components/Boutique';
import AuthModal from './components/AuthModal';
import { CartProvider, useCart } from './components/CartContext';
import { AuthProvider } from './components/AuthContext';
import { WishlistProvider, useWishlist } from './components/WishlistContext';
import { useQuickView } from './components/useQuickView';
import QuickView from './components/QuickView';
import { useRouter } from './components/Router';

const AppContent = () => {
  const { cartItems, isCartOpen, updateQuantity, removeItem, getTotal, closeCart, addToCart } = useCart();
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { isQuickViewOpen, selectedProduct, openQuickView, closeQuickView } = useQuickView();
  const { currentPage, navigate } = useRouter();

  const handleCheckout = () => {
    navigate('checkout');
  };

  const handleBackToHome = () => {
    navigate('home');
  };

  const handleNavigateToWishlist = () => {
    navigate('wishlist');
  };

  const handleNavigateToAbout = () => {
    navigate('about');
  };

  const handleNavigateToContact = () => {
    navigate('contact');
  };

  const handleNavigateToBoutique = () => {
    navigate('boutique');
  };

  if (currentPage === 'checkout') {
    return (
      <div className="App">
        <Header onBackToHome={handleBackToHome} onNavigateToWishlist={handleNavigateToWishlist} onNavigateToAbout={handleNavigateToAbout} onNavigateToContact={handleNavigateToContact} onNavigateToBoutique={handleNavigateToBoutique} />
        <Checkout cartItems={cartItems} getTotal={getTotal} />
        <Footer />
      </div>
    );
  }

  if (currentPage === 'boutique') {
    return (
      <div className="App">
        <Header onBackToHome={handleBackToHome} onNavigateToWishlist={handleNavigateToWishlist} onNavigateToAbout={handleNavigateToAbout} onNavigateToContact={handleNavigateToContact} onNavigateToBoutique={handleNavigateToBoutique} />
        <Boutique />
        <Footer />
      </div>
    );
  }

  if (currentPage === 'wishlist') {
    return (
      <div className="App">
        <Header onBackToHome={handleBackToHome} onNavigateToWishlist={handleNavigateToWishlist} onNavigateToAbout={handleNavigateToAbout} onNavigateToContact={handleNavigateToContact} onNavigateToBoutique={handleNavigateToBoutique} />
        <Wishlist 
          wishlistItems={wishlistItems}
          removeFromWishlist={removeFromWishlist}
          addToCart={addToCart}
          openQuickView={openQuickView}
        />
        <Footer />
        <QuickView 
          product={selectedProduct} 
          isOpen={isQuickViewOpen} 
          onClose={closeQuickView} 
        />
      </div>
    );
  }

  if (currentPage === 'about') {
    return (
      <div className="App">
        <Header onBackToHome={handleBackToHome} onNavigateToWishlist={handleNavigateToWishlist} onNavigateToAbout={handleNavigateToAbout} onNavigateToContact={handleNavigateToContact} onNavigateToBoutique={handleNavigateToBoutique} />
        <About />
        <Footer />
      </div>
    );
  }

  if (currentPage === 'contact') {
    return (
      <div className="App">
        <Header onBackToHome={handleBackToHome} onNavigateToWishlist={handleNavigateToWishlist} onNavigateToAbout={handleNavigateToAbout} onNavigateToContact={handleNavigateToContact} onNavigateToBoutique={handleNavigateToBoutique} />
        <Contact />
        <Footer />
      </div>
    );
  }

  return (
    <div className="App">
      <Header onNavigateToWishlist={handleNavigateToWishlist} onNavigateToAbout={handleNavigateToAbout} onNavigateToContact={handleNavigateToContact} onNavigateToBoutique={handleNavigateToBoutique} />
      <Hero />
      <Categories />
      <ProductGallery />
      <NewArrivals />
      <JewelrySection />
      <MenJewelry />
      <HeroSwiper />
      <Footer />
      <ShoppingCart 
        isOpen={isCartOpen}
        onClose={closeCart}
        cartItems={cartItems}
        updateQuantity={updateQuantity}
        removeItem={removeItem}
        getTotal={getTotal}
        onCheckout={handleCheckout}
      />
      <AuthModal />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <WishlistProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
      </WishlistProvider>
    </AuthProvider>
  );
}

export default App;