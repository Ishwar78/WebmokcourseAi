const mongoose = require("mongoose");

const scrollVideoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      trim: true,
      default: "Scroll Video",
    },
    videoUrl: {
      type: String,
      required: true,
    },
    fileName: {
      type: String,
      required: true,
    },
    originalName: {
      type: String,
      default: "",
    },
    size: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("ScrollVideo", scrollVideoSchema);

