const courseService = require("../services/course.service");
const asyncHandler = require("../utils/asyncHandler");

const getCourses = asyncHandler(async (req, res) => {
  const result = await courseService.getCourses(req.query);

  res.status(200).json({
    success: true,
    message: "Courses fetched successfully",
    data: result,
  });
});

const getCourseById = asyncHandler(async (req, res) => {
  const course = await courseService.getCourseById(req.params.id);

  res.status(200).json({
    success: true,
    data: course,
  });
});

const createCourse = asyncHandler(async (req, res) => {
  const course = await courseService.createCourse(req.body, req.user._id);

  res.status(201).json({
    success: true,
    message: "Course created successfully",
    data: course,
  });
});

const updateCourse = asyncHandler(async (req, res) => {
  const course = await courseService.updateCourse(
    req.params.id,
    req.body,
    req.user,
  );

  res.status(200).json({
    success: true,
    message: "Course updated successfully",
    data: course,
  });
});

const deleteCourse = asyncHandler(async (req, res) => {
  const result = await courseService.deleteCourse(req.params.id, req.user);

  res.status(200).json({
    success: true,
    ...result,
  });
});

module.exports = {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
};
