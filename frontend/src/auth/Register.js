import React, { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaUserPlus,
  FaStethoscope,
  FaShieldAlt
} from "react-icons/fa";
import { registerUser } from "../api";
import { registerDemoUser } from "./authHelper";
import "../styles/Auth.css";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/UserProfile";

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const name = formData.name.trim();
    const email = formData.email.trim();
    const password = formData.password;
    const confirmPassword = formData.confirmPassword;

    // 1. Validation
    if (!name) {
      setError("Please enter your full name.");
      return;
    }

    if (!email) {
      setError("Please enter your email address.");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password) {
      setError("Please enter a password.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match. Please verify.");
      return;
    }

    try {
      setLoading(true);

      // Attempt backend register API if active
      try {
        await registerUser({ name, email, password });
      } catch (apiErr) {
        console.warn("Backend register API failed/offline, using demo registration:", apiErr);
      }

      // Register in demo localStorage
      registerDemoUser({ name, email, password });

      // Redirect to login with success message & pre-filled email
      navigate("/login", {
        state: {
          email: email,
          message: "Registration successful! Please log in with your credentials.",
          from: from
        }
      });
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page-wrapper">
      <div className="auth-card">
        {/* Header Branding */}
        <div className="auth-header">
          <div className="auth-badge">
            <FaStethoscope /> DermaVision AI
          </div>
          <h2>Create an Account</h2>
          <p>Register to manage skin condition reports and doctor appointments</p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="auth-alert error">
            <FaShieldAlt /> <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-input-group">
            <label htmlFor="register-name">Full Name</label>
            <div className="input-with-icon">
              <FaUser className="input-icon" />
              <input
                id="register-name"
                type="text"
                placeholder="Dr. / Mr. / Ms. Full Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
            </div>
          </div>

          <div className="auth-input-group">
            <label htmlFor="register-email">Email Address</label>
            <div className="input-with-icon">
              <FaEnvelope className="input-icon" />
              <input
                id="register-email"
                type="email"
                placeholder="name@example.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
              />
            </div>
          </div>

          <div className="auth-input-group">
            <label htmlFor="register-password">Password</label>
            <div className="input-with-icon">
              <FaLock className="input-icon" />
              <input
                id="register-password"
                type="password"
                placeholder="At least 6 characters"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                required
              />
            </div>
          </div>

          <div className="auth-input-group">
            <label htmlFor="register-confirm-password">Confirm Password</label>
            <div className="input-with-icon">
              <FaLock className="input-icon" />
              <input
                id="register-confirm-password"
                type="password"
                placeholder="Re-enter password"
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    confirmPassword: e.target.value
                  })
                }
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="auth-submit-btn"
            disabled={loading}
          >
            <FaUserPlus /> {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        {/* Footer Link */}
        <div className="auth-footer-links">
          <span>Already have an account?</span>
          <Link
            to="/login"
            state={{ from: from }}
            className="auth-switch-link"
          >
            Sign In here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;