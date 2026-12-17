
const dns = require("dns");
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;

    if (!mongoURI) {
      throw new Error("MONGODB_URI is missing in server/.env");
    }

    // Use public DNS resolvers when SRV lookup is refused by local DNS
    if (mongoURI.startsWith("mongodb+srv://")) {
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
    }

    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log("=================================");
    console.log("MongoDB Connected Successfully!");
    console.log("Database Host:", conn.connection.host);
    console.log("Database Name:", conn.connection.name);
    console.log("=================================");

  } catch (error) {
    console.error("MongoDB Connection Failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
