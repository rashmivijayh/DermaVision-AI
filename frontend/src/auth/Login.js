import React, { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaSignInAlt,
  FaStethoscope,
  FaShieldAlt,
  FaCheckCircle,
  FaInfoCircle
} from "react-icons/fa";
import { loginUser } from "../api";
import { loginDemoUser, initDemoUsers } from "./authHelper";
import "../styles/Auth.css";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  // Destination path to return to after login (e.g. /AppointmentPage or /clinics/:id)
  const from = location.state?.from || "/UserProfile";

  useEffect(() => {
    initDemoUsers();
    if (location.state?.message) {
      setSuccessMsg(location.state.message);
    }
    if (location.state?.email) {
      setFormData((prev) => ({ ...prev, email: location.state.email }));
    }
  }, [location]);

  const handleFillDemo = () => {
    setFormData({
      email: "demo@dermavision.ai",
      password: "password123"
    });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    const email = formData.email.trim();
    const password = formData.password;

    if (!email) {
      setError("Please enter your email address.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    try {
      setLoading(true);

      // Attempt backend API first if available
      try {
        const res = await loginUser({ email, password });
        if (res?.token && res?.user) {
          localStorage.setItem("token", res.token);
          localStorage.setItem("user", JSON.stringify(res.user));
          navigate(from, { replace: true });
          return;
        }
      } catch (apiErr) {
        console.warn("Backend login API unavailable/failed, using demo storage:", apiErr);
      }

      // Fallback to local demo authentication
      const result = loginDemoUser({ email, password });
      if (result?.token) {
        navigate(from, { replace: true });
      }
    } catch (err) {
      setError(err.message || "Invalid email or password. Please try again.");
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
          <h2>Welcome Back</h2>
          <p>Sign in to access skin health reports and book appointments</p>
        </div>

        {/* Success Alert (e.g. after Registration) */}
        {successMsg && (
          <div className="auth-alert success">
            <FaCheckCircle /> <span>{successMsg}</span>
          </div>
        )}

        {/* Error Alert */}
        {error && (
          <div className="auth-alert error">
            <FaShieldAlt /> <span>{error}</span>
          </div>
        )}

        {/* Demo Credentials Quick-Fill Banner */}
        <div className="demo-credentials-banner" onClick={handleFillDemo}>
          <div className="demo-badge">
            <FaInfoCircle /> Demo Login Available
          </div>
          <p className="demo-text">
            Click here to auto-fill demo account (<strong>demo@dermavision.ai</strong>)
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-input-group">
            <label htmlFor="login-email">Email Address</label>
            <div className="input-with-icon">
              <FaEnvelope className="input-icon" />
              <input
                id="login-email"
                type="email"
                placeholder="name@example.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="auth-input-group">
            <label htmlFor="login-password">Password</label>
            <div className="input-with-icon">
              <FaLock className="input-icon" />
              <input
                id="login-password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                autoComplete="current-password"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="auth-submit-btn"
            disabled={loading}
          >
            <FaSignInAlt /> {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {/* Footer Link */}
        <div className="auth-footer-links">
          <span>Don't have an account?</span>
          <Link
            to="/register"
            state={{ from: from }}
            className="auth-switch-link"
          >
            Create an Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;