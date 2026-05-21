import React from 'react';
import { motion } from 'framer-motion';
import { FiSmartphone, FiCpu, FiDatabase, FiLayers } from 'react-icons/fi';

const skillCategories = [
  {
    title: 'Mobile Engineering',
    icon: <FiSmartphone className="w-6 h-6 text-purple-400" />,
    skills: ['Flutter', 'Dart', 'Mobile Architecture', 'State Management'],
    glow: 'rgba(168, 85, 247, 0.15)',
  },
  {
    title: 'Intelligent Systems (AI)',
    icon: <FiCpu className="w-6 h-6 text-cyan-400" />,
    skills: ['AI/LLM Integration', 'Gemini API', 'RAG Architectures', 'FAISS Vector Search', 'Python'],
    glow: 'rgba(6, 182, 212, 0.15)',
  },
  {
    title: 'Full-Stack Development',
    icon: <FiDatabase className="w-6 h-6 text-pink-400" />,
    skills: ['React.js', 'Node.js', 'Express', 'Firebase', 'MongoDB', 'MySQL', 'Java'],
    glow: 'rgba(236, 72, 153, 0.15)',
  },
  {
    title: 'Platforms & Media',
    icon: <FiLayers className="w-6 h-6 text-green-400" />,
    skills: ['Unity Engine', 'Blender', 'Git / GitHub', 'Vercel', 'Render'],
    glow: 'rgba(74, 222, 128, 0.15)',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
          >
            My Tech <span className="text-gradient-purple">Stack</span>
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
            className="text-gray-400 max-w-xl mx-auto mt-4 font-light"
          >
            A curated list of frameworks, databases, libraries, and languages I use to build scalable products.
          </motion.p>
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className="glass-premium p-8 rounded-3xl relative overflow-hidden group border border-white/5"
              style={{
                boxShadow: `0 10px 30px -10px ${category.glow}`,
              }}
            >
              {/* Background gradient flare */}
              <div 
                className="absolute -top-24 -right-24 w-48 h-48 rounded-full filter blur-[60px] opacity-20 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none"
                style={{ background: category.glow }}
              />

              {/* Title & Icon Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-white/5 rounded-2xl border border-white/10 group-hover:border-purple-500/25 transition-colors duration-300">
                  {category.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white tracking-wide">
                  {category.title}
                </h3>
              </div>

              {/* Badges Container */}
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-4 py-2 text-sm rounded-xl font-medium tracking-wide bg-white/5 border border-white/5 hover:border-purple-500/30 text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
