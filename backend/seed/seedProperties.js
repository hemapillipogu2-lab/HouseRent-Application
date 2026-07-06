// Script to seed sample properties into the database
// Usage:
//   cd backend
//   node seed/seedProperties.js

require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../models/User");
const Property = require("../models/Property");

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB...");

    // First, create a sample owner if not exists
    let owner = await User.findOne({ email: "owner@houserent.com" });
    if (!owner) {
      owner = await User.create({
        name: "John Owner",
        email: "owner@houserent.com",
        password: "Owner@123",
        phone: "9876543210",
        role: "owner",
        ownerStatus: "approved",
      });
      console.log("Created sample owner account");
    }

    // Clear existing properties
    await Property.deleteMany({});
    console.log("Cleared existing properties");

    const sampleProperties = [
      {
        owner: owner._id,
        title: "Modern 2BHK Apartment",
        description: "Spacious and modern apartment with great amenities",
        propertyType: "apartment",
        price: 25000,
        location: {
          address: "123 Main Street",
          city: "New Delhi",
          state: "Delhi",
          pincode: "110001",
        },
        size: 1200,
        bedrooms: 2,
        bathrooms: 2,
        amenities: ["wifi", "parking", "gym", "pool"],
        status: "active",
        availability: "available",
      },
      {
        owner: owner._id,
        title: "Cozy 1BHK in Mumbai",
        description: "Perfect for single professionals or couples",
        propertyType: "apartment",
        price: 35000,
        location: {
          address: "456 Marine Drive",
          city: "Mumbai",
          state: "Maharashtra",
          pincode: "400020",
        },
        size: 800,
        bedrooms: 1,
        bathrooms: 1,
        amenities: ["wifi", "parking", "security"],
        status: "active",
        availability: "available",
      },
      {
        owner: owner._id,
        title: "Beautiful Villa in Bangalore",
        description: "Luxury villa with garden and swimming pool",
        propertyType: "villa",
        price: 75000,
        location: {
          address: "789 Tech Park Road",
          city: "Bangalore",
          state: "Karnataka",
          pincode: "560001",
        },
        size: 3500,
        bedrooms: 4,
        bathrooms: 3,
        amenities: ["pool", "garden", "garage", "wifi"],
        status: "active",
        availability: "available",
      },
      {
        owner: owner._id,
        title: "Studio Apartment - Pune",
        description: "Compact studio perfect for students",
        propertyType: "studio",
        price: 12000,
        location: {
          address: "321 University Road",
          city: "Pune",
          state: "Maharashtra",
          pincode: "411001",
        },
        size: 450,
        bedrooms: 0,
        bathrooms: 1,
        amenities: ["wifi", "security"],
        status: "active",
        availability: "available",
      },
      {
        owner: owner._id,
        title: "3BHK House in Hyderabad",
        description: "Spacious family house with backyard",
        propertyType: "house",
        price: 45000,
        location: {
          address: "654 Park Lane",
          city: "Hyderabad",
          state: "Telangana",
          pincode: "500001",
        },
        size: 2000,
        bedrooms: 3,
        bathrooms: 2,
        amenities: ["garage", "garden", "security"],
        status: "active",
        availability: "available",
      },
      {
        owner: owner._id,
        title: "PG Room in Delhi",
        description: "Affordable PG room with meals included",
        propertyType: "pg",
        price: 8000,
        location: {
          address: "987 South Delhi",
          city: "New Delhi",
          state: "Delhi",
          pincode: "110016",
        },
        size: 200,
        bedrooms: 1,
        bathrooms: 1,
        amenities: ["wifi", "meals", "laundry"],
        status: "active",
        availability: "available",
      },
      {
        owner: owner._id,
        title: "Luxury 2BHK in Gurgaon",
        description: "High-end apartment with premium amenities",
        propertyType: "apartment",
        price: 50000,
        location: {
          address: "111 Corporate Tower",
          city: "Gurgaon",
          state: "Haryana",
          pincode: "122001",
        },
        size: 1500,
        bedrooms: 2,
        bathrooms: 2,
        amenities: ["wifi", "gym", "pool", "parking", "security"],
        status: "active",
        availability: "available",
      },
      {
        owner: owner._id,
        title: "Commercial Space in Kolkata",
        description: "Prime commercial space for office or retail",
        propertyType: "commercial",
        price: 60000,
        location: {
          address: "222 Business District",
          city: "Kolkata",
          state: "West Bengal",
          pincode: "700001",
        },
        size: 2500,
        bedrooms: 0,
        bathrooms: 3,
        amenities: ["parking", "security", "wifi"],
        status: "active",
        availability: "available",
      },
    ];

    const inserted = await Property.insertMany(sampleProperties);
    console.log(`✅ Successfully seeded ${inserted.length} properties!`);
    console.log("Sample properties added to database");
  } catch (err) {
    console.error("❌ Error seeding properties:", err.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

run();
