// src/App.jsx
import React from 'react';
import './styles/global.css'; // global reset and variables
import './styles/gradient.css'; // background gradient styles
import NavBar from './components/NavBar.jsx';
import Hero from './components/Hero.jsx';
import SectionFade from './components/SectionFade.jsx';
import About from './components/About.jsx';
import StoryTimeline from './components/StoryTimeline.jsx';
import SkillCloud from './components/SkillCloud.jsx';
import TestDisplay from './components/TestDisplay.jsx';

const App = () => {
  return (
    <>
      <div className="gradient-bg" />
      <div className="app" data-theme="light">
        <NavBar />
        <main>
          <TestDisplay />
          <Hero />
          <SectionFade id="about"><About /></SectionFade>
          <SectionFade id="timeline"><StoryTimeline /></SectionFade>
          <SectionFade id="skills"><SkillCloud /></SectionFade>
        </main>
      </div>
    </>
  );
};

export default App;
