const mongoose = require("mongoose");

const generalInquirySchema = new mongoose.Schema(
  {
    source: {
      type: String,
      enum: ["book-now", "home-hero", "home-popup", "contact-page"],
      required: [true, "Inquiry source is required"],
    },
    sourceLabel: {
      type: String,
      required: true,
      trim: true,
    },
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    mobile: {
      type: String,
      default: "",
      trim: true,
    },
    email: {
      type: String,
      default: "",
      trim: true,
      lowercase: true,
    },
    subject: {
      type: String,
      default: "",
      trim: true,
    },
    preferredDate: {
      type: String,
      default: "",
      trim: true,
    },
    company: {
      type: String,
      default: "",
      trim: true,
    },
    budget: {
      type: String,
      default: "",
      trim: true,
    },
    message: {
      type: String,
      default: "",
      trim: true,
    },
    status: {
      type: String,
      enum: ["New", "Contacted", "Reviewed", "Rejected"],
      default: "New",
    },
    reason: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("GeneralInquiry", generalInquirySchema);

