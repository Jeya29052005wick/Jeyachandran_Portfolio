import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiBookOpen, FiCode, FiCpu } from 'react-icons/fi';

const stats = [
  {
    icon: <FiBookOpen className="w-6 h-6 text-purple-400" />,
    value: '3rd Year',
    label: 'B.Tech IT Student',
    desc: 'PSNA College of Eng & Tech',
  },
  {
    icon: <FiCode className="w-6 h-6 text-cyan-400" />,
    value: '15+',
    label: 'Technologies Learned',
    desc: 'Flutter, React, Node, SQL',
  },
  {
    icon: <FiCpu className="w-6 h-6 text-pink-400" />,
    value: 'AI Integrations',
    label: 'Smart System Architect',
    desc: 'FAISS, RAG, LLM Models',
  },
  {
    icon: <FiAward className="w-6 h-6 text-green-400" />,
    value: '3+',
    label: 'Core Projects',
    desc: 'Deployed on GitHub',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
          >
            About <span className="text-gradient-purple">Me</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full"
          />
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Biography */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-semibold text-white">
              Designing Future-Ready Software and Intelligent Apps
            </h3>
            
            <p className="text-gray-300 leading-relaxed text-lg font-light">
              I am a highly driven Software Engineer currently pursuing my 3rd year in{' '}
              <span className="text-white font-medium">B.Tech Information Technology</span> at{' '}
              <span className="text-white font-medium">PSNA College of Engineering and Technology</span>. 
              My technical journey is focused on solving complex challenges by blending solid engineering 
              practices with intelligent, interactive interfaces.
            </p>

            <p className="text-gray-300 leading-relaxed text-lg font-light">
              Whether building fluid cross-platform mobile apps with Flutter, creating scalable 
              and robust full-stack applications, or building custom Retrieval-Augmented Generation (RAG) 
              systems, I love creating clean, efficient, and beautifully designed user experiences.
            </p>

            <div className="pt-4 flex flex-wrap gap-4">
              <a
                href="#skills"
                className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500 text-sm font-semibold tracking-wide hover:scale-105 transition-all duration-300"
              >
                View Skill Stack
              </a>
              <a
                href="#contact"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600/30 to-cyan-500/30 hover:from-purple-600/50 hover:to-cyan-500/50 border border-purple-500/20 text-sm font-semibold tracking-wide hover:scale-105 transition-all duration-300"
              >
                Let's Talk
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Stats Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 grid sm:grid-cols-2 gap-6"
          >
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="glass-premium p-6 rounded-2xl border border-white/5 flex flex-col justify-between min-h-[160px] group hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 group-hover:border-purple-500/30 transition-colors duration-300">
                    {stat.icon}
                  </div>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-white mb-1 tracking-tight">
                    {stat.value}
                  </h4>
                  <p className="text-sm font-semibold text-gray-300 mb-0.5">
                    {stat.label}
                  </p>
                  <p className="text-xs text-gray-400 leading-normal">
                    {stat.desc}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
