import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProjectInsights from './components/ProjectInsights';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import ResearchAndKaggle from './components/ResearchAndKaggle';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen transition-colors duration-300 bg-white dark:bg-slate-950">
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <main className="pt-20">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <ProjectInsights />
        <Experience />
        <Certifications />
        <ResearchAndKaggle />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
