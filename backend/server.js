console.log("RUNNING UPDATED SERVER FILE");

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./db");

const app = express();

// =====================================================
// CORS CONFIGURATION
// =====================================================

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Handle preflight requests
app.options("*", cors());

// =====================================================
// BODY PARSING
// =====================================================

app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ extended: true }));

// =====================================================
// HEALTH CHECK
// =====================================================

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "DermaVision AI backend is running",
  });
});

// =====================================================
// PORT
// =====================================================

const PORT = process.env.PORT || 5000;

// =====================================================
// START SERVER
// =====================================================

const startServer = async () => {
  try {
    // -------------------------------------------------
    // CONNECT TO MONGODB
    // -------------------------------------------------

    try {
      await connectDB();
      console.log("MongoDB connected successfully");
    } catch (dbError) {
      console.error(
        "MongoDB connection failed:",
        dbError.message
      );

      console.log(
        "Server will continue running, but database features may not work."
      );
    }

    // -------------------------------------------------
    // PREDICTION ROUTES
    // -------------------------------------------------

    const predictRoutes = require("./routes/predictRoutes");

    app.use("/api/quickcheck", predictRoutes);

    // -------------------------------------------------
    // AUTH ROUTES
    // -------------------------------------------------

    const authRoutes = require("./routes/authRoutes");

    app.use("/api/auth", authRoutes);

    // -------------------------------------------------
    // CLINIC ROUTES
    // -------------------------------------------------

    const clinicRoutes = require("./routes/clinicRoutes");

    app.use("/api/clinics", clinicRoutes);

    // -------------------------------------------------
    // APPOINTMENT ROUTES
    // -------------------------------------------------

    const appointmentRoutes = require("./routes/appointmentRoutes");

    app.use("/api/appointments", appointmentRoutes);

    // -------------------------------------------------
    // NOTIFICATION ROUTES
    // -------------------------------------------------

    const notificationRoutes = require("./routes/notificationRoutes");

    app.use("/api/notifications", notificationRoutes);

    // -------------------------------------------------
    // AI CHAT ASSISTANT ROUTES (100% Free & Local)
    // -------------------------------------------------

    const chatRoutes = require("./routes/chatRoutes");

    app.use("/api/chat", chatRoutes);

    // -------------------------------------------------
    // START EXPRESS SERVER
    // -------------------------------------------------

    app.listen(PORT, () => {
      console.log("========================================");
      console.log(`Express server running on port ${PORT}`);
      console.log(
        "CNN prediction route: /api/quickcheck/predict"
      );
      console.log(
        "Health check: http://localhost:5000/api/health"
      );
      console.log("========================================");
    });
  } catch (error) {
    console.error(
      "Server startup failed:",
      error.message
    );
  }
};

// =====================================================
// RUN SERVER
// =====================================================

startServer();