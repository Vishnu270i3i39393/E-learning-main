import React from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

const Header = ({ isAuth = false, user = {} }) => {
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <header className="w-full bg-[#050816] text-white sticky top-0 z-50 border-b border-white/10 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold tracking-wide">
          E-Learning
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link to="/" className="hover:text-cyan-400 transition-colors">
            Home
          </Link>
          <Link to="/courses" className="hover:text-cyan-400 transition-colors">
            Courses
          </Link>
          <Link to="/premium" className="hover:text-cyan-400 transition-colors flex items-center gap-2">
            <span>Premium</span>
            <span className="text-yellow-400">👑</span>
          </Link>
          <Link to="/lectures" className="hover:text-cyan-400 transition-colors">
            Lecture
          </Link>
          <Link to="/about" className="hover:text-cyan-400 transition-colors">
            About
          </Link>
          <Link to="/contact" className="hover:text-cyan-400 transition-colors">
            Contact
          </Link>

          {isAuth ? (
            <Link
              to="/account"
              className="px-4 py-2 rounded-xl bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition-colors"
            >
              {user?.name ? user.name : "Account"}
            </Link>
          ) : (
            <Link
              to="/login"
              className="px-4 py-2 rounded-xl bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition-colors"
            >
              Login
            </Link>
          )}
        </nav>

        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden px-4 pb-4 border-t border-white/10 bg-[#050816]">
          <div className="flex flex-col gap-4 pt-4 text-sm font-medium">
            <Link to="/" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
            <Link to="/courses" onClick={() => setMenuOpen(false)}>
              Courses
            </Link>
            <Link to="/premium" onClick={() => setMenuOpen(false)} className="flex items-center gap-2">
              <span>Premium</span>
              <span className="text-yellow-400">👑</span>
            </Link>
            <Link to="/lectures" onClick={() => setMenuOpen(false)}>
              Lecture
            </Link>
            <Link to="/about" onClick={() => setMenuOpen(false)}>
              About
            </Link>
            <Link to="/contact" onClick={() => setMenuOpen(false)}>
              Contact
            </Link>

            {isAuth ? (
              <Link to="/account" onClick={() => setMenuOpen(false)}>
                Account
              </Link>
            ) : (
              <Link to="/login" onClick={() => setMenuOpen(false)}>
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;