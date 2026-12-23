const express = require("express");
const enrollmentController = require("../controllers/enrollment.controller");
const { protect } = require("../middleware/auth");
const verifyRole = require("../middleware/verifyRole");
const validate = require("../middleware/validate");

const {
  createEnrollmentSchema,
} = require("../validators/enrollment.validator");

const router = express.Router();

router.use(protect);

router.post(
  "/",
  verifyRole("student"),
  validate(createEnrollmentSchema),
  enrollmentController.createEnrollment,
);

router.get("/my", verifyRole("student"), enrollmentController.getMyEnrollments);

router.get("/", verifyRole("admin"), enrollmentController.getEnrollments);

router.patch(
  "/:id/status",
  verifyRole("admin"),
  enrollmentController.updateEnrollmentStatus,
);

router.delete(
  "/:id",
  verifyRole("admin"),
  enrollmentController.deleteEnrollment,
);

module.exports = router;
