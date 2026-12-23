
const express = require("express");

const { protect } = require("../middleware/auth");
const {
  getCurrentUser,
} = require("../controllers/auth.controller");

const router = express.Router();

// Firebase-authenticated user + MongoDB synchronization
router.get("/me", protect, getCurrentUser);

module.exports = router;
