const mongoose = require("mongoose");

const pageInquirySchema = new mongoose.Schema(
  {
    pageKey: {
      type: String,
      enum: [
        "ai-tools",
        "digital-marketing",
        "web-development",
        "graphic-designing",
        "video-editing",
      ],
      required: [true, "Page key is required"],
    },
    pageLabel: {
      type: String,
      required: true,
      trim: true,
    },
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      default: "",
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      default: "",
      trim: true,
    },
    company: {
      type: String,
      default: "",
      trim: true,
    },
    interest: {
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

module.exports = mongoose.model("PageInquiry", pageInquirySchema);

