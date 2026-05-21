import React from 'react';
import { motion } from 'framer-motion';
import Typewriter from 'typewriter-effect';
import { FiDownload, FiArrowRight } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden pt-24 md:pt-0"
    >
      {/* Background Decorative Glow Orbs */}
      <div className="absolute top-1/4 left-1/10 w-[280px] md:w-[450px] h-[280px] md:h-[450px] bg-purple-600/15 rounded-full glow-orb animate-pulse-glow -z-10" />
      <div 
        className="absolute bottom-1/4 right-1/10 w-[280px] md:w-[450px] h-[280px] md:h-[450px] bg-cyan-600/15 rounded-full glow-orb animate-pulse-glow -z-10" 
        style={{ animationDelay: '4s' }}
      />
      
      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0),rgba(3,0,20,0.85))] -z-10" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Top Mini Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 hover:bg-white/10 transition-colors duration-300"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_10px_#4ade80]" />
          <span className="text-xs font-semibold uppercase tracking-widest text-gray-300">
            Available for Opportunities
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-8xl font-bold tracking-tight mb-6 font-display"
        >
          <span className="block text-white mb-2">Hi, I'm</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-purple-400 bg-[length:200%_auto] animate-pulse-slow">
            Jeyachandran S
          </span>
        </motion.h1>

        {/* Dynamic Typewriter Roles */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-2xl md:text-4xl font-semibold tracking-wide text-gray-300 mb-8 min-h-[50px] font-sans"
        >
          <Typewriter
            options={{
              autoStart: true,
              loop: true,
              delay: 75,
              deleteSpeed: 50,
            }}
            onInit={(typewriter) => {
              typewriter
                .typeString('Software Engineer')
                .pauseFor(1500)
                .deleteAll()
                .typeString('Full-Stack Developer')
                .pauseFor(1500)
                .deleteAll()
                .typeString('Mobile App Specialist (Flutter)')
                .pauseFor(1500)
                .deleteAll()
                .typeString('Intelligent Systems Integrator')
                .pauseFor(1500)
                .deleteAll()
                .start();
            }}
          />
        </motion.div>

        {/* Detailed Professional Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-2xl text-lg md:text-xl text-gray-400 mx-auto mb-10 leading-relaxed font-light"
        >
          A dedicated 3rd-year B.Tech Information Technology student at{' '}
          <span className="text-white font-medium">PSNA College of Engineering and Technology</span>. 
          I build high-fidelity cross-platform apps, responsive full-stack websites, and embed 
          intelligent AI semantic-search search engines to create highly impactful digital solutions.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-5 justify-center items-center mb-16"
        >
          {/* Contact Button */}
          <a
            href="#contact"
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-semibold px-8 py-4 rounded-2xl shadow-[0_0_30px_rgba(168,85,247,0.35)] hover:shadow-[0_0_35px_rgba(168,85,247,0.55)] hover:scale-[1.03] transition-all duration-300"
          >
            Let's Collaborate
            <FiArrowRight className="w-5 h-5" />
          </a>

          {/* Download Resume Button */}
          <a
            href="/JEYACHANDRAN_Resume.pdf"
            download="Jeyachandran_S_Resume.pdf"
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-white/5 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-2xl border border-white/10 hover:border-purple-500/50 hover:scale-[1.03] transition-all duration-300"
          >
            Download Resume
            <FiDownload className="w-5 h-5 text-cyan-400" />
          </a>
        </motion.div>

        {/* Quick Social Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex justify-center gap-6 text-gray-400"
        >
          <a
            href="https://github.com/Jeya29052005wick"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-purple-400 hover:scale-110 transition-all duration-300"
            aria-label="GitHub profile"
          >
            <FaGithub className="w-6 h-6" />
          </a>
          <a
            href="https://www.linkedin.com/in/jeyachandran-s-9a7159296"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 hover:scale-110 transition-all duration-300"
            aria-label="LinkedIn profile"
          >
            <FaLinkedin className="w-6 h-6" />
          </a>
        </motion.div>
      </div>

      {/* Floating Animated Scroll Down Mouse Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none">
        <span className="text-[10px] font-semibold tracking-[0.2em] text-gray-500 uppercase">
          Scroll Down
        </span>
        <div className="w-6 h-10 rounded-full border-2 border-gray-600 flex justify-center p-1">
          <motion.div
            animate={{
              y: [0, 12, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-1.5 h-1.5 bg-purple-500 rounded-full"
          />
        </div>
      </div>
    </section>
  );
}
