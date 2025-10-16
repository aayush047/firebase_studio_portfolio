import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";
import "./Hero.css";

const Hero = () => {
  return (
    <div className="hero-container">
      <div className="hero-content">
        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          I'm a <span className="hero-highlight">MERN Stack Developer</span>
        </motion.h1>
        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          Currently an intern at Bugsbon Software Company, creating modern and responsive web applications.
        </motion.p>
        <motion.button
          className="hero-button"
          whileHover={{ scale: 1.1, boxShadow: "0px 0px 20px rgba(255, 255, 255, 0.5)" }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          My Work <FaArrowRight className="hero-button-icon" />
        </motion.button>
      </div>
    </div>
  );
};

export default Hero;
