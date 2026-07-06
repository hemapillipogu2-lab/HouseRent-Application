const express = require("express");
const router = express.Router();
const {
  createProperty,
  getProperties,
  getPropertyById,
  updateProperty,
  deleteProperty,
  updateAvailability,
  getMyProperties,
} = require("../controllers/propertyController");
const { protect } = require("../middleware/auth");
const { authorizeRoles, requireApprovedOwner } = require("../middleware/roleCheck");

// Public - browse & search (Renter dashboard listing)
router.get("/", getProperties);
router.get("/mine", protect, authorizeRoles("owner"), getMyProperties);
router.get("/:id", getPropertyById);

// Owner only (must be approved) - CRUD on own properties
router.post("/", protect, authorizeRoles("owner"), requireApprovedOwner, createProperty);
router.put("/:id", protect, authorizeRoles("owner"), requireApprovedOwner, updateProperty);
router.delete("/:id", protect, authorizeRoles("owner"), requireApprovedOwner, deleteProperty);
router.patch(
  "/:id/availability",
  protect,
  authorizeRoles("owner"),
  requireApprovedOwner,
  updateAvailability
);

module.exports = router;
