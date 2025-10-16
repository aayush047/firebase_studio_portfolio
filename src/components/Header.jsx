import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Header.css';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const variants = {
    open: { opacity: 1, x: 0 },
    closed: { opacity: 0, x: "-100%" },
  };

  return (
    <header className="header">
      <div className="header-container">
        <motion.div
          className="logo"
          whileHover={{ scale: 1.1, rotate: -5 }}
        >
          <a href="#">MyPortfolio</a>
        </motion.div>
        <nav className="nav-desktop">
          <ul className="nav-list">
            <li><a href="#about">About</a></li>
            <li><a href="#work">Work</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
        <div className="nav-mobile-container">
          <button onClick={() => setIsOpen(!isOpen)} className="menu-button">
            Menu
          </button>
          <motion.nav
            animate={isOpen ? "open" : "closed"}
            variants={variants}
            className="nav-mobile"
          >
            <ul className="nav-list-mobile">
              <li><a href="#about">About</a></li>
              <li><a href="#work">Work</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </motion.nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
