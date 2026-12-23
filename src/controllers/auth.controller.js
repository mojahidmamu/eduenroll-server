const asyncHandler = require("../utils/asyncHandler");

const getCurrentUser = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    message: "User profile retrieved successfully.",
    data: {
      user: req.user,
    },
  });
});

module.exports = {
  getCurrentUser,
};
