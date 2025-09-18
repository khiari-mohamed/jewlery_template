import React from 'react';
import '../styles/Hero.css';
import RingComponent from './RingComponent';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-text fade-in">
          <h1>
            Exquisite <span className="gold-text">Jewelry</span>
            <br />
            For Every Moment
          </h1>
          <p>Discover our handcrafted collection of premium jewelry, where elegance meets perfection</p>
          <button className="btn hero-btn">Explore Collection</button>
        </div>
        <div className="hero-visual">
          <div className="jewelry-showcase">
            <div className="ring-display">
              <RingComponent />
            </div>
            <div className="sparkle sparkle-1">✨</div>
            <div className="sparkle sparkle-2">✨</div>
            <div className="sparkle sparkle-3">✨</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;