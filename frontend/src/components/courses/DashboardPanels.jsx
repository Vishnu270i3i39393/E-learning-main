import React from 'react';
import { motion } from 'framer-motion';
import { FiActivity, FiAward, FiCalendar, FiTrendingUp } from 'react-icons/fi';

const DashboardPanels = ({ userProgress, dailyChallenge, upcomingEvents, trendingTech }) => {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-[2rem] border border-white/10 bg-slate-950/95 p-6 shadow-2xl shadow-slate-950/20"
      >
        <div className="mb-5 flex items-center gap-3 text-slate-100">
          <FiActivity size={22} className="text-cyan-400" />
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Your Progress</p>
            <h3 className="text-xl font-semibold text-white">Skill momentum</h3>
          </div>
        </div>
        <div className="space-y-4">
          {userProgress.map((prog) => (
            <div key={prog.course} className="rounded-3xl border border-white/10 bg-slate-900/80 p-4">
              <div className="flex items-center justify-between gap-4 mb-3">
                <p className="text-sm text-slate-300">{prog.course}</p>
                <p className="text-sm font-semibold text-white">{prog.percentage}%</p>
              </div>
              <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                <div style={{ width: `${prog.percentage}%` }} className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400" />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.05 }}
        className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-indigo-900 via-slate-950 to-slate-900 p-6 shadow-2xl shadow-indigo-500/10"
      >
        <div className="mb-5 flex items-center gap-3 text-white">
          <FiAward size={22} className="text-cyan-400" />
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Daily Challenge</p>
            <h3 className="text-xl font-semibold">Stay sharp</h3>
          </div>
        </div>
        <p className="text-slate-300 mb-5">{dailyChallenge.title}</p>
        <p className="text-sm text-slate-400 mb-6">{dailyChallenge.description}</p>
        <button className="inline-flex items-center justify-center rounded-full bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15 transition">
          Start Challenge
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="rounded-[2rem] border border-white/10 bg-slate-950/95 p-6 shadow-2xl shadow-slate-950/20"
      >
        <div className="mb-5 flex items-center gap-3 text-slate-100">
          <FiCalendar size={22} className="text-sky-400" />
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Upcoming Events</p>
            <h3 className="text-xl font-semibold text-white">Stay in the loop</h3>
          </div>
        </div>
        <div className="space-y-4">
          {upcomingEvents.map((event) => (
            <div key={event.title} className="rounded-3xl border border-white/10 bg-slate-900/80 p-4">
              <p className="text-sm font-semibold text-white">{event.title}</p>
              <p className="text-xs text-slate-500">{event.date} � {event.platform}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default DashboardPanels;
