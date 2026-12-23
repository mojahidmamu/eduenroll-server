const express = require("express");
const courseController = require("../controllers/course.controller");
const { protect } = require("../middleware/auth");
const verifyRole = require("../middleware/verifyRole");
const validate = require("../middleware/validate");

const {
  createCourseSchema,
  updateCourseSchema,
} = require("../validators/course.validator");

const router = express.Router();

// Public course browsing
router.get("/", courseController.getCourses);
router.get("/:id", courseController.getCourseById);

// Instructor and admin course management
router.post(
  "/",
  protect,
  verifyRole("instructor", "admin"),
  validate(createCourseSchema),
  courseController.createCourse,
);

router.patch(
  "/:id",
  protect,
  verifyRole("instructor", "admin"),
  validate(updateCourseSchema),
  courseController.updateCourse,
);

router.delete(
  "/:id",
  protect,
  verifyRole("instructor", "admin"),
  courseController.deleteCourse,
);

module.exports = router;
