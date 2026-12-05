require("dotenv").config();
const connectDB = require("../config/db");
const User = require("../models/User");

async function run() {
  try {
    await connectDB();
    const name = process.env.ADMIN_NAME;
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!name || !email || !password) {
      throw new Error("Set ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD in .env");
    }
    if (password.length < 12) {
      throw new Error("ADMIN_PASSWORD must be at least 12 characters");
    }

    const existing = await User.findOne({ email });
    if (existing) {
      console.log("An account with this admin email already exists.");
    } else {
      await User.create({ name, email, password, role: "admin" });
      console.log("Admin account created successfully.");
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    const mongoose = require("mongoose");
    await mongoose.connection.close();
  }
}

run();
