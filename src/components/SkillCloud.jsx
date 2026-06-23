// src/components/SkillCloud.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { SiPython, SiJavascript, SiMysql, SiReact, SiNodedotjs, SiGit, SiGithub } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

// Map skill names to icons
const skillMap = [
  { name: 'Python', icon: <SiPython size={40} /> },
  // { name: 'Java', icon: <SiJava size={40} /> }, // removed – SiJava export not available
  { name: 'JavaScript', icon: <SiJavascript size={40} /> },
  { name: 'SQL', icon: <SiMysql size={40} /> },
  { name: 'React', icon: <SiReact size={40} /> },
  { name: 'Node.js', icon: <SiNodedotjs size={40} /> },
  { name: 'Git', icon: <SiGit size={40} /> },
  { name: 'GitHub', icon: <SiGithub size={40} /> },
  { name: 'VS Code', icon: <VscVscode size={40} /> },
//   { name: 'Power Apps', icon: <SiPowerapps size={40} /> },
//   { name: 'Power Automate', icon: <SiPowerautomate size={40} /> },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, when: 'beforeChildren' },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export default function SkillCloud() {
  return (
    <section className="skill-cloud" aria-label="Skills">
      <motion.div
        className="skill-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {skillMap.map((skill) => (
          <motion.div
            key={skill.name}
            className="skill-item"
            variants={itemVariants}
            whileHover={{ y: -4, scale: 1.03, transition: { duration: 0.3, ease: 'easeOut' } }}
          >
            {skill.icon}
            <span className="skill-name">{skill.name}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

// CSS (add to src/styles/skillcloud.css)
/*
.skill-cloud {
  padding: var(--spacing-lg) 0;
  text-align: center;
}
.skill-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--spacing-md);
}
.skill-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: var(--color-text);
  transition: color 0.3s;
}
.skill-item:hover .skill-name {
  color: var(--color-primary);
}
.skill-name {
  margin-top: var(--spacing-xs);
  font-size: 0.9rem;
}
*/
