export default function ELearningDashboard() {
  const courses = [
    {
      title: 'Python Development',
      lessons: 120,
      level: 'Beginner to Advanced',
      color: 'from-cyan-500 to-blue-600',
    },
    {
      title: 'Java Development',
      lessons: 95,
      level: 'Intermediate',
      color: 'from-orange-500 to-red-500',
    },
    {
      title: 'Web Development',
      lessons: 180,
      level: 'Full Stack',
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Cybersecurity',
      lessons: 80,
      level: 'Advanced',
      color: 'from-green-500 to-emerald-600',
    },
  ];

  const playlists = [
    'React Complete Course',
    'Python Full Course',
    'Cybersecurity Roadmap',
    'Java Masterclass',
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600/30 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/20 blur-3xl rounded-full"></div>

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-white/10 backdrop-blur-xl sticky top-0 z-50 bg-black/40">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          LearnX
        </h1>

        <div className="flex gap-6 text-sm text-gray-300">
          <a href="#">Courses</a>
          <a href="#">Playlists</a>
          <a href="#">Dashboard</a>
          <a href="#">Community</a>
        </div>

        <button className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:scale-105 transition-all duration-300">
          Start Learning
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative px-8 lg:px-16 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="uppercase tracking-[4px] text-cyan-400 mb-4 text-sm">
            Premium E-Learning Platform
          </p>

          <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-6">
            Learn Skills
            <span className="block bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              The Modern Way
            </span>
          </h1>

          <p className="text-gray-400 text-lg max-w-xl mb-8 leading-relaxed">
            Master coding, cybersecurity, AI, web development, and more with premium video playlists, interactive learning paths, and modern dashboard experiences.
          </p>

          <div className="flex gap-4 flex-wrap">
            <button className="px-7 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-105 transition-all duration-300 shadow-lg shadow-cyan-500/30">
              Explore Courses
            </button>

            <button className="px-7 py-3 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-xl hover:bg-white/10 transition-all duration-300">
              Watch Demo
            </button>
          </div>
        </div>

        {/* Video Preview */}
        <div className="relative">
          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-4 shadow-2xl shadow-cyan-500/10">
            <iframe
              className="w-full rounded-2xl h-[300px] lg:h-[400px]"
              src="https://www.youtube.com/embed/rfscVS0vtbw"
              title="YouTube video player"
              allowFullScreen
            ></iframe>

            <div className="mt-4 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-lg">Python Full Course</h3>
                <p className="text-sm text-gray-400">freeCodeCamp</p>
              </div>

              <button className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition-all">
                Continue
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Dashboard */}
      <section className="px-8 lg:px-16 pb-20 grid lg:grid-cols-[260px_1fr_320px] gap-8">
        {/* Sidebar */}
        <aside className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-6 h-fit sticky top-28">
          <h2 className="text-xl font-bold mb-6">Categories</h2>

          <div className="space-y-4">
            {[
              'Python',
              'Java',
              'Web Development',
              'Cybersecurity',
              'Data Science',
              'AI & ML',
            ].map((item, index) => (
              <button
                key={index}
                className="w-full text-left px-4 py-3 rounded-2xl bg-white/5 hover:bg-gradient-to-r hover:from-cyan-500/20 hover:to-purple-500/20 border border-white/10 transition-all duration-300"
              >
                {item}
              </button>
            ))}
          </div>
        </aside>

        {/* Courses Grid */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold">Featured Courses</h2>
              <p className="text-gray-400 mt-2">
                Explore trending technology pathways.
              </p>
            </div>

            <input
              type="text"
              placeholder="Search courses..."
              className="px-5 py-3 rounded-2xl bg-white/5 border border-white/10 outline-none w-64"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {courses.map((course, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 hover:scale-[1.03] transition-all duration-500 shadow-lg hover:shadow-cyan-500/20"
              >
                <div
                  className={`absolute inset-0 opacity-10 bg-gradient-to-br ${course.color}`}
                ></div>

                <div className="relative z-10">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${course.color} mb-6`}
                  ></div>

                  <h3 className="text-2xl font-bold mb-3">{course.title}</h3>

                  <p className="text-gray-400 mb-6">
                    {course.lessons} Lessons • {course.level}
                  </p>

                  <div className="w-full h-2 bg-white/10 rounded-full mb-3 overflow-hidden">
                    <div className="w-2/3 h-full bg-gradient-to-r from-cyan-400 to-purple-500"></div>
                  </div>

                  <div className="flex items-center justify-between mt-6">
                    <span className="text-sm text-gray-400">
                      67% Completed
                    </span>

                    <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 hover:opacity-90 transition-all">
                      Start
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Playlist Sidebar */}
        <aside className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-6 h-fit sticky top-28">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Playlists</h2>
            <span className="text-sm text-cyan-400">Live</span>
          </div>

          <div className="space-y-4">
            {playlists.map((playlist, index) => (
              <div
                key={index}
                className="rounded-2xl border border-white/10 bg-black/30 p-4 hover:bg-white/5 transition-all duration-300 cursor-pointer"
              >
                <div className="flex gap-4 items-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-500"></div>

                  <div>
                    <h3 className="font-semibold">{playlist}</h3>
                    <p className="text-sm text-gray-400 mt-1">
                      24 Videos
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 p-6 text-black font-semibold">
            Upgrade to Premium
          </div>
        </aside>
      </section>
    </div>
  );
}
export default function ELearningDashboard() {