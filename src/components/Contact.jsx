import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiCopy, FiCheck, FiGithub, FiLinkedin, FiExternalLink } from 'react-icons/fi';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const emailAddress = 'jeyachandrans2005@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative py-32 px-6 overflow-hidden bg-[#080915]/50">
      {/* Visual background element */}
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-cyan-600/5 rounded-full glow-orb animate-pulse-glow -z-10" />

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white"
          >
            Let's <span className="text-gradient-purple">Connect</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full"
          />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-300 max-w-xl mx-auto mt-4 font-light text-base"
          >
            I am always open to new software engineering opportunities, collaborations, and discussions.
          </motion.p>
        </div>

        {/* Center Glass Contact Card (Highly Visible & High Contrast) */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-premium max-w-2xl mx-auto p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden group border border-white/10"
        >
          {/* Subtle decoration gradient */}
          <div className="absolute -top-24 -left-24 w-48 h-48 rounded-full bg-purple-500/10 filter blur-[40px] opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
          <div className="absolute -bottom-24 -right-24 w-48 h-48 rounded-full bg-cyan-500/10 filter blur-[40px] opacity-30 group-hover:opacity-50 transition-opacity duration-500" />

          {/* Email Icon Glow */}
          <div className="inline-flex items-center justify-center p-5 bg-white/5 rounded-3xl border border-white/10 text-purple-400 mb-8 hover:scale-105 transition-transform duration-300">
            <FiMail className="w-10 h-10" />
          </div>

          <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 tracking-wide">
            Start a Conversation
          </h3>
          <p className="text-gray-300 text-sm md:text-base font-light mb-8 max-w-md mx-auto leading-relaxed">
            Click the button below to draft an email directly, or copy my email address to your clipboard.
          </p>

          {/* Email interactive box (High Contrast & Visible) */}
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center bg-[#080915] p-3 rounded-2xl border border-white/10 max-w-lg mx-auto mb-10">
            <span className="text-base font-bold text-white px-2 break-all select-all font-mono tracking-wide">
              {emailAddress}
            </span>
            <button
              onClick={handleCopyEmail}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all duration-300 shadow-[0_0_15px_rgba(168,85,247,0.3)]"
            >
              <AnimatePresence mode="wait">
                {copied ? (
                  <motion.span
                    key="copied"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    className="flex items-center gap-1.5 text-white"
                  >
                    <FiCheck className="w-3.5 h-3.5" />
                    Copied!
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    className="flex items-center gap-1.5"
                  >
                    <FiCopy className="w-3.5 h-3.5 text-white" />
                    Copy Email
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>

          {/* Primary Action Trigger */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
            <a
              href={`mailto:${emailAddress}?subject=Portfolio%20Inquiry`}
              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-bold py-4.5 px-6 rounded-2xl shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] hover:scale-[1.02] transition-all duration-300"
            >
              Send Direct Email
              <FiExternalLink className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        {/* Social Badges Grid */}
        <div className="flex justify-center gap-6 mt-16">
          <a
            href="https://github.com/Jeya29052005wick"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500 text-white transition-all duration-300 hover:-translate-y-0.5"
          >
            <FiGithub className="w-4 h-4 text-purple-400" />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/jeyachandran-s-9a7159296"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500 text-white transition-all duration-300 hover:-translate-y-0.5"
          >
            <FiLinkedin className="w-4 h-4 text-cyan-400" />
            LinkedIn
          </a>
        </div>

      </div>
    </section>
  );
}
