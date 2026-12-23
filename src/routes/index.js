const express = require("express");
const router = express.Router();

const authRoutes = require("./auth.routes");
const courseRoutes = require("./course.routes");
const enrollmentRoutes = require("./enrollment.routes");
const paymentRoutes = require("./payment.routes");
const adminRoutes = require("./admin.routes");


router.use("/auth", authRoutes);
router.use("/courses", courseRoutes);
router.use("/enrollments", enrollmentRoutes);
router.use("/payments", paymentRoutes);
router.use("/admin", adminRoutes);

module.exports = router;
