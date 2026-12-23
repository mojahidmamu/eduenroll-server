const adminService = require("../services/admin.service");
const asyncHandler = require("../utils/asyncHandler");

const getUsers = asyncHandler(async (req, res) => {
  const result = await adminService.getUsers(req.query);

  res.status(200).json({
    success: true,
    data: result.users,
    pagination: result.pagination,
  });
});

const updateUserRole = asyncHandler(async (req, res) => {
  const user = await adminService.updateUserRole(
    req.params.id,
    req.body.role,
    req.user._id,
  );

  res.status(200).json({
    success: true,
    message: "User role updated successfully",
    data: user,
  });
});

const updateUserBlockStatus = asyncHandler(async (req, res) => {
  const user = await adminService.updateUserBlockStatus(
    req.params.id,
    req.body.isBlocked,
    req.user._id,
  );

  res.status(200).json({
    success: true,
    message: "User account status updated successfully",
    data: user,
  });
});

const getPayments = asyncHandler(async (req, res) => {
  const result = await adminService.getPayments(req.query);

  res.status(200).json({
    success: true,
    data: result.payments,
    pagination: result.pagination,
  });
});

module.exports = {
  getUsers,
  updateUserRole,
  updateUserBlockStatus,
  getPayments,
};
