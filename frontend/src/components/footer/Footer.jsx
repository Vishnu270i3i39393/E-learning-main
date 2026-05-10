import React from "react";
import "./footer.css";
import {
  AiFillFacebook,
  AiFillTwitterSquare,
  AiFillInstagram,
} from "react-icons/ai";

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-white/10">
      <div className="footer-content">
        <p className="text-slate-400">
          &copy; 2024 Your E-Learning Platform. All rights reserved. <br /> Made
          with ❤️ <a href="" className="text-cyan-400 hover:text-cyan-300">Vishnu and Team</a>
        </p>
        <div className="social-links">
          <a href="" className="text-slate-400 hover:text-white transition">
            <AiFillFacebook />
          </a>
          <a href="" className="text-slate-400 hover:text-white transition">
            <AiFillTwitterSquare />
          </a>
          <a href="" className="text-slate-400 hover:text-white transition">
            <AiFillInstagram />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
