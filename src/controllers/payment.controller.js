const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");

const createCheckoutSession = asyncHandler(async (req, res) => {
  // Connect this endpoint to the SSLCommerz sandbox service
  // before enabling it in the frontend.
  throw new AppError("Payment gateway is not configured yet", 503);
});

const paymentWebhook = asyncHandler(async (req, res) => {
  // The provider callback must be verified server-to-server.
  // Never trust callback fields without provider validation.
  throw new AppError("Payment verification is not configured yet", 503);
});

module.exports = {
  createCheckoutSession,
  paymentWebhook,
};
