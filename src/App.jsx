import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ParticlesBg from './components/ParticlesBg';

export default function App() {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [cursorHovered, setCursorHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if the user is on a mobile device (disable custom cursor for mobile optimization)
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Hover state detector for clickable components
    const handleMouseOver = (e) => {
      const target = e.target;
      const isClickable =
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('.glass-premium') ||
        target.classList.contains('cursor-pointer');
      
      setCursorHovered(!!isClickable);
    };

    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <div className="bg-[#030014] text-white min-h-screen font-sans selection:bg-purple-500/20 selection:text-purple-300 relative overflow-hidden">
      {/* Background Interactive Particles */}
      <ParticlesBg />

      {/* Floating glowing orbs for cosmic depth */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-purple-600/5 filter blur-[150px] pointer-events-none rounded-full -z-10" />
      <div className="absolute bottom-1/3 left-1/4 w-[600px] h-[600px] bg-cyan-600/5 filter blur-[180px] pointer-events-none rounded-full -z-10" />

      {/* Custom Trailing Mouse Cursor Follower (Desktop only) */}
      {!isMobile && (
        <>
          {/* Outer Trailing Glow Ring */}
          <div
            className={`fixed w-8 h-8 rounded-full pointer-events-none -z-50 transition-all duration-300 ease-out -translate-x-1/2 -translate-y-1/2 border border-purple-500/30 ${
              cursorHovered
                ? 'scale-[1.8] bg-purple-500/10 border-cyan-400/50 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                : 'scale-100 bg-transparent'
            }`}
            style={{
              left: `${mousePos.x}px`,
              top: `${mousePos.y}px`,
            }}
          />
          {/* Inner Sharp Dot */}
          <div
            className={`fixed w-2 h-2 rounded-full pointer-events-none -z-50 transition-transform duration-100 ease-out -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-purple-500 to-cyan-400 ${
              cursorHovered ? 'scale-0' : 'scale-100'
            }`}
            style={{
              left: `${mousePos.x}px`,
              top: `${mousePos.y}px`,
            }}
          />
        </>
      )}

      {/* Navigation bar */}
      <Navbar />

      {/* Main Sections */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
