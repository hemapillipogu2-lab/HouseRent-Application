const Booking = require("../models/Booking");
const Property = require("../models/Property");

// @desc   Renter submits interest / booking request via the "Get Info" form
// @route  POST /api/bookings
const createBooking = async (req, res) => {
  try {
    const { propertyId, fullName, phone, message, preferredMoveInDate } = req.body;

    const property = await Property.findById(propertyId);
    if (!property) return res.status(404).json({ message: "Property not found" });

    const booking = await Booking.create({
      property: property._id,
      renter: req.user._id,
      owner: property.owner,
      renterDetails: { fullName, phone, message, preferredMoveInDate },
      status: "pending",
    });

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Get bookings made by the logged-in renter
// @route  GET /api/bookings/mine
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ renter: req.user._id })
      .populate("property", "title price location images")
      .populate("owner", "name email phone")
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Get booking requests received by the logged-in owner
// @route  GET /api/bookings/received
const getReceivedBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ owner: req.user._id })
      .populate("property", "title price location")
      .populate("renter", "name email phone")
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Owner approves/rejects a booking request
// @route  PATCH /api/bookings/:id/status
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body; // "approved" | "rejected"
    const booking = await Booking.findById(req.params.id);

    if (!booking) return res.status(404).json({ message: "Booking not found" });

    if (booking.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to update this booking" });
    }

    booking.status = status;
    await booking.save();

    if (status === "approved") {
      await Property.findByIdAndUpdate(booking.property, { availability: "booked" });
    }

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createBooking, getMyBookings, getReceivedBookings, updateBookingStatus };
