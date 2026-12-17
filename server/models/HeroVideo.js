const mongoose = require("mongoose");

const heroVideoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      trim: true,
      default: "Home Hero Video",
    },
    fileName: {
      type: String,
      required: true,
    },
    originalName: {
      type: String,
      default: "",
    },
    url: {
      type: String,
      required: true,
    },
    mimeType: {
      type: String,
      default: "video/mp4",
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

module.exports = mongoose.model("HeroVideo", heroVideoSchema);

