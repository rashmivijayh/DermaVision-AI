import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUserCircle,
  FaEnvelope,
  FaCalendarAlt,
  FaHistory,
  FaSignOutAlt,
  FaStethoscope,
  FaCheckCircle
} from "react-icons/fa";
import { getUserProfile } from "../api";
import { getCurrentUser, logoutUser } from "../auth/authHelper";
import "../styles/UserProfile.css";

const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login", { state: { from: "/UserProfile" } });
      return;
    }

    const loadProfile = async () => {
      try {
        setLoading(true);
        // Load initial state from demo localStorage
        const localUser = getCurrentUser();
        if (localUser) {
          setUser(localUser);
        }

        // Try querying backend API if available
        try {
          const res = await getUserProfile();
          const apiUser = res?.data || res?.user || res;
          if (apiUser && apiUser.email) {
            setUser(apiUser);
            localStorage.setItem("user", JSON.stringify(apiUser));
          }
        } catch (apiErr) {
          // Backend is offline/unseeded — smoothly use local user data without logging out
          console.warn("Backend user profile fetch notice, using local demo profile:", apiErr);
        }
      } catch (err) {
        console.error("Profile load error:", err);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [navigate]);

  const handleLogout = () => {
    logoutUser();
    navigate("/login", { replace: true });
  };

  if (loading) {
    return (
      <div className="profile-page-wrapper">
        <div className="profile-loading-card">
          <div className="spinner"></div>
          <p>Loading your profile...</p>
        </div>
      </div>
    );
  }

  const displayName = user?.name || "Patient / User";
  const displayEmail = user?.email || "user@dermavision.ai";

  return (
    <div className="profile-page-wrapper">
      <div className="profile-container">
        {/* Profile Card */}
        <div className="profile-card">
          <div className="profile-card-header">
            <div className="profile-avatar-wrap">
              <FaUserCircle className="profile-avatar-icon" />
            </div>
            <div className="profile-identity">
              <span className="profile-badge">
                <FaCheckCircle /> Verified Member
              </span>
              <h2>{displayName}</h2>
              <p className="profile-email">
                <FaEnvelope className="icon" /> {displayEmail}
              </p>
            </div>
          </div>

          <div className="profile-quick-stats">
            <div
              className="quick-stat-box"
              onClick={() => navigate("/appointmenthistory")}
            >
              <FaCalendarAlt className="box-icon" />
              <div>
                <h4>Appointments</h4>
                <p>View scheduled visits</p>
              </div>
            </div>

            <div
              className="quick-stat-box"
              onClick={() => navigate("/History")}
            >
              <FaHistory className="box-icon" />
              <div>
                <h4>Prediction History</h4>
                <p>AI diagnosis records</p>
              </div>
            </div>

            <div
              className="quick-stat-box"
              onClick={() => navigate("/skin-check")}
            >
              <FaStethoscope className="box-icon" />
              <div>
                <h4>AI Skin Check</h4>
                <p>Analyze new skin scan</p>
              </div>
            </div>
          </div>

          <div className="profile-actions-bar">
            <button
              onClick={() => navigate("/AppointmentPage")}
              className="btn-find-doctor"
            >
              <FaCalendarAlt /> Book New Appointment
            </button>

            <button onClick={handleLogout} className="btn-profile-logout">
              <FaSignOutAlt /> Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;