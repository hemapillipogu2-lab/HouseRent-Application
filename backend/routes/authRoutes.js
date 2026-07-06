const express = require("express");
const router = express.Router();
const {
  registerUser,
  loginUser,
  getProfile,
  requestOwnerRole,
} = require("../controllers/authController");
const { protect } = require("../middleware/auth");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, getProfile);
router.post("/request-owner", protect, requestOwnerRole);

module.exports = router;
