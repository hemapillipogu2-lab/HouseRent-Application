const express = require("express");
const router = express.Router();
const {
  getOwnerRequests,
  decideOwnerRequest,
  getAllUsers,
  toggleUserStatus,
  getPlatformStats,
} = require("../controllers/adminController");
const { protect } = require("../middleware/auth");
const { authorizeRoles } = require("../middleware/roleCheck");

router.use(protect, authorizeRoles("admin"));

router.get("/owner-requests", getOwnerRequests);
router.patch("/owner-requests/:id", decideOwnerRequest);
router.get("/users", getAllUsers);
router.patch("/users/:id/status", toggleUserStatus);
router.get("/stats", getPlatformStats);

module.exports = router;
