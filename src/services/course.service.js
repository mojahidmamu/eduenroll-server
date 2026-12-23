const Course = require("../models/Course");
const Enrollment = require("../models/Enrollment");
const AppError = require("../utils/AppError");
const getPagination = require("../utils/pagination");

const getCourses = async (query) => {
  const { page, limit, skip } = getPagination(query);

  const filter = { status: "published" };

  if (query.search) {
    const search = String(query.search).trim().slice(0, 100);
    filter.$text = { $search: search };
  }

  if (query.category) {
    filter.category = String(query.category).trim();
  }

  const sortOptions = {
    newest: { createdAt: -1 },
    oldest: { createdAt: 1 },
    price_asc: { price: 1 },
    price_desc: { price: -1 },
    popular: { enrollmentCount: -1 },
  };

  const sort = sortOptions[query.sort] || sortOptions.newest;

  const [courses, total] = await Promise.all([
    Course.find(filter)
      .populate("instructor", "name photoURL")
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean(),

    Course.countDocuments(filter),
  ]);

  return {
    courses,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

const getCourseById = async (id) => {
  const course = await Course.findOne({
    _id: id,
    status: "published",
  }).populate("instructor", "name photoURL");

  if (!course) {
    throw new AppError("Course not found", 404);
  }

  return course;
};

const createCourse = async (data, instructorId) => {
  const existing = await Course.findOne({ slug: data.slug });

  if (existing) {
    throw new AppError("A course with this slug already exists", 409);
  }

  return Course.create({
    ...data,
    instructor: instructorId,
  });
};

const updateCourse = async (id, data, user) => {
  const course = await Course.findById(id);

  if (!course) {
    throw new AppError("Course not found", 404);
  }

  if (
    user.role !== "admin" &&
    course.instructor.toString() !== user._id.toString()
  ) {
    throw new AppError("You cannot update this course", 403);
  }

  if (data.slug && data.slug !== course.slug) {
    const existing = await Course.findOne({ slug: data.slug });

    if (existing) {
      throw new AppError("Course slug already exists", 409);
    }
  }

  Object.assign(course, data);
  await course.save();

  return course;
};

const deleteCourse = async (id, user) => {
  const course = await Course.findById(id);

  if (!course) {
    throw new AppError("Course not found", 404);
  }

  if (
    user.role !== "admin" &&
    course.instructor.toString() !== user._id.toString()
  ) {
    throw new AppError("You cannot delete this course", 403);
  }

  const activeEnrollment = await Enrollment.exists({
    course: id,
    status: { $in: ["pending", "confirmed"] },
  });

  if (activeEnrollment) {
    throw new AppError(
      "Cannot delete a course with active enrollments. Archive it instead.",
      409,
    );
  }

  await course.deleteOne();

  return { message: "Course deleted successfully" };
};

module.exports = {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
};
