import React from "react";
import VideoLearningPlatform from "../components/VideoLearningPlatform";
import { motion } from "framer-motion";
import {
  FiBookOpen,
  FiPlayCircle,
  FiTrendingUp,
  FiAward,
} from "react-icons/fi";

const LecturePage = () => {
  const stats = [
    {
      title: "Courses Available",
      value: "120+",
      icon: <FiBookOpen />,
    },
    {
      title: "Video Lectures",
      value: "850+",
      icon: <FiPlayCircle />,
    },
    {
      title: "Student Success",
      value: "95%",
      icon: <FiTrendingUp />,
    },
    {
      title: "Certifications",
      value: "40+",
      icon: <FiAward />,
    },
  ];

  return (
    <div className="min-h-screen bg-[#050816] text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.15),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.12),transparent_30%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-cyan-400 uppercase tracking-[0.35em] text-sm font-semibold mb-5">
            Premium Video Learning Experience
          </p>

          <h1 className="text-4xl md:text-6xl font-black leading-tight bg-gradient-to-r from-white via-cyan-200 to-purple-400 bg-clip-text text-transparent">
            Master Skills With Interactive Video Lectures
          </h1>

          <p className="max-w-3xl mx-auto mt-6 text-gray-400 text-lg leading-relaxed">
            Explore curated pathways in Web Development, AI, Cybersecurity,
            Data Science, Python, and more with premium-quality embedded
            lectures, playlists, progress tracking, and modern learning tools.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-14"
        >
          {stats.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -6, scale: 1.02 }}
              className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-3xl p-6 shadow-[0_0_30px_rgba(0,0,0,0.3)]"
            >
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-300 text-2xl mb-5">
                {item.icon}
              </div>

              <h2 className="text-4xl font-bold mb-2">{item.value}</h2>
              <p className="text-gray-400">{item.title}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="rounded-[40px] overflow-hidden"
        >
          <VideoLearningPlatform />
        </motion.div>
      </div>
    </div>
  );
};

export default LecturePage;
