const User = require("../models/User");
const Property = require("../models/Property");
const Booking = require("../models/Booking");

// @desc   Get all users pending owner approval
// @route  GET /api/admin/owner-requests
const getOwnerRequests = async (req, res) => {
  try {
    const requests = await User.find({ role: "owner", ownerStatus: "pending" }).select(
      "-password"
    );
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Approve or reject an owner request
// @route  PATCH /api/admin/owner-requests/:id
const decideOwnerRequest = async (req, res) => {
  try {
    const { decision } = req.body; // "approved" | "rejected"
    const user = await User.findById(req.params.id);

    if (!user) return res.status(404).json({ message: "User not found" });

    user.ownerStatus = decision;
    if (decision === "rejected") user.role = "renter";
    await user.save();

    res.json({ message: `Owner request ${decision}`, user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Get all users on the platform
// @route  GET /api/admin/users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Activate / deactivate a user (enforce platform policy)
// @route  PATCH /api/admin/users/:id/status
const toggleUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.isActive = !user.isActive;
    await user.save();

    res.json({ message: `User is now ${user.isActive ? "active" : "disabled"}`, user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Platform-wide stats for admin dashboard
// @route  GET /api/admin/stats
const getPlatformStats = async (req, res) => {
  try {
    const [totalUsers, totalOwners, totalRenters, totalProperties, totalBookings, pendingOwners] =
      await Promise.all([
        User.countDocuments(),
        User.countDocuments({ role: "owner", ownerStatus: "approved" }),
        User.countDocuments({ role: "renter" }),
        Property.countDocuments(),
        Booking.countDocuments(),
        User.countDocuments({ role: "owner", ownerStatus: "pending" }),
      ]);

    res.json({ totalUsers, totalOwners, totalRenters, totalProperties, totalBookings, pendingOwners });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getOwnerRequests,
  decideOwnerRequest,
  getAllUsers,
  toggleUserStatus,
  getPlatformStats,
};
