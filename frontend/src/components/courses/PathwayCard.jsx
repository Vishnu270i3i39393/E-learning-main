import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FiArrowRight, FiLock, FiCheckCircle } from 'react-icons/fi';

const PathwayCard = ({ pathway, progress, onSelect, active }) => {
  const navigate = useNavigate();
  return (
    <motion.button
      whileHover={{ y: -8, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      onClick={() => onSelect ? onSelect(pathway.id) : navigate(`/courses/${pathway.id}`)}
      className={`group relative block text-left overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/20 transition-all duration-300 ${active ? 'ring-2 ring-cyan-400/50 bg-slate-900/90' : 'hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-slate-900/80'}`}
    >
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-r from-cyan-500/20 via-slate-950/0 to-blue-500/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative z-10 flex items-start justify-between gap-4 mb-5">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Pathway</p>
          <h3 className="mt-3 text-2xl font-semibold text-white">{pathway.title}</h3>
          <p className="mt-2 text-sm text-slate-400">{pathway.level}</p>
        </div>
        <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br ${pathway.accent} text-white text-2xl shadow-lg shadow-cyan-500/15">
          {pathway.title.split(' ').map((w) => w[0]).slice(0, 2).join('')}
        </div>
      </div>
      <p className="text-slate-300 mb-5 leading-7">{pathway.description}</p>
      <div className="mb-5 rounded-3xl bg-slate-950/75 p-4 border border-white/5">
        <div className="flex items-center justify-between text-sm text-slate-400 mb-2">
          <span>Completion</span>
          <span>{progress}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-800">
          <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      </div>
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm text-slate-400">
          {pathway.completion >= 100 ? <FiCheckCircle className="text-emerald-400" /> : <FiLock className="text-slate-400" />}
          <span>{pathway.completion >= 100 ? 'Completed' : 'In progress'}</span>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm text-white transition duration-300 group-hover:bg-cyan-500/15">
          View Roadmap <FiArrowRight />
        </div>
      </div>
    </motion.button>
  );
};

export default PathwayCard;
