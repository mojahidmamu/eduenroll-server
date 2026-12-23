const express = require("express");
const paymentController = require("../controllers/payment.controller");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.post(
  "/create-checkout-session",
  protect,
  paymentController.createCheckoutSession,
);

// Provider callbacks are normally public routes because the provider
// cannot send your Firebase user's Authorization header.
// Verify the callback with the provider's server-side API instead.
router.post("/webhook", paymentController.paymentWebhook);

module.exports = router;
