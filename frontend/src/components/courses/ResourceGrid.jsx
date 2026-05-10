import React from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink } from 'react-icons/fi';

const ResourceGrid = ({ resources }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className="rounded-[2rem] border border-white/10 bg-slate-950/95 p-6 shadow-2xl shadow-slate-950/20"
    >
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Resources</p>
          <h2 className="text-2xl font-semibold text-white">Recommended learning platforms</h2>
        </div>
        <span className="rounded-full bg-slate-900/80 px-4 py-2 text-sm text-slate-300">15+ Resources</span>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {resources.map((resource) => (
          <a
            key={resource.name}
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-[1.75rem] border border-white/10 bg-slate-900/80 p-5 transition hover:border-cyan-400/30 hover:bg-slate-900"
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-500 to-blue-500 text-white text-xl shadow-lg shadow-cyan-500/10">
                {resource.icon}
              </div>
              <FiExternalLink className="text-slate-400 transition group-hover:text-cyan-300" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">{resource.name}</h3>
            <p className="text-sm leading-6 text-slate-400">{resource.description}</p>
          </a>
        ))}
      </div>
    </motion.div>
  );
};

export default ResourceGrid;
