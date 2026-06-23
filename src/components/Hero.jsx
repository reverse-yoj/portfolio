// src/components/Hero.jsx
import React from 'react';
import { motion } from 'framer-motion';
import Magnetic from './Magnetic.jsx';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const Hero = () => {
  return (
    <section id="hero" className="hero-section container" data-theme="light">
      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 className="hero-title" variants={itemVariants}>
          Joy Magdalene A
        </motion.h1>
        <motion.h2 className="hero-subtitle" variants={itemVariants}>
          Aspiring AI Engineer &amp; Full‑Stack Developer
        </motion.h2>
        <motion.p className="hero-tagline" variants={itemVariants}>
          "Turning ideas into projects, challenges into lessons, and everyday experiences into stories."
        </motion.p>
        <motion.div className="hero-actions" variants={itemVariants}>
          <Magnetic>
            <a href="#contact" className="btn btn-primary">Contact Me</a>
          </Magnetic>
          <Magnetic>
            <a href="/resume.pdf" className="btn btn-outline" download>Download Resume</a>
          </Magnetic>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
