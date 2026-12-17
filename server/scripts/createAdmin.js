
require("dotenv").config({
  path: require("path").join(__dirname, "../.env"),
});

const dns = require("dns");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const Admin = require("../models/Admin");

const createAdmin = async () => {
  try {
    const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD, MONGODB_URI } = process.env;

    if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error("Admin credentials missing in .env");
    }

    if (ADMIN_PASSWORD.length < 12) {
      throw new Error("Admin password must be at least 12 characters");
    }

    if (MONGODB_URI && MONGODB_URI.startsWith("mongodb+srv://")) {
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
    }

    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
    });

    const existingAdmin = await Admin.findOne({
      email: ADMIN_EMAIL.trim().toLowerCase(),
    });

    if (existingAdmin) {
      console.log("Admin already exists!");
      return;
    }

    const hashedPassword = await bcrypt.hash(
      ADMIN_PASSWORD,
      12
    );

    const admin = await Admin.create({
      name: ADMIN_NAME,
      email: ADMIN_EMAIL.trim().toLowerCase(),
      password: hashedPassword,
      role: "admin",
      isActive: true,
    });

    console.log("================================");
    console.log("ADMIN CREATED SUCCESSFULLY");
    console.log("Admin ID:", admin._id);
    console.log("Admin Email:", admin.email);
    console.log("Password: Securely hashed");
    console.log("================================");

  } catch (error) {
    console.error("Admin Creation Failed:", error.message);
    process.exitCode = 1;

  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
