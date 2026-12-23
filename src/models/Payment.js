const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    enrollment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Enrollment",
      required: true,
    },

    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    transactionId: {
      type: String,
      required: true,
      unique: true,
    },

    provider: {
      type: String,
      default: "sslcommerz",
    },

    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    currency: {
      type: String,
      default: "BDT",
    },

    status: {
      type: String,
      enum: [
        "initiated",
        "pending",
        "success",
        "failed",
        "cancelled",
        "refunded",
      ],
      default: "initiated",
    },

    providerTransactionId: {
      type: String,
      default: "",
    },

    validationData: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Payment", paymentSchema);
