const Enrollment = require("../models/Enrollment");
const Course = require("../models/Course");
const AppError = require("../utils/AppError");
const getPagination = require("../utils/pagination");

const createEnrollment = async (studentId, courseId) => {
  const course = await Course.findOne({
    _id: courseId,
    status: "published",
  });

  if (!course) {
    throw new AppError("Published course not found", 404);
  }

  const existing = await Enrollment.findOne({
    student: studentId,
    course: courseId,
  });

  if (existing) {
    throw new AppError("You already have an enrollment for this course", 409);
  }

  return Enrollment.create({
    student: studentId,
    course: courseId,
    amount: course.price,
    status: "pending",
    paymentStatus: "unpaid",
  });
};

const getMyEnrollments = async (studentId, query) => {
  const { page, limit, skip } = getPagination(query);

  const filter = { student: studentId };

  const [enrollments, total] = await Promise.all([
    Enrollment.find(filter)
      .populate("course", "title slug thumbnail price")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    Enrollment.countDocuments(filter),
  ]);

  return {
    enrollments,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

const getEnrollments = async (query) => {
  const { page, limit, skip } = getPagination(query);

  const filter = {};

  if (query.status) {
    filter.status = query.status;
  }

  const [enrollments, total] = await Promise.all([
    Enrollment.find(filter)
      .populate("student", "name email")
      .populate("course", "title price")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    Enrollment.countDocuments(filter),
  ]);

  return {
    enrollments,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

const updateEnrollmentStatus = async (id, status) => {
  const enrollment = await Enrollment.findById(id);

  if (!enrollment) {
    throw new AppError("Enrollment not found", 404);
  }

  const allowedTransitions = {
    pending: ["cancelled"],
    confirmed: ["completed"],
    cancelled: [],
    completed: [],
  };

  if (!allowedTransitions[enrollment.status].includes(status)) {
    throw new AppError(
      `Cannot change enrollment status from ${enrollment.status} to ${status}`,
      400,
    );
  }

  enrollment.status = status;
  await enrollment.save();

  return enrollment;
};

const deleteEnrollment = async (id) => {
  const enrollment = await Enrollment.findById(id);

  if (!enrollment) {
    throw new AppError("Enrollment not found", 404);
  }

  if (enrollment.paymentStatus === "paid") {
    throw new AppError(
      "Paid enrollments cannot be deleted. Use a refund process.",
      409,
    );
  }

  await enrollment.deleteOne();

  return { message: "Enrollment deleted successfully" };
};

module.exports = {
  createEnrollment,
  getMyEnrollments,
  getEnrollments,
  updateEnrollmentStatus,
  deleteEnrollment,
};
