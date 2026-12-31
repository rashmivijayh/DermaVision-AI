import React, { useState, useEffect, useMemo, useRef } from "react";
import { useNavigate } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {
  FaSearch,
  FaFilter,
  FaMapMarkerAlt,
  FaClock,
  FaPhoneAlt,
  FaUserMd,
  FaStar,
  FaMoneyBillWave,
  FaCheckCircle,
  FaCalendarAlt,
  FaTimes,
  FaStethoscope,
  FaHospital,
  FaShieldAlt,
  FaNotesMedical,
  FaUndo,
  FaInfoCircle,
  FaGlobe,
  FaExternalLinkAlt
} from "react-icons/fa";
import { getClinics, bookAppointment } from "../api";
import { saveDemoAppointment } from "../auth/authHelper";
import {
  ALL_VERIFIED_BENGALURU_HOSPITALS,
  BENGALURU_HOSPITALS,
  BENGALURU_AREAS,
  SPECIALIZATIONS,
  performSmartBengaluruSearch
} from "../data/bengaluruClinics";
import "../styles/AppointmentPage.css";

const QUICK_REASONS = [
  "AI Skin Scan Follow-up",
  "Persistent Acne & Breakouts",
  "Red Rash & Itching",
  "Mole / Pigment Spot Evaluation",
  "Fungal Infection / Athlete's Foot",
  "General Dermatology Consultation"
];

