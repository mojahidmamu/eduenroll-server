const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const env = require("./config/env");
const routes = require("./routes");

const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Security headers
app.use(helmet());

// CORS
app.use(
  cors({
    origin: env.clientUrl,
    credentials: true,
    methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
  }),
);

// Basic rate limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 200,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

app.use("/api", apiLimiter);

// Request parsing
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));
app.use(cookieParser());

// Root API route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to EduEnroll API",
  });
});

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "EduEnroll API health is running",
    environment: env.nodeEnv,
  });
});

// Favicon
app.get("/favicon.ico", (req, res) => {
  res.status(204).end();
});

// API routes
app.use("/api", routes);

// 404 and centralized errors
app.use(notFound);
app.use(errorHandler);

module.exports = app;
