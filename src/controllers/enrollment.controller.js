const enrollmentService = require("../services/enrollment.service");
const asyncHandler = require("../utils/asyncHandler");

const createEnrollment = asyncHandler(async (req, res) => {
  const enrollment = await enrollmentService.createEnrollment(
    req.user._id,
    req.body.courseId,
  );

  res.status(201).json({
    success: true,
    message: "Enrollment created. Complete payment to confirm it.",
    data: enrollment,
  });
});

const getMyEnrollments = asyncHandler(async (req, res) => {
  const result = await enrollmentService.getMyEnrollments(
    req.user._id,
    req.query,
  );

  res.status(200).json({
    success: true,
    data: result.enrollments,
    pagination: result.pagination,
  });
});

const getEnrollments = asyncHandler(async (req, res) => {
  const result = await enrollmentService.getEnrollments(req.query);

  res.status(200).json({
    success: true,
    data: result.enrollments,
    pagination: result.pagination,
  });
});

const updateEnrollmentStatus = asyncHandler(async (req, res) => {
  const enrollment = await enrollmentService.updateEnrollmentStatus(
    req.params.id,
    req.body.status,
  );

  res.status(200).json({
    success: true,
    data: enrollment,
  });
});

const deleteEnrollment = asyncHandler(async (req, res) => {
  const result = await enrollmentService.deleteEnrollment(req.params.id);

  res.status(200).json({
    success: true,
    ...result,
  });
});

module.exports = {
  createEnrollment,
  getMyEnrollments,
  getEnrollments,
  updateEnrollmentStatus,
  deleteEnrollment,
};
