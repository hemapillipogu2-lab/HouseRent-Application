// One-time script to create the first Admin account.
// Run this AFTER your .env is set up and MongoDB is connected.
//
// Usage:
//   cd backend
//   node seed/createAdmin.js

require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../models/User");

const ADMIN_NAME = "Admin";
const ADMIN_EMAIL = "admin@houserent.com";
const ADMIN_PASSWORD = "Admin@123";   // change this after first login!

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB...");

    const existing = await User.findOne({ email: ADMIN_EMAIL });
    if (existing) {
      console.log(`An account with email ${ADMIN_EMAIL} already exists.`);
      console.log(`Its current role is: ${existing.role}`);
      if (existing.role !== "admin") {
        existing.role = "admin";
        await existing.save();
        console.log("Updated that account's role to admin.");
      }
    } else {
      const admin = await User.create({
        name: ADMIN_NAME,
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
        role: "admin",
      });
      console.log("Admin account created successfully:");
      console.log(`  Email:    ${admin.email}`);
      console.log(`  Password: ${ADMIN_PASSWORD}`);
      console.log("Please log in and change this password if your app supports it.");
    }
  } catch (err) {
    console.error("Error creating admin:", err.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

run();
