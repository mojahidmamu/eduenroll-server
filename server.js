require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./src/config/db");

const app = express();

//   Global Middleware
app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json()); // parse JSON bodies

app.get("/", (req, res) => {
  res.json({
    status: "ok",
    message: "Course Enrollment API is running 🚀",
    time: new Date().toISOString(),
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "course-enrollment-server is healthy",
    uptime: process.uptime(),
  });
});

// ---------- 404 Handler ----------
// This runs if no route matched above
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// ---------- Global Error Handler ----------
// This catches errors thrown inside routes
app.use((err, req, res, next) => {
  console.error("❌ Error:", err.message);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// ---------- Start Server ----------
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
};

startServer();
