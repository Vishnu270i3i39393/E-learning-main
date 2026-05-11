import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { server } from "../../main";
import { UserData } from "../../context/UserContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FaCrown,
  FaStar,
  FaClock,
  FaUsers,
  FaPlay,
  FaCheckCircle,
  FaDownload,
  FaCertificate,
  FaShieldAlt,
  FaInfinity,
  FaLock,
  FaUnlock,
} from "react-icons/fa";
import "./premium.css";

const Premium = () => {
  const [premiumCourses, setPremiumCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successTitle, setSuccessTitle] = useState("");
  const { user } = UserData();
  const navigate = useNavigate();

  useEffect(() => {
    fetchPremiumCourses();
  }, []);

  const fetchPremiumCourses = async () => {
    try {
      const { data } = await axios.get(`${server}/api/premium`);
      setPremiumCourses(data.courses);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load premium courses");
    } finally {
      setLoading(false);
    }
  };

  const handleExploreMorePremium = async () => {
    try {
      const { data } = await axios.post(`${server}/api/premium/external-checkout`);

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || "YOUR_RAZORPAY_KEY_ID",
        amount: data.order.amount,
        currency: data.order.currency,
        name: "E-Learning Platform",
        description: "Explore More Premium Content",
        order_id: data.order.id,
        handler: async function (response) {
          try {
            await axios.post(`${server}/api/premium/external-verification`, {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            toast.success("Payment successful! Redirecting...");
            window.location.href = "https://note-nest-brown.vercel.app/";
          } catch (error) {
            toast.error("Verification failed. Please try again.");
          }
        },
        prefill: {
          name: user?.name || "",
          email: user?.email || "",
        },
        theme: {
          color: "#7c3aed",
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error("Premium checkout error:", error);
      toast.error("Failed to initiate premium checkout");
    }
  };

  const handleBuyNow = async (course) => {
    if (!user) {
      toast.error("Please login to purchase");
      navigate("/login");
      return;
    }

    try {
      const { data } = await axios.post(
        `${server}/api/premium/checkout/${course._id}`,
        {},
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || "YOUR_RAZORPAY_KEY_ID", // Replace with your Razorpay key
        amount: data.order.amount,
        currency: data.order.currency,
        name: "E-Learning Platform",
        description: `Purchase ${data.course.title}`,
        order_id: data.order.id,
        handler: async function (response) {
          try {
            await axios.post(
              `${server}/api/premium/verification/${course._id}`,
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              },
              {
                headers: {
                  token: localStorage.getItem("token"),
                },
              }
            );
                toast.success("Premium access unlocked successfully!");
            setSuccessTitle(course.title);
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 2800);
            navigate(`/${user._id}/dashboard`);
            // Refresh the page to show updated enrollment status
            window.location.reload();
          } catch (error) {
            toast.error("Payment verification failed");
          }
        },
        prefill: {
          name: user.name,
          email: user.email,
        },
        theme: {
          color: "#7c3aed",
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error("Buy premium course error:", error);
      toast.error("Failed to initiate payment");
    }
  };

  const PremiumCourseCard = ({ course }) => {
    const isEnrolled = user?.enrolledCourses?.includes(course._id);

    return (
      <motion.div
        className="premium-course-card"
        whileHover={{ y: -10, scale: 1.02 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="course-image-container">
          <img src={`${server}/${course.image}`} alt={course.title} />
          <div className="premium-overlay">
            <FaCrown className="premium-icon" />
            <span>PREMIUM</span>
          </div>
          <div className="rating-badge">
            <FaStar className="star-icon" />
            <span>4.8</span>
          </div>
        </div>

        <div className="course-content">
          <h3 className="course-title">{course.title}</h3>
          <p className="course-description">{course.description}</p>

          <div className="course-meta">
            <div className="meta-item">
              <FaClock />
              <span>{course.duration} hours</span>
            </div>
            <div className="meta-item">
              <FaUsers />
              <span>Advanced</span>
            </div>
          </div>

          <div className="course-features">
            <div className="feature">
              <FaDownload />
              <span>Downloadable Resources</span>
            </div>
            <div className="feature">
              <FaCertificate />
              <span>Premium Notes</span>
            </div>
            <div className="feature">
              <FaShieldAlt />
              <span>Instant Unlock</span>
            </div>
          </div>

          <div className={`status-chip ${isEnrolled ? "unlocked" : "locked"}`}>
            {isEnrolled ? <FaUnlock /> : <FaLock />}
            <span>{isEnrolled ? "Unlocked" : "Locked"}</span>
          </div>

          <div className="pricing-section">
            <div className="price">
              <span className="currency">₹</span>
              <span className="amount">1</span>
            </div>
            <span className="convenience-badge">Convenience Fee</span>
          </div>

          {isEnrolled && course.resourceLink && (
            <a
              href={course.resourceLink}
              target="_blank"
              rel="noreferrer"
              className="resource-link"
            >
              Visit Resource
            </a>
          )}

          {isEnrolled ? (
            <motion.button
              className="enrolled-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate(`/course/study/${course._id}`)}
            >
              <FaCheckCircle /> Enrolled - Access Now
            </motion.button>
          ) : (
            <motion.button
              className="buy-now-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleBuyNow(course)}
            >
              <FaCrown /> Unlock Now
            </motion.button>
          )}
        </div>
      </motion.div>
    );
  };

  const benefits = [
    {
      icon: <FaCertificate />,
      title: "Industry-Recognized Certificates",
      description: "Get certified and showcase your skills to employers",
    },
    {
      icon: <FaInfinity />,
      title: "Lifetime Access",
      description: "Learn at your own pace with unlimited access",
    },
    {
      icon: <FaDownload />,
      title: "Downloadable Resources",
      description: "Access code files, projects, and study materials",
    },
    {
      icon: <FaShieldAlt />,
      title: "Premium Support",
      description: "Get help from instructors and community experts",
    },
  ];

  if (loading) {
    return (
      <div className="premium-loading">
        <div className="loading-spinner"></div>
        <p>Loading premium courses...</p>
      </div>
    );
  }

  return (
    <div className="premium-container">
      {/* Hero Section */}
      {showSuccess && (
        <motion.div
          className="success-popup"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          <FaCheckCircle className="success-icon" />
          <div>
            <p>{successTitle} unlocked!</p>
            <small>Your premium resource is now available in Dashboard.</small>
          </div>
        </motion.div>
      )}

      <motion.section
        className="premium-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="hero-content">
          <motion.div
            className="hero-badge"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <FaCrown />
            Premium Learning Experience
          </motion.div>
          <motion.h1
            className="hero-title"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Unlock Premium Access with
            <span className="gradient-text"> Just ₹1</span>
          </motion.h1>
          <motion.p
            className="hero-subtitle"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            Get instant access to premium notes, resources, and exclusive content.
            Pay a small convenience fee and unlock your learning potential today!
          </motion.p>
        </div>
      </motion.section>

      {/* Benefits Section */}
      <motion.section
        className="benefits-section"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2>Why Choose Premium?</h2>
        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              className="benefit-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="benefit-icon">{benefit.icon}</div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Courses Section */}
      <motion.section
        className="courses-section"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="section-header">
          <h2>Premium Courses</h2>
          <p>Choose from our curated selection of advanced courses</p>
        </div>

        {premiumCourses.length > 0 ? (
          <div className="courses-grid">
            {premiumCourses.map((course) => (
              <PremiumCourseCard key={course._id} course={course} />
            ))}
          </div>
        ) : (
          <div className="no-courses">
            <FaCrown className="no-courses-icon" />
            <h3>No Premium Courses Available</h3>
            <p>We're working on adding more premium content. Stay tuned!</p>
          </div>
        )}
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="cta-section"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="cta-content">
          <h2>Ready to Unlock Premium Access?</h2>
          <p>Pay just ₹1 as a convenience fee and get instant access to premium notes, resources, and exclusive content.</p>
          <motion.button
            className="cta-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleExploreMorePremium}
          >
            <FaCrown /> Explore More Premium Content
          </motion.button>
        </div>
      </motion.section>
    </div>
  );
};

export default Premium;