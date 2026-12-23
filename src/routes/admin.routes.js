const express = require("express");
const adminController = require("../controllers/admin.controller");
const { protect } = require("../middleware/auth");
const verifyRole = require("../middleware/verifyRole");

const router = express.Router();

router.use(protect, verifyRole("admin"));

router.get("/users", adminController.getUsers);

router.patch("/users/:id/role", adminController.updateUserRole);

router.patch("/users/:id/block", adminController.updateUserBlockStatus);

router.get("/payments", adminController.getPayments);

module.exports = router;
