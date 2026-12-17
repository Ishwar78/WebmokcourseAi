const mongoose = require("mongoose");

const courseCardSchema = new mongoose.Schema(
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
    title: {
      type: String,
      required: [true, "Card title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Card description is required"],
      trim: true,
    },
    category: {
      type: String,
      default: "General",
      trim: true,
    },
    iconImage: {
      type: String,
      default: "",
    },
    fileName: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("CourseCard", courseCardSchema);

