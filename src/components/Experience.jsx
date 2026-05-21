import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiCode, FiCpu } from 'react-icons/fi';

const milestones = [
  {
    year: '2023 - Present',
    title: 'B.Tech Information Technology',
    subtitle: 'PSNA College of Engineering and Technology',
    desc: 'Deep learning in database structures, core algorithms, operational networks, and full-scale application architecture. Maintaining strong academic standings and collaborating in peer developer hackathons.',
    icon: <FiBookOpen className="w-5 h-5 text-purple-400" />,
    color: 'from-purple-500 to-indigo-600',
  },
  {
    year: '2024 - Present',
    title: 'Full Stack & Mobile Development',
    subtitle: 'App Architectures',
    desc: 'Crafting premium, production-ready cross-platform mobile apps using Flutter and Dart. Implementing robust Node.js backends and developing responsive React web pages powered by Tailwind CSS.',
    icon: <FiCode className="w-5 h-5 text-cyan-400" />,
    color: 'from-cyan-500 to-blue-600',
  },
  {
    year: '2025 - Present',
    title: 'Intelligent Systems & AI Engineering',
    subtitle: 'Smart System Building',
    desc: 'Integrating cognitive features into digital solutions. Built Retrieval-Augmented Generation (RAG) models, mapped semantic searches using FAISS vector indexing, and worked with the Google Gemini LLM API.',
    icon: <FiCpu className="w-5 h-5 text-pink-400" />,
    color: 'from-pink-500 to-purple-600',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 px-6 overflow-hidden">
      {/* Glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-purple-600/5 rounded-full glow-orb animate-pulse-glow -z-10" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Title */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
          >
            My <span className="text-gradient-purple">Timeline</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-gray-400 max-w-xl mx-auto mt-4 font-light text-sm"
          >
            A chronological timeline of my academic path and developer milestones.
          </motion.p>
        </div>

        {/* Timeline body */}
        <div className="relative border-l border-white/10 ml-4 md:ml-32 py-4 space-y-12">
          {milestones.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative pl-8 md:pl-12 group"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-[#030014] border border-white/10 flex items-center justify-center group-hover:border-purple-500/50 shadow-[0_0_15px_rgba(0,0,0,0.8)] transition-all duration-300">
                <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 animate-pulse" />
              </div>

              {/* Date Indicator (Left on Desktop, Top on Mobile) */}
              <div className="md:absolute md:right-[calc(100%+32px)] md:top-2 mb-2 md:mb-0 text-xs md:text-sm font-semibold tracking-wider text-purple-400 md:text-right md:w-28 uppercase">
                {item.year}
              </div>

              {/* Content Card */}
              <div className="glass-premium p-6 md:p-8 rounded-3xl border border-white/5 relative overflow-hidden">
                {/* Visual Glow flare */}
                <div className={`absolute -top-12 -left-12 w-24 h-24 rounded-full bg-gradient-to-br ${item.color} opacity-[0.03] group-hover:opacity-[0.08] filter blur-[20px] transition-opacity duration-300`} />

                <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                  {/* Icon */}
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 w-fit">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-white tracking-wide">
                      {item.title}
                    </h3>
                    <p className="text-sm font-medium text-cyan-400">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <p className="text-gray-400 leading-relaxed font-light text-sm md:text-base">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
