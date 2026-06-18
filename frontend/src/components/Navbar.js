import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <div className="navbar-logo">
          <span className="logo-icon">🚀</span>
          <span className="logo-text">Kid<span>rove</span></span>
        </div>

        <ul className={`navbar-links ${open ? 'open' : ''}`}>
          <li><a href="#details" onClick={() => setOpen(false)}>Details</a></li>
          <li><a href="#outcomes" onClick={() => setOpen(false)}>Outcomes</a></li>
          <li><a href="#faq" onClick={() => setOpen(false)}>FAQ</a></li>
          <li>
            <a href="#register" onClick={() => setOpen(false)}>
              <button className="btn-primary navbar-cta">Enroll Now</button>
            </a>
          </li>
        </ul>

        <button className="hamburger" onClick={() => setOpen(!open)} aria-label="Menu">
          <span className={open ? 'rotate' : ''} />
          <span className={open ? 'hide' : ''} />
          <span className={open ? 'rotate-r' : ''} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
