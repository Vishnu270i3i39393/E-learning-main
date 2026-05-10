import React, { useEffect, useState } from "react";
import "./dashbord.css";
import { CourseData } from "../../context/CourseContext";
import axios from "axios";
import { server } from "../../main";
import toast from "react-hot-toast";
import { UserData } from "../../context/UserContext";
import { motion } from "framer-motion";
import { FaCrown, FaPlay, FaClock, FaCheckCircle, FaLock, FaUnlock, FaExternalLinkAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import CourseCard from "../../components/coursecard/CourseCard";

const Dashbord = ({ user }) => {
  const { courses, stats, mycourse } = CourseData();
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEnrolledCourses();
  }, []);

  const fetchEnrolledCourses = async () => {
    try {
      const { data } = await axios.get(`${server}/api/courses`, {
        headers: {
          token: localStorage.getItem("token"),
        },
      });
      // Filter enrolled courses (assuming user.enrolledCourses is available)
      const enrolled = data.courses.filter(course => user?.enrolledCourses?.includes(course._id));
      setEnrolledCourses(enrolled);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const EnrolledCourseCard = ({ course }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
      fetchProgress(course._id);
    }, [course._id]);

    const fetchProgress = async (courseId) => {
      try {
        const { data } = await axios.get(`${server}/api/progress?course=${courseId}`, {
          headers: {
            token: localStorage.getItem("token"),
          },
        });
        setProgress(data.courseProgressPercentage || 0);
      } catch (error) {
        console.error(error);
      }
    };

    return (
      <motion.div
        className="enrolled-course-card"
        whileHover={{ y: -5 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="course-image">
          <img src={`${server}/${course.image}`} alt={course.title} />
          <div className="premium-badge">
            <FaCrown className="crown-icon" />
            Premium
          </div>
        </div>
        <div className="course-info">
          <h3>{course.title}</h3>
          <p>{course.description}</p>
          <div className="course-meta">
            <span><FaClock /> {course.duration} hours</span>
            <span><FaCheckCircle /> {Math.round(progress)}% Complete</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
          {course.resourceLink && (
            <a
              className="dashboard-resource-link"
              href={course.resourceLink}
              target="_blank"
              rel="noreferrer"
            >
              <FaExternalLinkAlt /> View Resource
            </a>
          )}
          <motion.button
            className="continue-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(`/course/study/${course._id}`)}
          >
            <FaPlay /> Access Resources
          </motion.button>
        </div>
      </motion.div>
    );
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <motion.div
        className="dashboard-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>Welcome back, {user?.name}!</h1>
        <p>Access your premium resources and continue learning</p>
      </motion.div>

      <motion.section
        className="enrolled-courses-section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <h2>Your Premium Resources</h2>
        {enrolledCourses.length > 0 ? (
          <div className="enrolled-courses-grid">
            {enrolledCourses.map((course) => (
              <EnrolledCourseCard key={course._id} course={course} />
            ))}
          </div>
        ) : (
          <div className="no-courses">
            <FaCrown className="no-courses-icon" />
            <h3>No Premium Resources Yet</h3>
            <p>Unlock premium notes and resources with just ₹1 convenience fee!</p>
            <motion.button
              className="explore-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/premium')}
            >
              Explore Premium
            </motion.button>
          </div>
        )}
      </motion.section>

      {/* Existing dashboard content */}
      <div className="dashboard-main">
        <div className="dashboard-stats">
          <div className="stat-card">
            <p>Total Courses</p>
            <p>{stats.totalCourses}</p>
          </div>
          <div className="stat-card">
            <p>Total Lectures</p>
            <p>{stats.totalLectures}</p>
          </div>
          <div className="stat-card">
            <p>Completed Lectures</p>
            <p>{stats.completedLectures}</p>
          </div>
        </div>

        <div className="dashboard-courses">
          <h2>All Enrolled Courses</h2>
          <div className="dashboard-content">
            {mycourse && mycourse.length > 0 ? (
              mycourse.map((e) => <CourseCard key={e._id} course={e} />)
            ) : (
              <p>No course Enrolled Yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashbord;
