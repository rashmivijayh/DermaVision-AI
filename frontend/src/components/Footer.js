import React from "react";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt
} from "react-icons/fa";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand */}

        <div className="footer-brand">

          <div className="footer-logo">

            🩺

          </div>

          <h2>DermaVision AI</h2>

          <p>
            AI-Powered Skin Disease Detection & Healthcare Platform.
            Helping users with intelligent, fast and reliable skin
            disease analysis.
          </p>

        </div>

        {/* Quick Links */}

        <div className="footer-links">

          <h3>Quick Links</h3>

          <a href="/">Home</a>

          <a href="/skin-check">AI Detection</a>

          <a href="/awareness">Disease Library</a>

          <a href="/about">About</a>

          <a href="/contact">Contact</a>

        </div>

        {/* Resources */}

        <div className="footer-links">

          <h3>Resources</h3>

          <a href="/faq">FAQ</a>

          <a href="/terms">Terms</a>

          <a href="/privacypolicy">Privacy Policy</a>

          <a href="/appointmenthistory">Appointments</a>

        </div>

        {/* Contact */}

        <div className="footer-contact">

          <h3>Contact</h3>

          <p><FaEnvelope /> support@dermavision.ai</p>

          <p><FaPhone /> +91 98765 43210</p>

          <p><FaMapMarkerAlt /> Bengaluru, Karnataka, India</p>

          <div className="footer-social">

            <a href="#"><FaFacebook /></a>

            <a href="#"><FaTwitter /></a>

            <a href="#"><FaInstagram /></a>

            <a href="#"><FaLinkedin /></a>

          </div>

        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} DermaVision AI. All Rights Reserved.
        </p>

        <p>
          This AI prediction is for educational purposes only and should
          not replace professional medical advice.
        </p>

      </div>

    </footer>
  );
};

export default Footer;