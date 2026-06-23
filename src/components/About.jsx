// src/components/About.jsx
import React from 'react';
import { motion } from 'framer-motion';

const About = () => (
  <section id="about" className="about-section container">
    <motion.div
      className="about-content"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, margin: '-100px' }}
    >
      <h2 className="section-title">About Me</h2>
      <p className="bio">
        Final‑year CSBS student passionate about AI, software development, and building technology that creates real‑world impact. I love turning ideas into products, sharing lessons, and helping others grow through storytelling.
      </p>
      <a href="/resume.pdf" className="btn btn-primary" download>
        Download Resume
      </a>
    </motion.div>
  </section>
);

export default About;
