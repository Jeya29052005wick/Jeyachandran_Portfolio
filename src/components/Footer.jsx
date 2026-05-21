import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiArrowUp } from 'react-icons/fi';

export default function Footer() {
  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-12 px-6 border-t border-white/5 bg-[#030014]/60 backdrop-blur-md overflow-hidden">
      {/* Decorative gradient back flash */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-purple-600/5 filter blur-[60px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
        
        {/* Brand/Signature */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <p className="text-base font-bold tracking-wide text-white">
            Jeyachandran<span className="text-purple-500">.S</span>
          </p>
          <p className="text-xs text-gray-500 font-light">
            Software Engineer & App Architect
          </p>
        </div>

        {/* Copyright notice */}
        <div className="text-center">
          <p className="text-xs text-gray-400 font-light leading-relaxed">
            &copy; {new Date().getFullYear()} Jeyachandran S. All Rights Reserved.
          </p>
          <p className="text-[10px] text-gray-600 mt-1 font-light">
            Designed & Engineered with Passion.
          </p>
        </div>

        {/* Social and Top Anchor */}
        <div className="flex items-center gap-5">
          <div className="flex gap-4">
            <a
              href="https://github.com/Jeya29052005wick"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-purple-400 transition-colors duration-300"
              aria-label="GitHub profile"
            >
              <FaGithub className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/jeyachandran-s-9a7159296"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-cyan-400 transition-colors duration-300"
              aria-label="LinkedIn profile"
            >
              <FaLinkedin className="w-5 h-5" />
            </a>
          </div>

          <a
            href="#home"
            onClick={handleScrollToTop}
            className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/50 text-gray-400 hover:text-white transition-all duration-300"
            aria-label="Scroll back to top"
          >
            <FiArrowUp className="w-4 h-4" />
          </a>
        </div>

      </div>
    </footer>
  );
}
