import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <span>🚀</span>
              <span>Kid<span className="logo-blue">rove</span></span>
            </div>
            <p className="footer-tagline">
              Inspiring the next generation of innovators, creators, and thinkers
              through hands-on technology education.
            </p>
          </div>

          <div className="footer-links-grid">
            <div className="footer-col">
              <h4>Workshop</h4>
              <ul>
                <li><a href="#details">Details</a></li>
                <li><a href="#outcomes">Outcomes</a></li>
                <li><a href="#faq">FAQ</a></li>
                <li><a href="#register">Register</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Contact</h4>
              <ul>
                <li><a href="mailto:hello@kidrove.com">hello@kidrove.com</a></li>
                <li><a href="tel:+919876543210">+91 98765 43210</a></li>
                <li><span>Mon–Sat, 9am–6pm</span></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Kidrove. All rights reserved.</p>
          <p>Made with ❤️ for young innovators</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
