import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { coursesData } from "../../data/videoLecturesData";
import "./videolectures.css";

// YouTube Embedded Player Component
const YouTubePlayer = ({ videoId, title }) => {
  return (
    <motion.div
      className="youtube-player-wrapper"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
    >
      <div className="player-container">
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
      <div className="player-title">
        <h4>{title}</h4>
      </div>
    </motion.div>
  );
};

// Video Card Component
const VideoCard = ({ video, onSelect, isSelected, courseId }) => {
  const difficultyColors = {
    Beginner: "bg-green-500/20 text-green-300",
    Intermediate: "bg-yellow-500/20 text-yellow-300",
    Advanced: "bg-red-500/20 text-red-300",
  };

  return (
    <motion.div
      className={`video-card ${isSelected ? "active" : ""}`}
      whileHover={{ y: -4 }}
      onClick={() => onSelect(video, courseId)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="video-card-header">
        <div className="video-thumbnail">
          <img
            src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
            alt={video.title}
          />
          <div className="play-button">
            <svg className="w-12 h-12" fill="white" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
        {video.watched && <div className="watched-badge">✓ Watched</div>}
      </div>

      <div className="video-card-content">
        <h4 className="video-title">{video.title}</h4>
        <div className="video-meta">
          <span className="duration">⏱ {video.duration}</span>
          <span className={`difficulty-badge ${difficultyColors[video.difficulty]}`}>
            {video.difficulty}
          </span>
        </div>
        <motion.button
          className="watch-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Watch Now
        </motion.button>
      </div>
    </motion.div>
  );
};

// Playlist Section Component
const PlaylistSection = ({ playlist, onSelectVideo, selectedVideo, courseId }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      className="playlist-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="playlist-header"
        onClick={() => setIsExpanded(!isExpanded)}
        whileHover={{ backgroundColor: "rgba(255,255,255,0.08)" }}
      >
        <div className="playlist-title-info">
          <motion.div
            className="playlist-icon"
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            ▶
          </motion.div>
          <div>
            <h4 className="playlist-title">{playlist.title}</h4>
            <p className="playlist-desc">{playlist.description}</p>
          </div>
        </div>
        <div className="playlist-stats">
          <span className="video-count">{playlist.videos.length} videos</span>
          <span className="duration-badge">{playlist.duration}</span>
        </div>
      </motion.div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            className="playlist-videos"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="videos-grid">
              {playlist.videos.map((video, idx) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  onSelect={onSelectVideo}
                  isSelected={selectedVideo?.id === video.id}
                  courseId={courseId}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// Main Video Lectures Component
export default function VideoLectures() {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDifficulty, setFilterDifficulty] = useState("All");
  const [sortBy, setSortBy] = useState("duration");

  useEffect(() => {
    // Set first course as selected on mount
    if (coursesData.length > 0) {
      setSelectedCourse(coursesData[0].id);
      const firstPlaylist = coursesData[0].playlists[0];
      if (firstPlaylist && firstPlaylist.videos.length > 0) {
        setSelectedVideo(firstPlaylist.videos[0]);
      }
    }
  }, []);

  const currentCourse = coursesData.find((c) => c.id === selectedCourse);

  const filteredPlaylists = currentCourse
    ? currentCourse.playlists.map((playlist) => ({
        ...playlist,
        videos: playlist.videos.filter((video) => {
          const matchesSearch =
            video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            playlist.title.toLowerCase().includes(searchTerm.toLowerCase());
          const matchesDifficulty =
            filterDifficulty === "All" || video.difficulty === filterDifficulty;
          return matchesSearch && matchesDifficulty;
        }),
      }))
    : [];

  const handleVideoSelect = (video, courseId) => {
    setSelectedVideo(video);
  };

  const getNextVideo = () => {
    if (!selectedVideo || !currentCourse) return null;
    for (let playlist of currentCourse.playlists) {
      const videoIndex = playlist.videos.findIndex(
        (v) => v.id === selectedVideo.id
      );
      if (videoIndex !== -1) {
        if (videoIndex < playlist.videos.length - 1) {
          return playlist.videos[videoIndex + 1];
        }
        // Check next playlist
        const playlistIndex = currentCourse.playlists.indexOf(playlist);
        if (playlistIndex < currentCourse.playlists.length - 1) {
          const nextPlaylist = currentCourse.playlists[playlistIndex + 1];
          if (nextPlaylist.videos.length > 0) {
            return nextPlaylist.videos[0];
          }
        }
      }
    }
    return null;
  };

  const totalVideos = filteredPlaylists.reduce(
    (sum, p) => sum + p.videos.length,
    0
  );
  const watchedVideos = currentCourse
    ? currentCourse.playlists.reduce(
        (sum, p) => sum + p.videos.filter((v) => v.watched).length,
        0
      )
    : 0;
  const progressPercentage = currentCourse
    ? Math.round((watchedVideos / currentCourse.playlists.reduce((sum, p) => sum + p.videos.length, 0)) * 100)
    : 0;

  return (
    <div className="video-lectures-container">
      {/* Hero Section */}
      <motion.section
        className="video-lectures-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="hero-content">
          <h1 className="hero-title">📚 Video Lecture Library</h1>
          <p className="hero-subtitle">
            Master programming and technology with curated playlists from industry experts
          </p>
        </div>
      </motion.section>

      {/* Main Content */}
      <div className="video-lectures-main">
        {/* Sidebar - Course Selection */}
        <motion.aside
          className="courses-sidebar"
          initial={{ x: -300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="sidebar-title">📖 Available Courses</h3>
          <div className="courses-list">
            {coursesData.map((course) => (
              <motion.button
                key={course.id}
                className={`course-btn ${selectedCourse === course.id ? "active" : ""}`}
                onClick={() => {
                  setSelectedCourse(course.id);
                  const firstVideo = course.playlists[0]?.videos[0];
                  setSelectedVideo(firstVideo || null);
                }}
                whileHover={{ x: 8 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="course-icon">{course.icon}</span>
                <div className="course-btn-info">
                  <span className="course-name">{course.title}</span>
                  <span className="course-duration">{course.totalHours}h</span>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.aside>

        {/* Main Content Area */}
        <motion.main
          className="video-lectures-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {currentCourse && (
            <>
              {/* Course Header */}
              <motion.div
                className="course-header-section"
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <div className="course-header-content">
                  <div className="course-title-area">
                    <h2 className="course-title">
                      {currentCourse.icon} {currentCourse.title}
                    </h2>
                    <p className="course-desc">{currentCourse.description}</p>
                  </div>
                  <div className="course-stats">
                    <div className="stat-card">
                      <span className="stat-label">Total Hours</span>
                      <span className="stat-value">{currentCourse.totalHours}h</span>
                    </div>
                    <div className="stat-card">
                      <span className="stat-label">Progress</span>
                      <span className="stat-value">{progressPercentage}%</span>
                    </div>
                    <div className="stat-card">
                      <span className="stat-label">Watched</span>
                      <span className="stat-value">
                        {watchedVideos}/{currentCourse.playlists.reduce((sum, p) => sum + p.videos.length, 0)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="progress-section">
                  <div className="progress-info">
                    <span>Course Progress</span>
                    <span>{progressPercentage}%</span>
                  </div>
                  <div className="progress-bar">
                    <motion.div
                      className="progress-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPercentage}%` }}
                      transition={{ duration: 1 }}
                    />
                  </div>
                </div>
              </motion.div>

              {/* Video Player Section */}
              {selectedVideo && (
                <motion.div
                  className="player-section"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <YouTubePlayer
                    videoId={selectedVideo.youtubeId}
                    title={selectedVideo.title}
                  />

                  {/* Video Actions */}
                  <div className="video-actions">
                    <motion.button
                      className="action-btn primary"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      ✓ Mark as Watched
                    </motion.button>
                    <motion.button
                      className="action-btn"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      ❤ Add to Favorites
                    </motion.button>
                    <motion.button
                      className="action-btn"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      📋 Download Notes
                    </motion.button>
                  </div>

                  {/* Next Video Suggestion */}
                  {getNextVideo() && (
                    <motion.div
                      className="next-video-suggestion"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="suggestion-content">
                        <span className="suggestion-label">Next Lecture</span>
                        <p>{getNextVideo().title}</p>
                      </div>
                      <motion.button
                        className="suggestion-btn"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleVideoSelect(getNextVideo(), currentCourse.id)}
                      >
                        Play Next →
                      </motion.button>
                    </motion.div>
                  )}
                </motion.div>
              )}

              {/* Search and Filter Section */}
              <motion.div
                className="filter-section"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <div className="filter-group">
                  <input
                    type="text"
                    placeholder="🔍 Search videos..."
                    className="search-input"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="filter-group">
                  <select
                    className="filter-select"
                    value={filterDifficulty}
                    onChange={(e) => setFilterDifficulty(e.target.value)}
                  >
                    <option value="All">All Levels</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
                <div className="filter-group">
                  <select
                    className="filter-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="duration">Sort by Duration</option>
                    <option value="difficulty">Sort by Difficulty</option>
                    <option value="recent">Most Recent</option>
                  </select>
                </div>
              </motion.div>

              {/* Playlists Section */}
              <motion.section
                className="playlists-section"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.15 }}
              >
                <h3 className="section-title">📺 Video Playlists ({filteredPlaylists.filter(p => p.videos.length > 0).length})</h3>
                <div className="playlists-container">
                  {filteredPlaylists.length > 0 ? (
                    filteredPlaylists.map((playlist) => (
                      playlist.videos.length > 0 && (
                        <PlaylistSection
                          key={playlist.id}
                          playlist={playlist}
                          onSelectVideo={handleVideoSelect}
                          selectedVideo={selectedVideo}
                          courseId={currentCourse.id}
                        />
                      )
                    ))
                  ) : (
                    <motion.div
                      className="no-results"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <p>No videos found matching your criteria</p>
                    </motion.div>
                  )}
                </div>
              </motion.section>

              {/* One-Shot Revision Section */}
              {currentCourse.oneShots.length > 0 && (
                <motion.section
                  className="one-shot-section"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                >
                  <h3 className="section-title">⚡ One-Shot Revision Videos</h3>
                  <div className="oneshots-grid">
                    {currentCourse.oneShots.map((video) => (
                      <motion.div
                        key={video.id}
                        className="oneshot-card"
                        whileHover={{ scale: 1.05 }}
                        onClick={() => setSelectedVideo({ ...video, id: video.id })}
                      >
                        <div className="oneshot-thumbnail">
                          <img
                            src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                            alt={video.title}
                          />
                          <div className="oneshot-badge">Quick Review</div>
                        </div>
                        <div className="oneshot-content">
                          <h4>{video.title}</h4>
                          <p className="oneshot-duration">⏱ {video.duration}</p>
                          <motion.button
                            className="play-btn"
                            whileHover={{ scale: 1.08 }}
                          >
                            ▶ Watch
                          </motion.button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.section>
              )}

              {/* Practice Resources Section */}
              {currentCourse.practice.length > 0 && (
                <motion.section
                  className="practice-section"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.25 }}
                >
                  <h3 className="section-title">💻 Practice & Resources</h3>
                  <div className="practice-grid">
                    {currentCourse.practice.map((resource) => (
                      <motion.a
                        key={resource.id}
                        href={resource.link}
                        className="practice-card"
                        whileHover={{ y: -4 }}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="practice-icon">📝</span>
                        <span className="practice-title">{resource.title}</span>
                        <span className="practice-arrow">→</span>
                      </motion.a>
                    ))}
                  </div>
                </motion.section>
              )}
            </>
          )}
        </motion.main>
      </div>
    </div>
  );
}
