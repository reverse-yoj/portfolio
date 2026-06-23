// src/components/StoryTimeline.jsx
import React from 'react';
import { motion } from 'framer-motion';
import './StoryTimeline.css'; // optional CSS file you can create later

const timelineData = [
  {
    year: '2022',
    title: 'The Beginning',
    description: 'Started my journey as a Computer Science and Business Systems student, curious about how technology solves real-world problems.',
  },
  {
    year: '2023',
    title: 'Learning to Build',
    description: 'Explored programming, web development, and core computer science concepts while building academic and personal projects.',
  },
  {
    year: '2024',
    title: 'Finding My Voice',
    description: 'Stepped into leadership opportunities, hosted events, collaborated with teams, and developed a passion for communicating ideas.',
  },
  {
    year: '2025',
    title: 'Building With Purpose',
    description: 'Worked on impactful projects, explored full‑stack development, mentored peers, and began sharing lessons from my journey.',
  },
  {
    year: '2026',
    title: 'The AI Chapter',
    description: 'Dived into AI Engineering, RAG systems, AI agents, workflow automation, MCP architecture, and intelligent application development.',
  },
  {
    year: 'Future',
    title: "What's Next?",
    description: "Building technology that helps people, growing as an engineer and storyteller, and creating meaningful impact through innovation.",
  },
];

export default function StoryTimeline() {
  return (
    <section className="story-timeline" aria-label="Story Timeline">
      {timelineData.map((item, idx) => (
        <motion.div
          key={item.year + idx}
          className="timeline-item"
          initial={{ opacity: 0, x: idx % 2 === 0 ? -15 : 15 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="timeline-year">{item.year}</div>
          <div className="timeline-content">
            <h3 className="timeline-title">{item.title}</h3>
            <p className="timeline-desc">{item.description}</p>
          </div>
        </motion.div>
      ))}
    </section>
  );
}
