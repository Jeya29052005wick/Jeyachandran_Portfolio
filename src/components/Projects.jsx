import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const projectCategories = ['All', 'AI & LLMs', 'Mobile Apps', 'Web UIs'];

const projectsData = [
  {
    title: 'Medical RAG System',
    category: 'AI & LLMs',
    desc: 'An advanced medical Retrieval-Augmented Generation chatbot utilizing vector indexing with FAISS and natural language query resolution powered by the Google Gemini API. Provides reliable, contextually grounded medical responses.',
    tags: ['Python', 'Gemini API', 'RAG', 'FAISS', 'Streamlit'],
    link: 'https://github.com/Jeya29052005wick/Medical-RAG-System',
    gradient: 'from-blue-600 to-cyan-500',
  },
  {
    title: 'Sirius EdTech Mobile App',
    category: 'Mobile Apps',
    desc: 'A premium educational mobile app built with Flutter. Integrates full user authentication via Firebase, secure payment processing through Razorpay, and smart interactive study guides powered by Generative AI.',
    tags: ['Flutter', 'Dart', 'Firebase', 'Razorpay', 'Generative AI'],
    link: 'https://github.com/Jeya29052005wick/Sirius-Edtech-Flutter-App',
    gradient: 'from-purple-600 to-pink-500',
  },
  {
    title: 'Game Store UI',
    category: 'Web UIs',
    desc: 'A gorgeous modern game store application layout inspired by the Epic Games Launcher. Features stunning dark modes, custom glass components, smooth transitions, and responsive grid listing cards.',
    tags: ['React.js', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    link: 'https://github.com/Jeya29052005wick/Game-Store',
    gradient: 'from-teal-600 to-emerald-500',
  },
];

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const filteredProjects = projectsData.filter((project) => {
    if (filter === 'All') return true;
    return project.category === filter;
  });

  return (
    <section id="projects" className="relative py-28 px-6 overflow-hidden bg-[#030014]/40">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
          >
            Featured <span className="text-gradient-purple">Projects</span>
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
            Explore my latest public developments, pushed to GitHub. Click any card to inspect the repository.
          </motion.p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`relative px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 border ${
                filter === cat
                  ? 'text-white border-transparent'
                  : 'text-gray-400 border-white/5 bg-white/5 hover:text-white hover:border-white/10'
              }`}
            >
              {filter === cat && (
                <motion.span
                  layoutId="activeFilterIndicator"
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full -z-10 shadow-[0_0_15px_rgba(168,85,247,0.3)]"
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                />
              )}
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={project.title}
                className="glass-premium rounded-3xl overflow-hidden flex flex-col justify-between group h-full border border-white/5"
              >
                {/* Decorative Header Gradient Box */}
                <div className={`h-32 bg-gradient-to-br ${project.gradient} relative overflow-hidden flex items-end p-6`}>
                  <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px] group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-white/10 filter blur-[15px] group-hover:scale-125 transition-transform duration-500" />
                  <span className="relative z-10 text-xs font-bold uppercase tracking-widest bg-black/40 text-purple-200 border border-white/10 px-3 py-1 rounded-full backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-8 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 font-light leading-relaxed text-sm mb-6">
                      {project.desc}
                    </p>
                  </div>

                  <div>
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-semibold px-2.5 py-1 rounded-md bg-white/5 border border-white/5 text-gray-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action Link */}
                    <div className="flex gap-4">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-grow flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/50 text-white font-semibold py-3 px-4 rounded-xl text-sm transition-all duration-300"
                      >
                        <FiGithub className="w-4 h-4" />
                        Code Repository
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
