const User = require("../models/User");
const Payment = require("../models/Payment");
const AppError = require("../utils/AppError");
const getPagination = require("../utils/pagination");

const getUsers = async (query) => {
  const { page, limit, skip } = getPagination(query);

  const filter = {};

  if (query.search) {
    const search = String(query.search).trim().slice(0, 100);

    filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
    ];
  }

  if (query.role) {
    filter.role = query.role;
  }

  const [users, total] = await Promise.all([
    User.find(filter)
      .select("-__v")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    User.countDocuments(filter),
  ]);

  return {
    users,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

const updateUserRole = async (id, role, currentAdminId) => {
  if (id === currentAdminId.toString()) {
    throw new AppError("You cannot change your own role", 400);
  }

  const user = await User.findById(id);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  user.role = role;
  await user.save();

  return user;
};

const updateUserBlockStatus = async (id, isBlocked, currentAdminId) => {
  if (id === currentAdminId.toString()) {
    throw new AppError("You cannot block your own account", 400);
  }

  const user = await User.findById(id);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  user.isBlocked = isBlocked;
  await user.save();

  return user;
};

const getPayments = async (query) => {
  const { page, limit, skip } = getPagination(query);

  const [payments, total] = await Promise.all([
    Payment.find({})
      .populate("student", "name email")
      .populate({
        path: "enrollment",
        populate: { path: "course", select: "title" },
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    Payment.countDocuments(),
  ]);

  return {
    payments,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

module.exports = {
  getUsers,
  updateUserRole,
  updateUserBlockStatus,
  getPayments,
};