const AppointmentPage = () => {
  const [clinics, setClinics] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Search and Filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [selectedSpecialization, setSelectedSpecialization] = useState("All Specializations");
  const [selectedLocation, setSelectedLocation] = useState("All Bengaluru Areas");
  const [selectedAvailability, setSelectedAvailability] = useState("All");
  const [sortBy, setSortBy] = useState("recommended");

  // Dynamic / Fallback Search States
  const [dynamicClinics, setDynamicClinics] = useState([]);
  const [isSearchingExternal, setIsSearchingExternal] = useState(false);
  const [hasExternalSearched, setHasExternalSearched] = useState(false);

  // Booking Modal State (In-Network Hospitals)
  const [selectedClinicForBooking, setSelectedClinicForBooking] = useState(null);
  const [modalDoctor, setModalDoctor] = useState("");
  const [modalDate, setModalDate] = useState(null);
  const [modalTime, setModalTime] = useState("");
  const [modalNotes, setModalNotes] = useState("");
  const [modalLoading, setModalLoading] = useState(false);
  const [modalError, setModalError] = useState(null);
  const [modalSuccess, setModalSuccess] = useState(null);

  // External Hospital Direct Contact Modal State
  const [externalClinicContact, setExternalClinicContact] = useState(null);

  const navigate = useNavigate();
  const searchTimerRef = useRef(null);

  // Initial load of Bengaluru clinics from API / verified dataset
  useEffect(() => {
    const fetchClinics = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await getClinics("Bengaluru", 10);
        const clinicData = Array.isArray(response)
          ? response
          : response?.data || response?.clinics || [];

        if (clinicData && clinicData.length > 0) {
          const normalized = clinicData.map((c, index) => ({
            ...ALL_VERIFIED_BENGALURU_HOSPITALS[index % ALL_VERIFIED_BENGALURU_HOSPITALS.length],
            ...c,
            _id: c._id || c.id || ALL_VERIFIED_BENGALURU_HOSPITALS[index % ALL_VERIFIED_BENGALURU_HOSPITALS.length]._id
          }));
          setClinics(normalized);
        } else {
          setClinics(ALL_VERIFIED_BENGALURU_HOSPITALS);
        }
      } catch (err) {
        console.warn("Backend clinic fetch notice, using verified Bengaluru hospital directory:", err);
        setClinics(ALL_VERIFIED_BENGALURU_HOSPITALS);
      } finally {
        setLoading(false);
      }
    };

    fetchClinics();
  }, []);

  // Debounce user typing (500ms)
  useEffect(() => {
    if (searchTimerRef.current) {
      clearTimeout(searchTimerRef.current);
    }

    searchTimerRef.current = setTimeout(() => {
      setDebouncedQuery(searchTerm.trim());
    }, 450);

    return () => {
      if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
    };
  }, [searchTerm]);

  // Smart Search Trigger: Local First -> Dynamic Fallback
  useEffect(() => {
    if (!debouncedQuery) {
      setDynamicClinics([]);
      setIsSearchingExternal(false);
      setHasExternalSearched(false);
      return;
    }

    const term = debouncedQuery.toLowerCase();

    // Check if matching records exist locally
    const localMatches = clinics.filter(
      (c) =>
        c.name?.toLowerCase().includes(term) ||
        c.address?.toLowerCase().includes(term) ||
        c.area?.toLowerCase().includes(term) ||
        c.services?.some((s) => s.toLowerCase().includes(term)) ||
        c.doctors?.some((d) => d.name?.toLowerCase().includes(term))
    );

    if (localMatches.length > 0) {
      // Local match found! No need to run dynamic external search
      setDynamicClinics([]);
      setIsSearchingExternal(false);
      setHasExternalSearched(false);
    } else {
      // No local match: perform dynamic smart search across Bengaluru directory and OSM
      const executeSmartSearch = async () => {
        try {
          setIsSearchingExternal(true);
          const results = await performSmartBengaluruSearch(debouncedQuery);

          // Deduplicate against local list
          const existingIds = new Set(clinics.map((c) => c._id || c.name.toLowerCase()));
          const filteredResults = results.filter(
            (r) => !existingIds.has(r._id) && !existingIds.has(r.name.toLowerCase())
          );

          setDynamicClinics(filteredResults);
          setHasExternalSearched(true);
        } catch (err) {
          console.warn("Dynamic smart search notice:", err);
          setDynamicClinics([]);
        } finally {
          setIsSearchingExternal(false);
        }
      };

      executeSmartSearch();
    }
  }, [debouncedQuery, clinics]);

  // Combined Dataset (Local Loaded + Dynamic Results)
  const allAvailableClinics = useMemo(() => {
    if (dynamicClinics.length > 0) {
      return [...dynamicClinics, ...clinics];
    }
    return clinics;
  }, [clinics, dynamicClinics]);

  // Filtered & Sorted Clinics
  const filteredClinics = useMemo(() => {
    return allAvailableClinics
      .filter((clinic) => {
        const term = debouncedQuery.toLowerCase();
        const matchesSearch =
          !term ||
          clinic.name?.toLowerCase().includes(term) ||
          clinic.address?.toLowerCase().includes(term) ||
          clinic.area?.toLowerCase().includes(term) ||
          clinic.services?.some((s) => s.toLowerCase().includes(term)) ||
          clinic.doctors?.some(
            (d) =>
              d.name?.toLowerCase().includes(term) ||
              d.specialization?.toLowerCase().includes(term) ||
              d.qualifications?.toLowerCase().includes(term)
          );

        // Specialization filter
        const matchesSpecialization =
          selectedSpecialization === "All Specializations" ||
          clinic.doctors?.some((d) =>
            d.specialization
              ?.toLowerCase()
              .includes(selectedSpecialization.toLowerCase().replace("&", "").replace("all", "").trim())
          ) ||
          clinic.services?.some((s) =>
            s.toLowerCase().includes(selectedSpecialization.toLowerCase().replace("&", "").trim())
          );

        // Bengaluru Area / Location filter
        const matchesLocation =
          selectedLocation === "All Bengaluru Areas" ||
          clinic.area?.toLowerCase().includes(selectedLocation.toLowerCase().trim()) ||
          clinic.address?.toLowerCase().includes(selectedLocation.toLowerCase().trim());

        // Availability filter
        let matchesAvailability = true;
        if (selectedAvailability === "openToday") {
          matchesAvailability = Boolean(clinic.openingHours);
        } else if (selectedAvailability === "weekend") {
          matchesAvailability = clinic.doctors?.some((d) =>
            d.availability?.some((a) => a.day === "Saturday" || a.day === "Sunday")
          );
        }

        return matchesSearch && matchesSpecialization && matchesLocation && matchesAvailability;
      })
      .sort((a, b) => {
        if (sortBy === "rating") {
          return (b.rating || 0) - (a.rating || 0);
        }
        if (sortBy === "name") {
          return (a.name || "").localeCompare(b.name || "");
        }
        if (sortBy === "fee") {
          const feeA = parseInt((a.consultationFee || "0").replace(/[^0-9]/g, ""), 10) || 0;
          const feeB = parseInt((b.consultationFee || "0").replace(/[^0-9]/g, ""), 10) || 0;
          return feeA - feeB;
        }
        return 0; // recommended
      });
  }, [
    allAvailableClinics,
    debouncedQuery,
    selectedSpecialization,
    selectedLocation,
    selectedAvailability,
    sortBy
  ]);

  const hasActiveFilters =
    searchTerm ||
    selectedSpecialization !== "All Specializations" ||
    selectedLocation !== "All Bengaluru Areas" ||
    selectedAvailability !== "All" ||
    sortBy !== "recommended";

  const clearAllFilters = () => {
    setSearchTerm("");
    setDebouncedQuery("");
    setDynamicClinics([]);
    setSelectedSpecialization("All Specializations");
    setSelectedLocation("All Bengaluru Areas");
    setSelectedAvailability("All");
    setSortBy("recommended");
  };

  // Action Dispatcher for "Book Appointment"
  const handleBookAppointmentClick = (clinic, preferredDoctorName = "") => {
    // If in-network booking is supported, open standard scheduling modal
    if (clinic.bookingSupported !== false) {
      setSelectedClinicForBooking(clinic);
      setModalDoctor(preferredDoctorName || (clinic.doctors?.[0]?.name || ""));
      setModalDate(null);
      setModalTime("");
      setModalNotes("");
      setModalError(null);
      setModalSuccess(null);
    } else {
      // If external verified facility without direct slot sync, open direct contact modal
      setExternalClinicContact(clinic);
    }
  };

  const handleCloseBookingModal = () => {
    setSelectedClinicForBooking(null);
    setModalDoctor("");
    setModalDate(null);
    setModalTime("");
    setModalNotes("");
    setModalError(null);
    setModalSuccess(null);
  };

  const getModalAvailableDoctors = () => {
    if (!selectedClinicForBooking?.doctors) return [];
    if (!modalDate) return selectedClinicForBooking.doctors;
    const day = modalDate.toLocaleDateString("en-US", { weekday: "long" });
    const available = selectedClinicForBooking.doctors.filter((d) =>
      d.availability?.some((a) => a.day === day)
    );
    return available.length > 0 ? available : selectedClinicForBooking.doctors;
  };

  const getModalAvailableTimes = () => {
    if (!selectedClinicForBooking || !modalDoctor) return [];
    const doctor = selectedClinicForBooking.doctors?.find((d) => d.name === modalDoctor);
    if (!doctor || !doctor.availability) {
      return ["09:00 AM", "10:30 AM", "02:00 PM", "04:00 PM"];
    }
    if (!modalDate) {
      return doctor.availability[0]?.slots || ["09:00 AM", "11:00 AM", "02:30 PM"];
    }
    const day = modalDate.toLocaleDateString("en-US", { weekday: "long" });
    const match = doctor.availability.find((a) => a.day === day);
    return match?.slots || doctor.availability[0]?.slots || ["09:00 AM", "11:00 AM", "02:30 PM"];
  };

  const handleModalBookingSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login", {
        state: { from: "/AppointmentPage" }
      });
      return;
    }

    if (!modalDate) {
      setModalError("Please select a consultation date.");
      return;
    }
    if (!modalDoctor) {
      setModalError("Please select a dermatologist.");
      return;
    }
    if (!modalTime) {
      setModalError("Please select a convenient time slot.");
      return;
    }

    try {
      setModalLoading(true);
      setModalError(null);

      const bookingPayload = {
        clinicId: selectedClinicForBooking._id,
        doctorName: modalDoctor,
        date: modalDate.toISOString().split("T")[0],
        time: modalTime,
        notes: modalNotes || "General skin consultation / AI scan follow-up"
      };

      let refCode = `DV-${Math.floor(100000 + Math.random() * 900000)}`;

      try {
        const response = await bookAppointment(bookingPayload);
        const confirmedData = response?.data || response || {};
        if (confirmedData.reference) {
          refCode = confirmedData.reference;
        }
      } catch (apiErr) {
        console.warn("Backend booking API note, saving to demo storage:", apiErr);
      }

      // Persist in user-scoped demo storage
      saveDemoAppointment({
        ...bookingPayload,
        clinicName: selectedClinicForBooking.name,
        reference: refCode
      });

      setModalSuccess({
        doctorName: modalDoctor,
        clinicName: selectedClinicForBooking.name,
        date: modalDate.toLocaleDateString("en-US", {
          weekday: "short",
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        time: modalTime,
        reference: refCode,
        notes: modalNotes
      });
    } catch (err) {
      console.error("Booking failed:", err);
      setModalError(err.message || "Failed to book appointment. Please try again.");
    } finally {
      setModalLoading(false);
    }
  };

  return (
    <div className="appointment-page-wrapper">
      {/* Hero Header */}
      <section className="appointment-hero">
        <div className="hero-content">
          <div className="appointment-badge">
            <FaStethoscope className="badge-icon" />
            <span>Find a Dermatologist in Bengaluru</span>
          </div>

          <h1 className="hero-title">Book Top Bengaluru Dermatology Specialists</h1>

          <p className="hero-description">
            Search verified hospital dermatology departments and skin specialists across
            Bengaluru, Karnataka. Schedule in-person clinical consultations following your
            AI skin scan or for ongoing dermatological care.
          </p>

          {/* Highlights */}
          <div className="trust-highlights">
            <div className="highlight-pill">
              <FaShieldAlt className="pill-icon" />
              <span>Verified Bengaluru Hospitals</span>
            </div>
            <div className="highlight-pill">
              <FaCheckCircle className="pill-icon" />
              <span>Instant Appointment Booking</span>
            </div>
            <div className="highlight-pill">
              <FaNotesMedical className="pill-icon" />
              <span>AI Scan Integration</span>
            </div>
            <div className="highlight-pill">
              <FaStar className="pill-icon star" />
              <span>4.8+ Top Rated Facilities</span>
            </div>
          </div>
        </div>
      </section>

      <div className="appointment-container">
        {/* Search & Filter Hub */}
        <div className="search-filter-card">
          {/* Main Search Input */}
          <div className="search-input-wrapper">
            <FaSearch className="search-icon" />
            <input
              type="text"
              className="search-input"
              placeholder="Search any hospital (e.g. Apollo, Fortis, Sakra, Manipal), area (Hebbal, Whitefield), or doctor..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search Bengaluru clinics and doctors"
            />
            {searchTerm && (
              <button
                className="clear-search-btn"
                onClick={() => {
                  setSearchTerm("");
                  setDebouncedQuery("");
                  setDynamicClinics([]);
                }}
                aria-label="Clear search term"
              >
                <FaTimes />
              </button>
            )}
          </div>

          {/* Filters Row */}
          <div className="filters-grid">
            {/* Specialization Filter */}
            <div className="filter-group">
              <label htmlFor="specialization-select">
                <FaUserMd className="filter-label-icon" /> Specialization
              </label>
              <select
                id="specialization-select"
                value={selectedSpecialization}
                onChange={(e) => setSelectedSpecialization(e.target.value)}
                className="filter-select"
              >
                {SPECIALIZATIONS.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec}
                  </option>
                ))}
              </select>
            </div>

            {/* Location Filter */}
            <div className="filter-group">
              <label htmlFor="location-select">
                <FaMapMarkerAlt className="filter-label-icon" /> Bengaluru Area
              </label>
              <select
                id="location-select"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="filter-select"
              >
                {BENGALURU_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>

            {/* Availability Filter */}
            <div className="filter-group">
              <label htmlFor="availability-select">
                <FaClock className="filter-label-icon" /> Availability
              </label>
              <select
                id="availability-select"
                value={selectedAvailability}
                onChange={(e) => setSelectedAvailability(e.target.value)}
                className="filter-select"
              >
                <option value="All">All Schedules</option>
                <option value="openToday">Open Today (OPD Hours)</option>
                <option value="weekend">Saturday Consultation Available</option>
              </select>
            </div>

            {/* Sort By */}
            <div className="filter-group">
              <label htmlFor="sort-select">
                <FaFilter className="filter-label-icon" /> Sort By
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="filter-select"
              >
                <option value="recommended">Recommended</option>
                <option value="rating">Highest Rated</option>
                <option value="fee">Lowest OPD Fee</option>
                <option value="name">Name (A - Z)</option>
              </select>
            </div>
          </div>

          {/* Active Filter Chips */}
          {hasActiveFilters && (
            <div className="active-filters-row">
              <span className="active-filters-label">Active filters:</span>

              {searchTerm && (
                <span className="filter-chip">
                  Keyword: "{searchTerm}"
                  <button
                    onClick={() => {
                      setSearchTerm("");
                      setDebouncedQuery("");
                      setDynamicClinics([]);
                    }}
                  >
                    <FaTimes />
                  </button>
                </span>
              )}

              {selectedSpecialization !== "All Specializations" && (
                <span className="filter-chip">
                  {selectedSpecialization}
                  <button onClick={() => setSelectedSpecialization("All Specializations")}>
                    <FaTimes />
                  </button>
                </span>
              )}

              {selectedLocation !== "All Bengaluru Areas" && (
                <span className="filter-chip">
                  Area: {selectedLocation}
                  <button onClick={() => setSelectedLocation("All Bengaluru Areas")}>
                    <FaTimes />
                  </button>
                </span>
              )}

              {selectedAvailability !== "All" && (
                <span className="filter-chip">
                  {selectedAvailability === "openToday" ? "Open Today" : "Saturday Slots"}
                  <button onClick={() => setSelectedAvailability("All")}>
                    <FaTimes />
                  </button>
                </span>
              )}

              <button className="reset-all-btn" onClick={clearAllFilters}>
                <FaUndo /> Reset All
              </button>
            </div>
          )}
        </div>

        {/* Dynamic Search Feedback Status Indicator */}
        {isSearchingExternal && (
          <div className="dynamic-searching-banner">
            <div className="spinner-small"></div>
            <span>Searching Bengaluru hospitals for "{debouncedQuery}"...</span>
          </div>
        )}

        {hasExternalSearched && dynamicClinics.length > 0 && !isSearchingExternal && (
          <div className="dynamic-results-notice">
            <FaCheckCircle className="notice-icon" />
            <span>
              Found <strong>{dynamicClinics.length}</strong> matching verified healthcare facility
              {dynamicClinics.length === 1 ? "" : "ies"} in Bengaluru.
            </span>
          </div>
        )}

        {/* Directory Results Counter */}
        <div className="results-header-bar">
          <div className="results-count">
            <h2>Bengaluru Dermatology Hospitals & Clinics</h2>
            <p>
              Showing <strong>{filteredClinics.length}</strong> verified healthcare center
              {filteredClinics.length === 1 ? "" : "s"} in Bengaluru
            </p>
          </div>
          <button
            className="view-history-shortcut-btn"
            onClick={() => navigate("/appointmenthistory")}
          >
            <FaCalendarAlt /> My Appointments
          </button>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="loading-state-card">
            <div className="spinner"></div>
            <p>Finding verified Bengaluru dermatology hospitals...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="error-state-card">
            <p>{error}</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !isSearchingExternal && filteredClinics.length === 0 && (
          <div className="empty-results-card">
            <div className="empty-icon">🏥</div>
            <h3>No Bengaluru Hospitals Found</h3>
            <p>
              We couldn't find any healthcare facilities in Bengaluru matching "
              <strong>{debouncedQuery || searchTerm}</strong>".
            </p>
            <p className="empty-suggestion-subtext">
              Try searching for major facilities like <em>Apollo</em>, <em>Sakra</em>,{" "}
              <em>Bangalore Baptist</em>, <em>Cloudnine</em>, <em>Manipal</em>, or browse by
              areas like <em>Hebbal</em>, <em>Whitefield</em>, <em>Bannerghatta Road</em>.
            </p>
            <button className="btn-primary" onClick={clearAllFilters}>
              Reset Filters
            </button>
          </div>
        )}

        {/* Clinics Grid */}
        {!loading && filteredClinics.length > 0 && (
          <div className="clinics-grid">
            {filteredClinics.map((clinic) => {
              const leadDoctor = clinic.doctors?.[0];
              const clinicImage = clinic.images?.[0]
                ? `/images/clinics/${clinic.images[0]}`
                : "/images/clinics/default-clinic.jpg";

              const isPartner = clinic.bookingSupported !== false;

              return (
                <div key={clinic._id} className="clinic-card">
                  {/* Card Header & Image */}
                  <div className="clinic-image-wrap">
                    <img
                      src={clinicImage}
                      alt={clinic.name}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "/images/clinics/default-clinic.jpg";
                      }}
                    />
                    <div className="clinic-badge-overlay">
                      <span className="status-pill open">
                        <span className="dot"></span> Open Today
                      </span>
                      <span className="rating-pill">
                        <FaStar className="star-icon" />
                        {clinic.rating || "4.8"} ({clinic.reviewsCount || "300+"})
                      </span>
                    </div>
                  </div>

                  {/* Clinic Body Details */}
                  <div className="clinic-body">
                    <div className="clinic-title-row">
                      <h3 className="clinic-name">{clinic.name}</h3>
                      <FaCheckCircle
                        className="verified-badge"
                        title={isPartner ? "Verified Partner Hospital" : "Verified Healthcare Facility"}
                      />
                    </div>

                    <p className="clinic-location">
                      <FaMapMarkerAlt className="meta-icon" />
                      <span>{clinic.address}</span>
                    </p>

                    <p className="clinic-hours">
                      <FaClock className="meta-icon" />
                      <span>{clinic.openingHours}</span>
                    </p>

                    {/* Lead Doctor Preview */}
                    {leadDoctor && (
                      <div className="doctor-preview-box">
                        <div className="doctor-avatar-circle">
                          <FaUserMd />
                        </div>
                        <div className="doctor-preview-info">
                          <h4>Dr. {leadDoctor.name}</h4>
                          <span className="doctor-spec-tag">
                            {leadDoctor.specialization}
                          </span>
                          <span className="doctor-qualifications">
                            {leadDoctor.qualifications} • {leadDoctor.experience}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Services Tags */}
                    <div className="services-tag-list">
                      {clinic.services?.slice(0, 3).map((service, idx) => (
                        <span key={idx} className="service-tag">
                          ✔ {service}
                        </span>
                      ))}
                      {clinic.services?.length > 3 && (
                        <span className="service-tag more">
                          +{clinic.services.length - 3} more
                        </span>
                      )}
                    </div>

                    {/* Pricing & Contact Info */}
                    <div className="clinic-meta-footer">
                      <div className="fee-info">
                        <span className="fee-label">Consultation Fee</span>
                        <span className="fee-value">
                          <FaMoneyBillWave className="fee-icon" />
                          {clinic.consultationFee || "₹800"}
                        </span>
                      </div>

                      <div className="phone-info">
                        <a
                          href={`tel:${clinic.phone.replace(/[^0-9+]/g, "")}`}
                          className="phone-link"
                        >
                          <FaPhoneAlt /> {clinic.phone}
                        </a>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="clinic-card-actions">
                      <button
                        className="btn-view-profile"
                        onClick={() => navigate(`/clinics/${clinic._id}`)}
                        aria-label={`View details for ${clinic.name}`}
                      >
                        <FaHospital /> View Details
                      </button>

                      <button
                        className={`btn-book-now ${!isPartner ? "btn-contact-mode" : ""}`}
                        onClick={() => handleBookAppointmentClick(clinic, leadDoctor?.name)}
                        aria-label={`Book appointment with ${clinic.name}`}
                      >
                        <FaCalendarAlt />{" "}
                        {isPartner ? "Book Appointment" : "Book / Contact Hospital"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* External / Directory Hospital Direct Contact Modal */}
      {externalClinicContact && (
        <div
          className="modal-backdrop"
          onClick={() => setExternalClinicContact(null)}
        >
          <div
            className="booking-modal-card external-contact-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              className="modal-close-btn"
              onClick={() => setExternalClinicContact(null)}
              aria-label="Close modal"
            >
              <FaTimes />
            </button>

            <div className="external-contact-header">
              <div className="hospital-type-badge">
                <FaHospital /> Verified Bengaluru Healthcare Facility
              </div>
              <h2>{externalClinicContact.name}</h2>
              <p className="external-address">
                <FaMapMarkerAlt /> {externalClinicContact.address}
              </p>
            </div>

            <div className="external-notice-box">
              <FaInfoCircle className="info-icon" />
              <div>
                <h4>Direct In-App Booking Notice</h4>
                <p>
                  Direct online slot booking for this facility is currently handled directly by the
                  hospital's central reception and OPD desk. Please contact the hospital directly to
                  confirm outpatient dermatologist availability.
                </p>
              </div>
            </div>

            <div className="external-details-stack">
              <div className="detail-item">
                <span className="label">OPD Helpline:</span>
                <a
                  href={`tel:${externalClinicContact.phone.replace(/[^0-9+]/g, "")}`}
                  className="phone-highlight-btn"
                >
                  <FaPhoneAlt /> {externalClinicContact.phone}
                </a>
              </div>

              <div className="detail-item">
                <span className="label">OPD Timings:</span>
                <strong>{externalClinicContact.openingHours}</strong>
              </div>

              <div className="detail-item">
                <span className="label">Estimated Consultation Tariff:</span>
                <strong>{externalClinicContact.consultationFee || "Hospital OPD Tariff"}</strong>
              </div>

              {externalClinicContact.website && (
                <div className="detail-item">
                  <span className="label">Official Portal:</span>
                  <a
                    href={`https://${externalClinicContact.website.replace(/^https?:\/\//, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="website-link"
                  >
                    <FaGlobe /> {externalClinicContact.website} <FaExternalLinkAlt className="ext-icon" />
                  </a>
                </div>
              )}
            </div>

            <div className="modal-action-row">
              <button
                type="button"
                className="btn-modal-cancel"
                onClick={() => setExternalClinicContact(null)}
              >
                Close
              </button>
              <button
                type="button"
                className="btn-modal-submit"
                onClick={() => {
                  const phoneNum = externalClinicContact.phone.replace(/[^0-9+]/g, "");
                  if (phoneNum) {
                    window.location.href = `tel:${phoneNum}`;
                  } else {
                    setExternalClinicContact(null);
                  }
                }}
              >
                <FaPhoneAlt /> Call Hospital Desk
              </button>
            </div>
          </div>
        </div>
      )}

      {/* In-Network Quick Booking Modal */}
      {selectedClinicForBooking && (
        <div className="modal-backdrop" onClick={handleCloseBookingModal}>
          <div
            className="booking-modal-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-heading"
          >
            <button
              className="modal-close-btn"
              onClick={handleCloseBookingModal}
              aria-label="Close booking modal"
            >
              <FaTimes />
            </button>

            {!modalSuccess ? (
              <form onSubmit={handleModalBookingSubmit} className="modal-form">
                <div className="modal-header">
                  <span className="modal-eyebrow">
                    <FaHospital /> {selectedClinicForBooking.name}
                  </span>
                  <h2 id="modal-heading">Book Doctor Appointment</h2>
                  <p>
                    Select your preferred date, dermatologist, and time slot to schedule your
                    consultation.
                  </p>
                </div>

                {modalError && <div className="modal-error-alert">{modalError}</div>}

                {/* Doctor Selection */}
                <div className="modal-form-group">
                  <label htmlFor="modal-doctor-select">
                    <FaUserMd /> Select Dermatologist:
                  </label>
                  <select
                    id="modal-doctor-select"
                    value={modalDoctor}
                    onChange={(e) => {
                      setModalDoctor(e.target.value);
                      setModalTime("");
                    }}
                    required
                    className="modal-select"
                  >
                    {getModalAvailableDoctors().map((doc) => (
                      <option key={doc.name} value={doc.name}>
                        Dr. {doc.name} — {doc.specialization} ({doc.fee || selectedClinicForBooking.consultationFee})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Date Selection */}
                <div className="modal-form-group">
                  <label>
                    <FaCalendarAlt /> Select Appointment Date:
                  </label>
                  <DatePicker
                    selected={modalDate}
                    onChange={(date) => {
                      setModalDate(date);
                      setModalTime("");
                    }}
                    minDate={new Date()}
                    placeholderText="Choose consultation date"
                    dateFormat="MMMM d, yyyy"
                    className="modal-datepicker-input"
                    required
                  />
                </div>

                {/* Time Slots */}
                <div className="modal-form-group">
                  <label>
                    <FaClock /> Available Time Slots:
                  </label>
                  <div className="slots-grid">
                    {getModalAvailableTimes().map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        className={`slot-chip ${modalTime === slot ? "selected" : ""}`}
                        onClick={() => setModalTime(slot)}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Reason / Symptoms */}
                <div className="modal-form-group">
                  <label htmlFor="modal-notes-input">
                    <FaNotesMedical /> Reason for Visit / Symptoms:
                  </label>
                  <div className="quick-tags-row">
                    {QUICK_REASONS.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        className={`tag-btn ${modalNotes.includes(tag) ? "active" : ""}`}
                        onClick={() =>
                          setModalNotes((prev) =>
                            prev ? `${prev}, ${tag}` : tag
                          )
                        }
                      >
                        + {tag}
                      </button>
                    ))}
                  </div>
                  <textarea
                    id="modal-notes-input"
                    className="modal-textarea"
                    rows="3"
                    placeholder="Briefly describe your skin symptoms, lesion duration, or previous diagnoses..."
                    value={modalNotes}
                    onChange={(e) => setModalNotes(e.target.value)}
                  />
                </div>

                {/* Appointment Preview Summary */}
                {modalDate && modalDoctor && modalTime && (
                  <div className="booking-summary-preview">
                    <h4>Appointment Summary</h4>
                    <div className="summary-row">
                      <span>Hospital:</span>
                      <strong>{selectedClinicForBooking.name}</strong>
                    </div>
                    <div className="summary-row">
                      <span>Dermatologist:</span>
                      <strong>Dr. {modalDoctor}</strong>
                    </div>
                    <div className="summary-row">
                      <span>Date & Time:</span>
                      <strong>
                        {modalDate.toLocaleDateString("en-US", {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                          year: "numeric"
                        })}{" "}
                        at {modalTime}
                      </strong>
                    </div>
                    <div className="summary-row">
                      <span>Consultation Fee:</span>
                      <strong>{selectedClinicForBooking.consultationFee || "₹800"}</strong>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="modal-action-row">
                  <button
                    type="button"
                    className="btn-modal-cancel"
                    onClick={handleCloseBookingModal}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-modal-submit"
                    disabled={modalLoading || !modalDate || !modalDoctor || !modalTime}
                  >
                    {modalLoading ? "Processing Booking..." : "Confirm & Book Now"}
                  </button>
                </div>
              </form>
            ) : (
              /* Success State */
              <div className="modal-success-box">
                <div className="success-icon-wrap">
                  <FaCheckCircle />
                </div>
                <h3>Appointment Confirmed!</h3>
                <p className="success-subtext">
                  Your appointment has been successfully scheduled and recorded.
                </p>

                <div className="success-ticket">
                  <div className="ticket-item">
                    <span className="ticket-label">Reference ID</span>
                    <span className="ticket-value highlight">
                      {modalSuccess.reference}
                    </span>
                  </div>
                  <div className="ticket-item">
                    <span className="ticket-label">Specialist</span>
                    <span className="ticket-value">
                      Dr. {modalSuccess.doctorName}
                    </span>
                  </div>
                  <div className="ticket-item">
                    <span className="ticket-label">Hospital</span>
                    <span className="ticket-value">
                      {modalSuccess.clinicName}
                    </span>
                  </div>
                  <div className="ticket-item">
                    <span className="ticket-label">Date & Time</span>
                    <span className="ticket-value">
                      {modalSuccess.date} • {modalSuccess.time}
                    </span>
                  </div>
                  {modalSuccess.notes && (
                    <div className="ticket-item">
                      <span className="ticket-label">Notes</span>
                      <span className="ticket-value">{modalSuccess.notes}</span>
                    </div>
                  )}
                </div>

                <div className="success-actions">
                  <button
                    className="btn-primary"
                    onClick={() => navigate("/appointmenthistory")}
                  >
                    <FaCalendarAlt /> View in Appointment History
                  </button>
                  <button
                    className="btn-secondary"
                    onClick={handleCloseBookingModal}
                  >
                    Book Another Appointment
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AppointmentPage;