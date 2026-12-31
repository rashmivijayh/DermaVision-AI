// ==========================================================================
// authHelper.js — Temporary Frontend Demo Authentication & Storage Helper
// ==========================================================================

const DEMO_USERS_KEY = "demo_users";
const DEMO_APPOINTMENTS_KEY = "demo_appointments";

// Pre-seeded demo user account
const DEFAULT_DEMO_USERS = [
  {
    id: "user_demo_1",
    name: "Alex Johnson",
    email: "demo@dermavision.ai",
    password: "password123",
    createdAt: new Date().toISOString()
  }
];

// Initialize demo users in localStorage if not already present
export const initDemoUsers = () => {
  try {
    const existing = localStorage.getItem(DEMO_USERS_KEY);
    if (!existing) {
      localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(DEFAULT_DEMO_USERS));
    }
  } catch (err) {
    console.warn("Storage initialization warning:", err);
  }
};

// Retrieve all registered demo users
export const getDemoUsers = () => {
  try {
    initDemoUsers();
    const stored = localStorage.getItem(DEMO_USERS_KEY);
    return stored ? JSON.parse(stored) : DEFAULT_DEMO_USERS;
  } catch (err) {
    return DEFAULT_DEMO_USERS;
  }
};

// Register a new demo user
export const registerDemoUser = ({ name, email, password }) => {
  const normalizedEmail = email.trim().toLowerCase();
  const users = getDemoUsers();

  // Check if account already exists
  const exists = users.some((u) => u.email.toLowerCase() === normalizedEmail);
  if (exists) {
    throw new Error("An account with this email address already exists. Please log in.");
  }

  const newUser = {
    id: `user_${Date.now()}`,
    name: name.trim(),
    email: normalizedEmail,
    password: password,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(users));
  return newUser;
};

// Login user against demo store
export const loginDemoUser = ({ email, password }) => {
  const normalizedEmail = email.trim().toLowerCase();
  const users = getDemoUsers();

  const user = users.find(
    (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
  );

  if (!user) {
    throw new Error("Invalid email or password. Please check your credentials and try again.");
  }

  const token = `demo-token-${user.id}-${Date.now()}`;
  const userPayload = {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt
  };

  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(userPayload));

  return { token, user: userPayload };
};

// Get currently authenticated user from localStorage
export const getCurrentUser = () => {
  try {
    const userStr = localStorage.getItem("user");
    return userStr ? JSON.parse(userStr) : null;
  } catch (err) {
    return null;
  }
};

// Check if user is authenticated
export const isAuthenticated = () => {
  const token = localStorage.getItem("token");
  const user = getCurrentUser();
  return Boolean(token && user);
};

// Logout user
export const logoutUser = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

// ==========================================================================
// Appointment Demo Persistence Helpers (Scoped by user email)
// ==========================================================================

export const getDemoAppointments = (userEmail = null) => {
  try {
    const stored = localStorage.getItem(DEMO_APPOINTMENTS_KEY);
    const all = stored ? JSON.parse(stored) : [];
    if (!userEmail) {
      const current = getCurrentUser();
      userEmail = current?.email;
    }
    if (!userEmail) return all;
    return all.filter((a) => a.userEmail?.toLowerCase() === userEmail.toLowerCase());
  } catch (err) {
    return [];
  }
};

export const saveDemoAppointment = (appointmentData) => {
  try {
    const current = getCurrentUser();
    const userEmail = appointmentData.userEmail || current?.email || "demo@dermavision.ai";
    const stored = localStorage.getItem(DEMO_APPOINTMENTS_KEY);
    const all = stored ? JSON.parse(stored) : [];

    const newAppt = {
      _id: `demo_appt_${Date.now()}`,
      reference: appointmentData.reference || `DV-${Math.floor(100000 + Math.random() * 900000)}`,
      clinicId: appointmentData.clinicId || { name: appointmentData.clinicName || "DermaCare Clinic" },
      clinicName: appointmentData.clinicName || "DermaCare Specialist Clinic",
      doctorName: appointmentData.doctorName,
      date: appointmentData.date,
      time: appointmentData.time,
      notes: appointmentData.notes || "Skin consultation",
      status: "confirmed",
      userEmail: userEmail,
      createdAt: new Date().toISOString()
    };

    all.unshift(newAppt);
    localStorage.setItem(DEMO_APPOINTMENTS_KEY, JSON.stringify(all));
    return newAppt;
  } catch (err) {
    console.warn("Could not save appointment locally:", err);
    return appointmentData;
  }
};

export const cancelDemoAppointment = (appointmentId) => {
  try {
    const stored = localStorage.getItem(DEMO_APPOINTMENTS_KEY);
    if (!stored) return;
    const all = JSON.parse(stored);
    const updated = all.map((a) =>
      a._id === appointmentId || a.id === appointmentId ? { ...a, status: "cancelled" } : a
    );
    localStorage.setItem(DEMO_APPOINTMENTS_KEY, JSON.stringify(updated));
  } catch (err) {
    console.warn("Could not cancel appointment locally:", err);
  }
};
