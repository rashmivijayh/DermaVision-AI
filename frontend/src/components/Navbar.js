import React, { useState, useEffect, useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaBell, FaCheckDouble } from "react-icons/fa";
import { FaPassport } from "react-icons/fa6";
import { getCurrentUser, logoutUser } from "../auth/authHelper";
import { getNotifications, markNotificationAsRead, markAllNotificationsAsRead } from "../api";
import "../styles/Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const navigate = useNavigate();
  const navRef = useRef(null);

  const currentUser = getCurrentUser();
  const token = localStorage.getItem("token");
  const isLoggedIn = Boolean(token && currentUser);

  // Fetch notifications for the logged-in user
  const fetchUserNotifications = async () => {
    if (!isLoggedIn) {
      setNotifications([]);
      setUnreadCount(0);
      return;
    }

    try {
      const response = await getNotifications();
      let list = [];
      if (response && Array.isArray(response.notifications)) {
        list = response.notifications;
      } else if (response && Array.isArray(response.data?.notifications)) {
        list = response.data.notifications;
      } else if (Array.isArray(response)) {
        list = response;
      } else if (Array.isArray(response?.data)) {
        list = response.data;
      }

      setNotifications(list);
      const unread = list.filter((n) => !n.read).length;
      setUnreadCount(unread);
    } catch (err) {
      console.warn("Could not load notifications:", err.message);
    }
  };

  useEffect(() => {
    fetchUserNotifications();

    // Refresh notifications periodically when user is logged in
    if (isLoggedIn) {
      const interval = setInterval(fetchUserNotifications, 45000);
      return () => clearInterval(interval);
    }
  }, [isLoggedIn]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setProfileOpen(false);
        setNotificationOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logoutUser();
    setProfileOpen(false);
    setNotificationOpen(false);
    setNotifications([]);
    setUnreadCount(0);
    navigate("/login", { replace: true });
  };

  const handleLinkClick = () => {
    setProfileOpen(false);
    setNotificationOpen(false);
    setMenuOpen(false);
  };

  const toggleNotificationMenu = () => {
    setProfileOpen(false);
    setNotificationOpen((prev) => !prev);
    if (!notificationOpen && isLoggedIn) {
      fetchUserNotifications();
    }
  };

  const toggleProfileMenu = () => {
    setNotificationOpen(false);
    setProfileOpen((prev) => !prev);
  };

  const handleNotificationClick = async (notif) => {
    if (!notif.read) {
      try {
        await markNotificationAsRead(notif._id);
        setNotifications((prev) =>
          prev.map((n) => (n._id === notif._id ? { ...n, read: true } : n))
        );
        setUnreadCount((prev) => Math.max(0, prev - 1));
      } catch (err) {
        console.error("Failed to mark as read:", err);
      }
    }

    setNotificationOpen(false);

    // Contextual routing based on notification type
    if (notif.type === "appointment") {
      navigate("/AppointmentHistory");
    } else {
      navigate("/Notifications");
    }
  };

  const handleMarkAllRead = async (e) => {
    e.stopPropagation();
    try {
      await markAllNotificationsAsRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
      setUnreadCount(0);
    } catch (err) {
      console.error("Failed to mark all as read:", err);
    }
  };

  const formatTimestamp = (dateString) => {
    if (!dateString) return "Recently";
    try {
      const date = new Date(dateString);
      const now = new Date();
      const diffMs = now - date;
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMins / 60);
      const diffDays = Math.floor(diffHours / 24);

      if (diffMins < 1) return "Just now";
      if (diffMins < 60) return `${diffMins}m ago`;
      if (diffHours < 24) return `${diffHours}h ago`;
      if (diffDays === 1) return "Yesterday";
      if (diffDays < 7) return `${diffDays}d ago`;
      return date.toLocaleDateString();
    } catch {
      return "Recently";
    }
  };

  return (
    <nav className="navbar" ref={navRef}>
      {/* Logo */}
      <div className="navbar-logo">
        <NavLink to="/" className="logo" onClick={handleLinkClick}>
          <span className="logo-icon">🩺</span>
          <div className="logo-text">
            <h2>DermaVision AI</h2>
            <span>AI Skin Detection</span>
          </div>
        </NavLink>
      </div>

      {/* Navigation Links */}
      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        <li>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
            onClick={handleLinkClick}
          >
            Home
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/skin-check"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
            onClick={handleLinkClick}
          >
            AI Detection
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/AppointmentPage"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
            onClick={handleLinkClick}
          >
            Appointments
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/passport"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
            onClick={handleLinkClick}
          >
            <FaPassport style={{ marginRight: "5px", verticalAlign: "middle" }} />
            Passport
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/awareness"
            className="nav-link"
            onClick={handleLinkClick}
          >
            Disease Library
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/about"
            className="nav-link"
            onClick={handleLinkClick}
          >
            About
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/contact"
            className="nav-link"
            onClick={handleLinkClick}
          >
            Contact
          </NavLink>
        </li>
      </ul>

      {/* Right Side Controls */}
      <div className="nav-right">
        {/* Interactive Bell Notification Menu */}
        <div className="notification-menu">
          <button
            type="button"
            className={`notification-btn ${notificationOpen ? "active" : ""}`}
            onClick={toggleNotificationMenu}
            aria-label="Notifications"
            title="Notifications"
          >
            <FaBell />
            {unreadCount > 0 && (
              <span className="notification-badge">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>

          {/* Notification Dropdown Panel */}
          {notificationOpen && (
            <div className="notification-dropdown">
              <div className="notification-dropdown-header">
                <div className="notif-header-title">
                  <strong>Notifications</strong>
                  {unreadCount > 0 && (
                    <span className="notif-pill">{unreadCount} new</span>
                  )}
                </div>

                {isLoggedIn && unreadCount > 0 && (
                  <button
                    type="button"
                    className="notif-mark-all-btn"
                    onClick={handleMarkAllRead}
                    title="Mark all as read"
                  >
                    <FaCheckDouble /> Mark all read
                  </button>
                )}
              </div>

              <div className="notification-dropdown-body">
                {!isLoggedIn ? (
                  <div className="notif-guest-state">
                    <span className="notif-guest-icon">🔔</span>
                    <p>Sign in to view your scan and appointment updates.</p>
                    <NavLink
                      to="/login"
                      className="notif-login-btn"
                      onClick={handleLinkClick}
                    >
                      Sign In
                    </NavLink>
                  </div>
                ) : notifications.length === 0 ? (
                  <div className="notif-empty-state">
                    <span className="notif-empty-icon">🎉</span>
                    <p>You have no notifications right now.</p>
                  </div>
                ) : (
                  <div className="notif-list">
                    {notifications.slice(0, 5).map((notif) => (
                      <div
                        key={notif._id}
                        className={`notif-item ${notif.read ? "read" : "unread"}`}
                        onClick={() => handleNotificationClick(notif)}
                      >
                        <div className="notif-item-icon">
                          {notif.type === "appointment"
                            ? "📅"
                            : notif.type === "system"
                            ? "🩺"
                            : "🔔"}
                        </div>

                        <div className="notif-item-text">
                          <div className="notif-item-top">
                            <h4 className="notif-item-title">{notif.title}</h4>
                            <span className="notif-item-time">
                              {formatTimestamp(notif.createdAt)}
                            </span>
                          </div>
                          <p className="notif-item-desc">{notif.message}</p>
                        </div>

                        {!notif.read && <span className="notif-unread-dot" />}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="notification-dropdown-footer">
                <NavLink
                  to="/Notifications"
                  className="notif-view-all"
                  onClick={handleLinkClick}
                >
                  View All Notifications →
                </NavLink>
              </div>
            </div>
          )}
        </div>

        {/* Profile Menu */}
        <div className="profile-menu">
          <button
            type="button"
            className="profile-btn"
            onClick={toggleProfileMenu}
            title={isLoggedIn ? currentUser?.name : "User Account"}
            aria-label="User profile"
          >
            👤
          </button>

          {profileOpen && (
            <div className="profile-dropdown">
              {isLoggedIn ? (
                <>
                  <div className="profile-dropdown-header">
                    <strong>{currentUser?.name || "Patient"}</strong>
                    <span>{currentUser?.email}</span>
                  </div>

                  <NavLink to="/UserProfile" onClick={handleLinkClick}>
                    👤 My Profile
                  </NavLink>

                  <NavLink to="/History" onClick={handleLinkClick}>
                    📊 Prediction History
                  </NavLink>

                  <NavLink to="/AppointmentPage" onClick={handleLinkClick}>
                    🏥 Find Dermatologist
                  </NavLink>

                  <NavLink to="/AppointmentHistory" onClick={handleLinkClick}>
                    📅 Appointment History
                  </NavLink>

                  <NavLink to="/Notifications" onClick={handleLinkClick}>
                    🔔 All Notifications
                  </NavLink>

                  <NavLink to="/PrivacyPolicy" onClick={handleLinkClick}>
                    🔒 Privacy Policy
                  </NavLink>

                  <button className="dropdown-logout-btn" onClick={handleLogout}>
                    🚪 Logout
                  </button>
                </>
              ) : (
                <>
                  <NavLink to="/login" onClick={handleLinkClick}>
                    🔑 Sign In
                  </NavLink>

                  <NavLink to="/register" onClick={handleLinkClick}>
                    📝 Register / Sign Up
                  </NavLink>

                  <NavLink to="/AppointmentPage" onClick={handleLinkClick}>
                    🏥 Find Dermatologist
                  </NavLink>

                  <NavLink to="/PrivacyPolicy" onClick={handleLinkClick}>
                    🔒 Privacy Policy
                  </NavLink>
                </>
              )}
            </div>
          )}
        </div>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          ☰
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
