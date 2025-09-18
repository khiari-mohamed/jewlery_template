import React from 'react';
import '../styles/Footer.css';
import { LuFacebook, LuInstagram, LuTwitter, LuMail, LuPhone, LuMapPin, LuCreditCard, LuShield, LuTruck } from 'react-icons/lu';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-features">
          <div className="feature-item">
            <LuTruck size={24} />
            <div>
              <h5>Free Shipping</h5>
              <p>On orders over $500</p>
            </div>
          </div>
          <div className="feature-item">
            <LuShield size={24} />
            <div>
              <h5>Lifetime Warranty</h5>
              <p>On all jewelry pieces</p>
            </div>
          </div>
          <div className="feature-item">
            <LuCreditCard size={24} />
            <div>
              <h5>Secure Payment</h5>
              <p>100% secure checkout</p>
            </div>
          </div>
        </div>
        
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="gold-text">LUXE</h3>
            <p>Crafting timeless elegance since 1985. Every piece tells a story of luxury and sophistication.</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#collections">Collections</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Collections</h4>
            <ul>
              <li><a href="#rings">Rings</a></li>
              <li><a href="#necklaces">Necklaces</a></li>
              <li><a href="#earrings">Earrings</a></li>
              <li><a href="#bracelets">Bracelets</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <div className="contact-item">
                <LuPhone size={16} />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="contact-item">
                <LuMail size={16} />
                <span>info@luxejewelry.com</span>
              </div>
              <div className="contact-item">
                <LuMapPin size={16} />
                <span>123 Luxury Ave, NYC</span>
              </div>
            </div>
            <div className="social-links">
              <a href="https://facebook.com/luxejewelry" className="social-icon">
                <LuFacebook size={20} />
              </a>
              <a href="https://instagram.com/luxejewelry" className="social-icon">
                <LuInstagram size={20} />
              </a>
              <a href="https://twitter.com/luxejewelry" className="social-icon">
                <LuTwitter size={20} />
              </a>
            </div>
          </div>
        </div>

        
        <div className="footer-bottom">
          <p>&copy; 2024 Luxe Jewelry. All rights reserved.</p>
          <div className="footer-links">
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
            <a href="/returns">Return Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;