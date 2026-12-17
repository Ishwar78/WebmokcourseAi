const mongoose = require("mongoose");

const contactInfoSchema = new mongoose.Schema(
  {
    phone: {
      type: String,
      default: "+91 98765 43210",
      trim: true,
    },
    phoneLink: {
      type: String,
      default: "+919876543210",
      trim: true,
    },
    whatsapp: {
      type: String,
      default: "919876543210",
      trim: true,
    },
    whatsappLink: {
      type: String,
      default: "https://wa.me/919876543210",
      trim: true,
    },
    email: {
      type: String,
      default: "hello@example.com",
      trim: true,
    },
    address: {
      type: String,
      default: "Webmok, Rohtak, Haryana, India",
      trim: true,
    },
    mapLink: {
      type: String,
      default: "https://www.google.com/maps",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("ContactInfo", contactInfoSchema);

