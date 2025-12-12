import React from 'react';
import { FiFacebook, FiTwitter, FiInstagram, FiMapPin, FiPhone, FiMail } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-container">
          <div className="footer-col">
            <h3 className="footer-logo">Gentleman's Attire</h3>
            <p className="footer-about">
              Premium menswear for the modern gentleman. Quality craftsmanship and timeless style.
            </p>
            <div className="footer-social">
              <a href="#" className="social-icon"><FiFacebook /></a>
              <a href="#" className="social-icon"><FiTwitter /></a>
              <a href="#" className="social-icon"><FiInstagram /></a>
            </div>
          </div>
          
          <div className="footer-col">
            <h3 className="footer-links-title">Quick Links</h3>
            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/shop">Shop</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/blog">Blog</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h3 className="footer-links-title">Customer Service</h3>
            <ul className="footer-links">
              <li><a href="/faq">FAQ</a></li>
              <li><a href="/shipping">Shipping Policy</a></li>
              <li><a href="/returns">Return Policy</a></li>
              <li><a href="/privacy">Privacy Policy</a></li>
              <li><a href="/terms">Terms of Service</a></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h3 className="footer-links-title">Contact Us</h3>
            <div className="footer-contact">
              <p><FiMapPin className="contact-icon" /> 123 Fashion Ave, New York, NY 10001</p>
              <p><FiPhone className="contact-icon" /> (555) 123-4567</p>
              <p><FiMail className="contact-icon" /> info@gentlemansattire.com</p>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Gentleman's Attire. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;