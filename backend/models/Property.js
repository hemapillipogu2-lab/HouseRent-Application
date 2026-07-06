const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    propertyType: {
      type: String,
      enum: ["apartment", "house", "villa", "studio", "pg", "commercial"],
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    location: {
      address: String,
      city: { type: String, required: true },
      state: String,
      pincode: String,
    },
    size: {
      type: Number, // in sq. ft.
    },
    bedrooms: {
      type: Number,
      default: 0,
    },
    bathrooms: {
      type: Number,
      default: 0,
    },
    amenities: [
      {
        type: String, // e.g. "pet-friendly", "pool", "garage", "wifi"
      },
    ],
    images: [
      {
        type: String, // file paths / URLs
      },
    ],
    availability: {
      type: String,
      enum: ["available", "booked", "unavailable"],
      default: "available",
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  { timestamps: true }
);

// Text index to support search across common fields
propertySchema.index({
  title: "text",
  description: "text",
  "location.city": "text",
});

module.exports = mongoose.model("Property", propertySchema);
