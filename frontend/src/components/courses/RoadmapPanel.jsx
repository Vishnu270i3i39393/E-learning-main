import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiChevronDown, FiLock, FiCheckCircle } from 'react-icons/fi';

const RoadmapPanel = ({ pathway }) => {
  const [expandedStep, setExpandedStep] = useState(0);
  const roadmap = pathway.roadmap || [];
  const unlockedCount = roadmap.filter((step) => !step.locked).length;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-white/10 bg-slate-950/95 p-5 shadow-xl shadow-slate-950/20">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Roadmap</p>
            <h3 className="text-2xl font-semibold text-white">{pathway.title} Pathway</h3>
          </div>
          <div className="rounded-full bg-slate-900/80 px-4 py-2 text-sm text-slate-300">{unlockedCount}/{roadmap.length} unlocked</div>
        </div>
        <div className="space-y-4">
          {roadmap.map((step, index) => {
            const isOpen = expandedStep === index;
            return (
              <motion.div
                key={step.title}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: index * 0.03 }}
                className="group rounded-3xl border border-white/10 bg-slate-900/80 p-4"
              >
                <button
                  type="button"
                  onClick={() => setExpandedStep(isOpen ? null : index)}
                  className="w-full text-left"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-3xl ${step.locked ? 'bg-slate-800 text-slate-400' : 'bg-gradient-to-br from-cyan-400 to-blue-500 text-slate-950'}`}>
                        {index + 1}
                      </div>
                      <div>
                        <p className="text-lg font-semibold text-white">{step.title}</p>
                        <p className="text-sm text-slate-400">{step.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-400">
                      {step.locked ? <FiLock /> : <FiCheckCircle className="text-emerald-400" />}
                      <FiChevronDown className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </div>
                  </div>
                </button>
                {isOpen && (
                  <div className="mt-4 rounded-3xl bg-slate-950/90 p-4 border border-white/10">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Topics covered</p>
                        <ul className="mt-3 space-y-2 text-sm text-slate-300">
                          {step.topics.map((topic) => (
                            <li key={topic} className="rounded-2xl bg-white/5 px-3 py-2">{topic}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Resources</p>
                        <div className="mt-3 space-y-2">
                          {step.resources.length > 0 ? (
                            step.resources.map((resource) => (
                              <a
                                key={resource.name}
                                href={resource.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block rounded-2xl border border-slate-800 bg-slate-900/90 px-3 py-2 text-sm text-cyan-300 hover:bg-slate-800 transition"
                              >
                                {resource.name}
                              </a>
                            ))
                          ) : (
                            <p className="text-sm text-slate-500">More resources unlock as you progress.</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default RoadmapPanel;
