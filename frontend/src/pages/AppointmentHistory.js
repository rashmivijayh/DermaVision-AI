import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaCalendarAlt,
  FaClock,
  FaUserMd,
  FaHospital,
  FaCheckCircle,
  FaTimesCircle,
  FaHourglassHalf,
  FaBan,
  FaCopy,
  FaRedo,
  FaNotesMedical,
  FaPlus,
  FaSearch
} from "react-icons/fa";
import { getAppointments, cancelAppointment } from "../api";
import { getDemoAppointments, cancelDemoAppointment, getCurrentUser } from "../auth/authHelper";
import "../styles/AppointmentHistory.css";

const safeFormatDate = (dateString) => {
  if (!dateString) return "Date not specified";
  try {
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return dateString;
    return d.toLocaleDateString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  } catch (e) {
    return dateString;
  }
};

const AppointmentHistory = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [copiedRef, setCopiedRef] = useState(null);
  const [cancelLoadingId, setCancelLoadingId] = useState(null);
  const navigate = useNavigate();

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setError(null);

      let apiList = [];
      try {
        const response = await getAppointments();
        if (response && !response.error) {
          apiList =
            response.appointments ||
            response.data ||
            (Array.isArray(response) ? response : []);
        }
      } catch (apiErr) {
        console.warn("Backend getAppointments note, using demo storage:", apiErr);
      }

      // Load user-scoped demo appointments
      const currentUser = getCurrentUser();
      const localList = getDemoAppointments(currentUser?.email);

      // Merge: Local demo appointments first, plus any non-duplicate API items
      const mergedMap = new Map();
      localList.forEach((item) => mergedMap.set(item.reference || item._id, item));
      apiList.forEach((item) => {
        const key = item.reference || item._id;
        if (!mergedMap.has(key)) {
          mergedMap.set(key, item);
        }
      });

      setAppointments(Array.from(mergedMap.values()));
    } catch (err) {
      console.error("Fetch appointments error:", err);
      const currentUser = getCurrentUser();
      setAppointments(getDemoAppointments(currentUser?.email));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleCancel = async (id) => {
    if (window.confirm("Are you sure you want to cancel this appointment?")) {
      try {
        setCancelLoadingId(id);
        try {
          await cancelAppointment(id);
        } catch (apiErr) {
          console.warn("Backend cancel API note, cancelling in demo storage:", apiErr);
        }

        // Cancel in demo storage
        cancelDemoAppointment(id);

        setAppointments((prev) =>
          prev.map((appt) =>
            appt._id === id || appt.id === id
              ? { ...appt, status: "cancelled" }
              : appt
          )
        );
      } catch (err) {
        console.error("Cancel appointment error:", err);
      } finally {
        setCancelLoadingId(null);
      }
    }
  };

  const handleCopyReference = (refText) => {
    if (!refText) return;
    navigator.clipboard?.writeText(refText);
    setCopiedRef(refText);
    setTimeout(() => setCopiedRef(null), 2000);
  };

  const stats = useMemo(() => {
    const total = appointments.length;
    const confirmed = appointments.filter((a) => (a.status || "confirmed") === "confirmed").length;
    const completed = appointments.filter((a) => a.status === "completed").length;
    const cancelled = appointments.filter((a) => a.status === "cancelled").length;
    return { total, confirmed, completed, cancelled };
  }, [appointments]);

  const filteredAppointments = useMemo(() => {
    return appointments.filter((appt) => {
      const status = appt.status || "confirmed";
      const matchesTab =
        activeTab === "all" || status.toLowerCase() === activeTab.toLowerCase();

      const term = searchTerm.toLowerCase().trim();
      const clinicName = (appt.clinicId?.name || appt.clinicName || "").toLowerCase();
      const doctorName = (appt.doctorName || "").toLowerCase();
      const refCode = (appt.reference || "").toLowerCase();

      const matchesSearch =
        !term ||
        clinicName.includes(term) ||
        doctorName.includes(term) ||
        refCode.includes(term);

      return matchesTab && matchesSearch;
    });
  }, [appointments, activeTab, searchTerm]);

  const getStatusBadge = (status = "confirmed") => {
    const lower = status.toLowerCase();
    switch (lower) {
      case "confirmed":
        return (
          <span className="status-badge badge-confirmed">
            <FaCheckCircle className="badge-icon" /> Confirmed
          </span>
        );
      case "pending":
        return (
          <span className="status-badge badge-pending">
            <FaHourglassHalf className="badge-icon" /> Pending
          </span>
        );
      case "completed":
        return (
          <span className="status-badge badge-completed">
            <FaCheckCircle className="badge-icon" /> Completed
          </span>
        );
      case "cancelled":
        return (
          <span className="status-badge badge-cancelled">
            <FaBan className="badge-icon" /> Cancelled
          </span>
        );
      default:
        return (
          <span className="status-badge badge-confirmed">
            <FaCheckCircle className="badge-icon" /> {status}
          </span>
        );
    }
  };

  return (
    <div className="appointment-history-page">
      <div className="history-container">
        {/* Header Section */}
        <div className="history-header">
          <div className="history-badge">
            <FaCalendarAlt /> My Dermatology Visits
          </div>
          <h1>Appointment History</h1>
          <p>
            Track, manage, and review your upcoming and past doctor appointments.
          </p>
        </div>

        {/* Stats Metrics Cards */}
        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-icon total">
              <FaCalendarAlt />
            </div>
            <div className="metric-info">
              <span className="metric-number">{stats.total}</span>
              <span className="metric-label">Total Bookings</span>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon upcoming">
              <FaCheckCircle />
            </div>
            <div className="metric-info">
              <span className="metric-number">{stats.confirmed}</span>
              <span className="metric-label">Upcoming / Active</span>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon completed">
              <FaCheckCircle />
            </div>
            <div className="metric-info">
              <span className="metric-number">{stats.completed}</span>
              <span className="metric-label">Completed</span>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon cancelled">
              <FaTimesCircle />
            </div>
            <div className="metric-info">
              <span className="metric-number">{stats.cancelled}</span>
              <span className="metric-label">Cancelled</span>
            </div>
          </div>
        </div>

        {/* Action & Filter Bar */}
        <div className="controls-bar">
          {/* Status Tabs */}
          <div className="tabs-list">
            <button
              className={`tab-btn ${activeTab === "all" ? "active" : ""}`}
              onClick={() => setActiveTab("all")}
            >
              All ({stats.total})
            </button>
            <button
              className={`tab-btn ${activeTab === "confirmed" ? "active" : ""}`}
              onClick={() => setActiveTab("confirmed")}
            >
              Upcoming ({stats.confirmed})
            </button>
            <button
              className={`tab-btn ${activeTab === "completed" ? "active" : ""}`}
              onClick={() => setActiveTab("completed")}
            >
              Completed ({stats.completed})
            </button>
            <button
              className={`tab-btn ${activeTab === "cancelled" ? "active" : ""}`}
              onClick={() => setActiveTab("cancelled")}
            >
              Cancelled ({stats.cancelled})
            </button>
          </div>

          {/* Book New Action */}
          <button
            className="btn-book-new"
            onClick={() => navigate("/AppointmentPage")}
          >
            <FaPlus /> Book New Appointment
          </button>
        </div>

        {/* Search within appointments */}
        {appointments.length > 0 && (
          <div className="history-search-wrapper">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search by doctor name, clinic, or reference ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="history-search-input"
            />
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="history-loading-card">
            <div className="spinner"></div>
            <p>Loading your appointments...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="history-error-card">
            <p>{error}</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredAppointments.length === 0 && (
          <div className="history-empty-card">
            <div className="empty-calendar-icon">📅</div>
            <h3>No Appointments Found</h3>
            <p>
              {searchTerm || activeTab !== "all"
                ? "No appointments match your filter or search query."
                : "You have not booked any dermatology consultations yet."}
            </p>
            <button
              className="btn-primary"
              onClick={() => navigate("/AppointmentPage")}
            >
              <FaPlus /> Find a Dermatologist & Book Now
            </button>
          </div>
        )}

        {/* Appointments List */}
        {!loading && filteredAppointments.length > 0 && (
          <div className="appointments-grid-list">
            {filteredAppointments.map((appointment) => {
              const clinicName =
                appointment.clinicId?.name ||
                appointment.clinicName ||
                "Dermatology Clinic";
              const clinicId = appointment.clinicId?._id || appointment.clinicId;
              const status = appointment.status || "confirmed";
              const isConfirmed = status.toLowerCase() === "confirmed";

              return (
                <div key={appointment._id || appointment.id} className="history-card">
                  <div className="history-card-header">
                    <div className="clinic-brand-info">
                      <div className="clinic-icon-square">
                        <FaHospital />
                      </div>
                      <div>
                        <h3>{clinicName}</h3>
                        {appointment.clinicId?.address && (
                          <span className="clinic-addr">
                            {appointment.clinicId.address}
                          </span>
                        )}
                      </div>
                    </div>
                    {getStatusBadge(status)}
                  </div>

                  <div className="history-card-body">
                    <div className="info-row">
                      <FaUserMd className="info-icon doctor" />
                      <div>
                        <span className="info-label">Dermatologist</span>
                        <p className="info-val">Dr. {appointment.doctorName}</p>
                      </div>
                    </div>

                    <div className="info-row">
                      <FaCalendarAlt className="info-icon calendar" />
                      <div>
                        <span className="info-label">Date</span>
                        <p className="info-val">
                          {safeFormatDate(appointment.date)}
                        </p>
                      </div>
                    </div>

                    <div className="info-row">
                      <FaClock className="info-icon time" />
                      <div>
                        <span className="info-label">Time Slot</span>
                        <p className="info-val">{appointment.time}</p>
                      </div>
                    </div>

                    <div className="info-row reference-row">
                      <span className="info-label">Reference ID:</span>
                      <div className="ref-copy-wrap">
                        <code className="ref-code">
                          {appointment.reference || `DV-${appointment._id?.slice(-6) || "921843"}`}
                        </code>
                        <button
                          className="copy-btn"
                          onClick={() =>
                            handleCopyReference(
                              appointment.reference ||
                                `DV-${appointment._id?.slice(-6) || "921843"}`
                            )
                          }
                          title="Copy Reference Code"
                        >
                          <FaCopy />
                          {copiedRef === (appointment.reference || `DV-${appointment._id?.slice(-6) || "921843"}`) && (
                            <span className="copied-tooltip">Copied!</span>
                          )}
                        </button>
                      </div>
                    </div>

                    {appointment.notes && (
                      <div className="notes-box">
                        <FaNotesMedical className="notes-icon" />
                        <p>{appointment.notes}</p>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="history-card-actions">
                    {clinicId && (
                      <button
                        onClick={() => navigate(`/clinics/${clinicId}`)}
                        className="btn-action reschedule"
                      >
                        <FaRedo /> Reschedule / View Clinic
                      </button>
                    )}

                    {isConfirmed && (
                      <button
                        onClick={() => handleCancel(appointment._id || appointment.id)}
                        disabled={cancelLoadingId === (appointment._id || appointment.id)}
                        className="btn-action cancel"
                      >
                        {cancelLoadingId === (appointment._id || appointment.id)
                          ? "Cancelling..."
                          : "Cancel Appointment"}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default AppointmentHistory;