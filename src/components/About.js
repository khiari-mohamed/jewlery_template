import React from 'react';
import '../styles/About.css';
import { LuAward, LuUsers, LuGem, LuHeart } from 'react-icons/lu';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <img src="/images/xc.webp" alt="Luxe Jewelry Craftsmanship" />
        <div className="about-hero-overlay">
          <div className="container">
            <h1>Our Story</h1>
            <p>Crafting timeless elegance since 1985</p>
          </div>
        </div>
      </div>

      <div className="about-content">
        <div className="container">
          <div className="about-intro">
            <div className="intro-text">
              <h2>Welcome to <span className="gold-text">LUXE</span></h2>
              <p>
                For nearly four decades, LUXE has been synonymous with exceptional craftsmanship, 
                timeless design, and unparalleled luxury. What began as a small family workshop has 
                evolved into one of the world's most prestigious jewelry houses, yet we remain true 
                to our founding principles of quality, artistry, and personal service.
              </p>
              <p>
                Every piece in our collection tells a story – of skilled artisans who pour their 
                passion into each creation, of precious materials sourced from the finest mines 
                around the world, and of the special moments our jewelry helps celebrate in the 
                lives of our customers.
              </p>
            </div>
            <div className="intro-image">
              <img src="/images/sec1.webp" alt="Luxury Jewelry Collection" />
            </div>
          </div>

          <div className="about-stats">
            <div className="stat-item">
              <LuAward size={40} />
              <h3>39 Years</h3>
              <p>Of Excellence</p>
            </div>
            <div className="stat-item">
              <LuUsers size={40} />
              <h3>50,000+</h3>
              <p>Happy Customers</p>
            </div>
            <div className="stat-item">
              <LuGem size={40} />
              <h3>Premium</h3>
              <p>Materials Only</p>
            </div>
            <div className="stat-item">
              <LuHeart size={40} />
              <h3>Lifetime</h3>
              <p>Warranty</p>
            </div>
          </div>

          <div className="about-values">
            <h2>Our Values</h2>
            <div className="values-grid">
              <div className="value-item">
                <h3>Craftsmanship</h3>
                <p>
                  Each piece is meticulously handcrafted by master artisans who have honed 
                  their skills over decades, ensuring every detail meets our exacting standards.
                </p>
              </div>
              <div className="value-item">
                <h3>Quality</h3>
                <p>
                  We source only the finest materials – from conflict-free diamonds to 
                  ethically sourced precious metals – because luxury should never compromise values.
                </p>
              </div>
              <div className="value-item">
                <h3>Innovation</h3>
                <p>
                  While respecting traditional techniques, we embrace modern technology and 
                  design innovations to create pieces that are both timeless and contemporary.
                </p>
              </div>
              <div className="value-item">
                <h3>Service</h3>
                <p>
                  Our commitment extends beyond the sale. We provide personalized service, 
                  expert guidance, and lifetime support for every piece we create.
                </p>
              </div>
            </div>
          </div>

          <div className="about-mission">
            <div className="mission-content">
              <h2>Our Mission</h2>
              <p>
                To create extraordinary jewelry that celebrates life's most precious moments. 
                We believe that luxury is not just about beautiful objects, but about the 
                emotions they evoke, the memories they preserve, and the stories they help tell.
              </p>
              <p>
                Every ring, necklace, and bracelet we craft is designed to be treasured for 
                generations, carrying forward the love, joy, and significance of the moments 
                they commemorate.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;