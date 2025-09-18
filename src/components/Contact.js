import React, { useState } from 'react';
import '../styles/Contact.css';
import { LuPhone, LuMail, LuMapPin, LuClock, LuSend } from 'react-icons/lu';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <img src="/images/sec2.webp" alt="Contact Luxe Jewelry" />
        <div className="contact-hero-overlay">
          <div className="container">
            <h1>Contact Us</h1>
            <p>We're here to help with all your jewelry needs</p>
          </div>
        </div>
      </div>

      <div className="contact-content">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <h2>Get in Touch</h2>
              <p>
                Have a question about our jewelry, need assistance with an order, 
                or want to schedule a private consultation? We'd love to hear from you.
              </p>

              <div className="contact-details">
                <div className="contact-item">
                  <LuPhone size={24} />
                  <div>
                    <h3>Phone</h3>
                    <p>+1 (555) 123-4567</p>
                    <p>Mon-Fri: 9AM-7PM EST</p>
                  </div>
                </div>

                <div className="contact-item">
                  <LuMail size={24} />
                  <div>
                    <h3>Email</h3>
                    <p>info@luxejewelry.com</p>
                    <p>We respond within 24 hours</p>
                  </div>
                </div>

                <div className="contact-item">
                  <LuMapPin size={24} />
                  <div>
                    <h3>Visit Our Showroom</h3>
                    <p>123 Luxury Avenue</p>
                    <p>New York, NY 10001</p>
                  </div>
                </div>

                <div className="contact-item">
                  <LuClock size={24} />
                  <div>
                    <h3>Store Hours</h3>
                    <p>Monday - Friday: 10AM - 8PM</p>
                    <p>Saturday - Sunday: 10AM - 6PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-form">
              <h2>Send us a Message</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <textarea
                    name="message"
                    placeholder="Your Message"
                    rows="6"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="submit-btn">
                  <LuSend size={18} />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;