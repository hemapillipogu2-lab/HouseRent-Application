const express = require("express");
const router = express.Router();
const {
  createBooking,
  getMyBookings,
  getReceivedBookings,
  updateBookingStatus,
} = require("../controllers/bookingController");
const { protect } = require("../middleware/auth");
const { authorizeRoles } = require("../middleware/roleCheck");

router.post("/", protect, authorizeRoles("renter"), createBooking);
router.get("/mine", protect, authorizeRoles("renter"), getMyBookings);
router.get("/received", protect, authorizeRoles("owner"), getReceivedBookings);
router.patch("/:id/status", protect, authorizeRoles("owner"), updateBookingStatus);

module.exports = router;
