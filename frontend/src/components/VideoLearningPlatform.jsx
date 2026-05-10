import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiPlayCircle,
  FiBookOpen,
  FiClock,
  FiBarChart2,
  FiSearch,
  FiChevronDown,
  FiChevronUp,
  FiTrendingUp,
  FiAward,
  FiMonitor,
  FiShield,
  FiCpu,
  FiCode,
  FiDatabase,
  FiPlay,
  FiYoutube,
  FiCheckCircle,
} from "react-icons/fi";

export default function VideoLearningPlatform() {
  const courses = [
    {
      id: 1,
      title: 'Python Development',
      level: 'Beginner',
      progress: 62,
      duration: '42 Hours',
      lectures: 68,
      icon: FiCode,
      glow: 'from-yellow-400/20 to-orange-500/20',
      border: 'border-yellow-500/30',
      description:
        'Master Python fundamentals, automation, APIs, OOP, and real-world projects.',
      playlists: [
        {
          module: 'Python Basics',
          lectures: [
            {
              title: 'Python Full Course',
              duration: '4h 26m',
              videoId: 'rfscVS0vtbw',
              channel: 'freeCodeCamp',
            },
            {
              title: 'Python for Beginners',
              duration: '11h',
              videoId: '_uQrJ0TkZlc',
              channel: 'Programming with Mosh',
            },
          ],
        },
      ],
      revision: {
        title: 'Python One Shot Revision',
        videoId: 'kqtD5dpn9C8',
      },
      channels: [
        {
          name: 'CodeWithHarry',
          link: 'https://www.youtube.com/@CodeWithHarry',
        },
      ],
    },
    {
      id: 2,
      title: 'Java Development',
      level: 'Intermediate',
      progress: 38,
      duration: '38 Hours',
      lectures: 54,
      icon: FiMonitor,
      glow: 'from-red-500/20 to-orange-500/20',
      border: 'border-red-500/30',
      description:
        'Learn Java programming, DSA, OOP concepts, Spring Boot, and backend systems.',
      playlists: [
        {
          module: 'Core Java',
          lectures: [
            {
              title: 'Java Full Course',
              duration: '12h',
              videoId: 'UmnCZ7-9yDY',
              channel: 'Telusko',
            },
          ],
        },
      ],
      revision: {
        title: 'Java One Shot',
        videoId: 'BGTx91t8q50',
      },
      channels: [
        {
          name: 'Telusko',
          link: 'https://www.youtube.com/@Telusko',
        },
      ],
    },
    {
      id: 3,
      title: 'Web Development',
      level: 'Advanced',
      progress: 81,
      duration: '65 Hours',
      lectures: 102,
      icon: FiMonitor,
      glow: 'from-cyan-500/20 to-blue-500/20',
      border: 'border-cyan-500/30',
      description:
        'Become a full-stack web developer using React, Node.js, MongoDB, and modern tools.',
      playlists: [
        {
          module: 'Frontend Mastery',
          lectures: [
            {
              title: 'Full Stack Web Development',
              duration: '8h',
              videoId: '916GWv2Qs08',
              channel: 'freeCodeCamp',
            },
            {
              title: 'React Crash Course',
              duration: '2h',
              videoId: 'nu_pCVPKzTk',
              channel: 'Traversy Media',
            },
          ],
        },
      ],
      revision: {
        title: 'MERN One Shot',
        videoId: '7CqJlxBYj-M',
      },
      channels: [
        {
          name: 'Traversy Media',
          link: 'https://www.youtube.com/@TraversyMedia',
        },
      ],
    },
    {
      id: 4,
      title: 'Data Science',
      level: 'Intermediate',
      progress: 44,
      duration: '48 Hours',
      lectures: 72,
      icon: FiDatabase,
      glow: 'from-purple-500/20 to-pink-500/20',
      border: 'border-purple-500/30',
      description:
        'Data analysis, visualization, statistics, machine learning, and practical workflows.',
      playlists: [
        {
          module: 'Data Analytics',
          lectures: [
            {
              title: 'Data Science Course',
              duration: '10h',
              videoId: 'ua-CiDNNj30',
              channel: 'freeCodeCamp',
            },
          ],
        },
      ],
      revision: {
        title: 'Data Science Revision',
        videoId: 'LHBE6Q9XlzI',
      },
      channels: [
        {
          name: 'Krish Naik',
          link: 'https://www.youtube.com/@krishnaik06',
        },
      ],
    },
    {
      id: 5,
      title: 'Cybersecurity',
      level: 'Advanced',
      progress: 27,
      duration: '51 Hours',
      lectures: 84,
      icon: FiShield,
      glow: 'from-green-500/20 to-emerald-500/20',
      border: 'border-green-500/30',
      description:
        'Explore ethical hacking, penetration testing, Linux, networking, and security labs.',
      playlists: [
        {
          module: 'Security Essentials',
          lectures: [
            {
              title: 'Ethical Hacking Intro',
              duration: '3h',
              videoId: '3Kq1MIfTWCE',
              channel: 'NetworkChuck',
            },
          ],
        },
      ],
      revision: {
        title: 'Cybersecurity One Shot',
        videoId: 'inWWhr5tnEA',
      },
      channels: [
        {
          name: 'NetworkChuck',
          link: 'https://www.youtube.com/@NetworkChuck',
        },
      ],
    },
    {
      id: 6,
      title: 'Artificial Intelligence & ML',
      level: 'Advanced',
      progress: 73,
      duration: '76 Hours',
      lectures: 118,
      icon: FiCpu,
      glow: 'from-indigo-500/20 to-fuchsia-500/20',
      border: 'border-indigo-500/30',
      description:
        'Build AI systems, neural networks, deep learning pipelines, and ML models.',
      playlists: [
        {
          module: 'AI Foundations',
          lectures: [
            {
              title: 'Neural Networks Explained',
              duration: '19m',
              videoId: 'aircAruvnKk',
              channel: '3Blue1Brown',
            },
          ],
        },
      ],
      revision: {
        title: 'AI/ML One Shot',
        videoId: 'i_LwzRVP7bg',
      },
      channels: [
        {
          name: 'Sentdex',
          link: 'https://www.youtube.com/@sentdex',
        },
      ],
    },
  ];

  const stats = [
    {
      title: 'Total Learners',
      value: '120K+',
      icon: FiTrendingUp,
    },
    {
      title: 'Video Lectures',
      value: '850+',
      icon: FiYoutube,
    },
    {
      title: 'Completion Rate',
      value: '92%',
      icon: FiAward,
    },
  ];

  const [activeCourse, setActiveCourse] = useState(courses[0].id);
  const [activeVideo, setActiveVideo] = useState(
    courses[0].playlists[0].lectures[0]
  );
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState('All');

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch = course.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesTab = tab === 'All' || course.level === tab;

      return matchesSearch && matchesTab;
    });
  }, [search, tab]);

  const handleLecturePlay = (lecture, courseId) => {
    setActiveCourse(courseId);
    setActiveVideo(lecture);
  };

  return (
    <div className="min-h-screen bg-[#050816] text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.15),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.12),transparent_30%)]" />

      <div className="relative z-10 p-4 md:p-8 max-w-[1800px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <p className="text-cyan-400 font-semibold tracking-[0.3em] uppercase text-sm mb-4">
                Premium Learning Dashboard
              </p>

              <h1 className="text-4xl md:text-6xl font-black leading-tight bg-gradient-to-r from-white via-cyan-200 to-purple-400 bg-clip-text text-transparent">
                Video Learning Platform
              </h1>

              <p className="mt-5 text-gray-400 max-w-3xl text-lg leading-relaxed">
                Master modern technologies with curated playlists, immersive video lectures,
                structured pathways, revision modules, and interactive progress tracking.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full lg:w-auto">
              {stats.map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -6 }}
                  className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-5 min-w-[180px] shadow-2xl"
                >
                  <item.icon className="w-8 h-8 text-cyan-400 mb-3" />
                  <h2 className="text-3xl font-bold">{item.value}</h2>
                  <p className="text-gray-400 mt-1">{item.title}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-[320px_1fr] gap-8">
          <motion.aside
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            className="xl:sticky xl:top-6 h-fit backdrop-blur-2xl bg-white/5 border border-white/10 rounded-[32px] p-6 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
          >
            <div className="relative mb-5">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search pathways..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 outline-none focus:border-cyan-500 transition-all"
              />
            </div>

            <div className="flex flex-wrap gap-3 mb-6">
              {['All', 'Beginner', 'Intermediate', 'Advanced'].map((level) => (
                <button
                  key={level}
                  onClick={() => setTab(level)}
                  className={`px-4 py-2 rounded-xl text-sm transition-all ${
                    tab === level
                      ? 'bg-cyan-500 text-black font-bold'
                      : 'bg-white/5 text-gray-300 hover:bg-white/10'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>

            <div className="space-y-4 max-h-[70vh] overflow-auto pr-2 custom-scroll">
              {filteredCourses.map((course) => {
                const Icon = course.icon;
                const isActive = activeCourse === course.id;

                return (
                  <motion.div
                    key={course.id}
                    whileHover={{ scale: 1.02 }}
                    className={`rounded-3xl border ${course.border} bg-gradient-to-br ${course.glow} backdrop-blur-xl overflow-hidden`}
                  >
                    <button
                      onClick={() => setActiveCourse(isActive ? null : course.id)}
                      className="w-full text-left p-5"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex gap-4">
                          <div className="w-14 h-14 rounded-2xl bg-black/30 flex items-center justify-center border border-white/10">
                            <Icon className="w-7 h-7 text-cyan-300" />
                          </div>

                          <div>
                            <h2 className="text-lg font-bold">{course.title}</h2>
                            <p className="text-sm text-gray-300 mt-1 line-clamp-2">
                              {course.description}
                            </p>
                          </div>
                        </div>

                        {isActive ? (
                          <FiChevronUp className="text-cyan-300" />
                        ) : (
                          <FiChevronDown className="text-cyan-300" />
                        )}
                      </div>

                      <div className="grid grid-cols-3 gap-3 mt-5 text-sm text-gray-300">
                        <div>
                          <p className="text-gray-500">Lectures</p>
                          <p className="font-semibold">{course.lectures}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Duration</p>
                          <p className="font-semibold">{course.duration}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Level</p>
                          <p className="font-semibold">{course.level}</p>
                        </div>
                      </div>

                      <div className="mt-5">
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-gray-400">Progress</span>
                          <span className="text-cyan-300 font-semibold">
                            {course.progress}%
                          </span>
                        </div>

                        <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${course.progress}%` }}
                            transition={{ duration: 1 }}
                            className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
                          />
                        </div>
                      </div>
                    </button>

                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4 }}
                          className="overflow-hidden border-t border-white/10"
                        >
                          <div className="p-5 space-y-6">
                            {course.playlists.map((playlist, idx) => (
                              <div key={idx}>
                                <div className="flex items-center gap-3 mb-4">
                                  <FiBookOpen className="text-cyan-300" />
                                  <h3 className="font-semibold text-lg">
                                    {playlist.module}
                                  </h3>
                                </div>

                                <div className="space-y-3">
                                  {playlist.lectures.map((lecture, i) => {
                                    const active =
                                      activeVideo.title === lecture.title;

                                    return (
                                      <motion.button
                                        whileHover={{ x: 5 }}
                                        key={i}
                                        onClick={() =>
                                          handleLecturePlay(lecture, course.id)
                                        }
                                        className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${
                                          active
                                            ? 'bg-cyan-500/20 border-cyan-400'
                                            : 'bg-white/5 border-white/10 hover:bg-white/10'
                                        }`}
                                      >
                                        <div className="flex items-center gap-3 text-left">
                                          <div className="w-10 h-10 rounded-xl bg-black/40 flex items-center justify-center">
                                            <FiPlay className="text-cyan-300" />
                                          </div>

                                          <div>
                                            <h4 className="font-medium text-sm md:text-base">
                                              {lecture.title}
                                            </h4>
                                            <p className="text-xs text-gray-400 mt-1">
                                              {lecture.channel}
                                            </p>
                                          </div>
                                        </div>

                                        <div className="text-right">
                                          <p className="text-sm text-gray-300">
                                            {lecture.duration}
                                          </p>
                                          {active && (
                                            <span className="text-xs text-cyan-300">
                                              Currently Watching
                                            </span>
                                          )}
                                        </div>
                                      </motion.button>
                                    );
                                  })}
                                </div>
                              </div>
                            ))}

                            <div className="bg-black/30 rounded-2xl p-4 border border-white/10">
                              <div className="flex items-center justify-between gap-3 mb-3">
                                <div>
                                  <h3 className="font-semibold text-lg">
                                    One-Shot Revision
                                  </h3>
                                  <p className="text-gray-400 text-sm mt-1">
                                    Quick revision for interviews & exams
                                  </p>
                                </div>

                                <FiCheckCircle className="text-green-400" />
                              </div>

                              <button
                                onClick={() =>
                                  handleLecturePlay(
                                    {
                                      title: course.revision.title,
                                      videoId: course.revision.videoId,
                                      duration: 'Revision',
                                      channel: 'One Shot',
                                    },
                                    course.id
                                  )
                                }
                                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 font-semibold hover:scale-[1.02] transition-all"
                              >
                                Start Revision
                              </button>
                            </div>

                            <div>
                              <h3 className="font-semibold text-lg mb-3">
                                Recommended Channels
                              </h3>

                              <div className="space-y-3">
                                {course.channels.map((channel, idx) => (
                                  <a
                                    key={idx}
                                    href={channel.link}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
                                  >
                                    <div className="flex items-center gap-3">
                                      <FiYoutube className="text-red-500" />
                                      <span>{channel.name}</span>
                                    </div>

                                    <span className="text-cyan-300 text-sm">
                                      Visit
                                    </span>
                                  </a>
                                ))}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </motion.aside>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="sticky top-6 z-20 backdrop-blur-2xl bg-white/5 border border-white/10 rounded-[32px] overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.5)]"
            >
              <div className="relative aspect-video w-full overflow-hidden">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${activeVideo.videoId}`}
                  title={activeVideo.title}
                  allowFullScreen
                />
              </div>

              <div className="p-6">
                <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
                  <div>
                    <p className="text-cyan-300 text-sm uppercase tracking-[0.25em] mb-2">
                      Currently Watching
                    </p>

                    <h2 className="text-3xl font-bold leading-tight">
                      {activeVideo.title}
                    </h2>

                    <div className="flex flex-wrap items-center gap-5 mt-4 text-gray-400">
                      <div className="flex items-center gap-2">
                        <FiClock />
                        <span>{activeVideo.duration}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <FiYoutube className="text-red-500" />
                        <span>{activeVideo.channel}</span>
                      </div>
                    </div>
                  </div>

                  <div className="min-w-[260px]">
                    <div className="flex justify-between mb-2 text-sm">
                      <span className="text-gray-400">Watch Progress</span>
                      <span className="text-cyan-300 font-semibold">78%</span>
                    </div>

                    <div className="h-4 bg-white/10 rounded-full overflow-hidden mb-4">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '78%' }}
                        transition={{ duration: 1.5 }}
                        className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"
                      />
                    </div>

                    <button className="w-full py-3 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 font-semibold hover:scale-[1.02] transition-all shadow-[0_0_30px_rgba(59,130,246,0.4)]">
                      Continue Learning
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="lg:col-span-2 backdrop-blur-2xl bg-white/5 border border-white/10 rounded-[32px] p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">Continue Watching</h2>
                  <span className="text-cyan-300 text-sm">
                    Personalized Feed
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {courses.slice(0, 4).map((course) => {
                    const Icon = course.icon;

                    return (
                      <motion.div
                        key={course.id}
                        whileHover={{ y: -6 }}
                        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 p-5"
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5" />

                        <div className="relative z-10">
                          <div className="flex items-start justify-between gap-4">
                            <div className="w-14 h-14 rounded-2xl bg-black/40 flex items-center justify-center border border-white/10">
                              <Icon className="text-cyan-300" />
                            </div>

                            <div className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-xs font-semibold border border-cyan-500/20">
                              {course.level}
                            </div>
                          </div>

                          <h3 className="text-xl font-bold mt-5">
                            {course.title}
                          </h3>

                          <p className="text-gray-400 text-sm mt-3 line-clamp-2">
                            {course.description}
                          </p>

                          <div className="flex items-center justify-between mt-5 text-sm text-gray-300">
                            <div className="flex items-center gap-2">
                              <FiPlayCircle />
                              <span>{course.lectures} lectures</span>
                            </div>

                            <div className="flex items-center gap-2">
                              <FiClock />
                              <span>{course.duration}</span>
                            </div>
                          </div>

                          <div className="mt-5">
                            <div className="flex justify-between mb-2 text-sm">
                              <span className="text-gray-400">Completed</span>
                              <span className="text-cyan-300">
                                {course.progress}%
                              </span>
                            </div>

                            <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${course.progress}%` }}
                                transition={{ duration: 1 }}
                                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                              />
                            </div>
                          </div>

                          <button
                            onClick={() =>
                              handleLecturePlay(
                                course.playlists[0].lectures[0],
                                course.id
                              )
                            }
                            className="mt-6 w-full py-3 rounded-2xl bg-white/10 border border-white/10 hover:bg-cyan-500 hover:text-black transition-all font-semibold"
                          >
                            Start Learning
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-[32px] p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">
                    Recommended Videos
                  </h2>

                  <FiTrendingUp className="text-cyan-300" />
                </div>

                <div className="space-y-4">
                  {courses.map((course) => (
                    <motion.button
                      key={course.id}
                      whileHover={{ x: 5 }}
                      onClick={() =>
                        handleLecturePlay(
                          course.playlists[0].lectures[0],
                          course.id
                        )
                      }
                      className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-left"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-2xl bg-black/40 flex items-center justify-center border border-white/10">
                          <FiPlayCircle className="text-cyan-300 w-8 h-8" />
                        </div>

                        <div>
                          <h3 className="font-semibold text-sm md:text-base">
                            {course.playlists[0].lectures[0].title}
                          </h3>

                          <p className="text-gray-400 text-sm mt-1">
                            {course.title}
                          </p>

                          <div className="flex items-center gap-2 mt-2 text-xs text-cyan-300">
                            <FiYoutube />
                            <span>
                              {course.playlists[0].lectures[0].channel}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"
            >
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="relative overflow-hidden rounded-3xl bg-white/5 border border-white/10 p-6 backdrop-blur-xl"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5" />

                  <div className="relative z-10 animate-pulse">
                    <div className="h-4 w-24 rounded bg-white/10 mb-4" />
                    <div className="h-8 w-32 rounded bg-white/10 mb-5" />
                    <div className="h-3 w-full rounded bg-white/10 mb-2" />
                    <div className="h-3 w-2/3 rounded bg-white/10" />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      <style>{`
        .custom-scroll::-webkit-scrollbar {
          width: 6px;
        }

        .custom-scroll::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.15);
          border-radius: 999px;
        }
      `}</style>
    </div>
  );
}
