const mongoose = require("mongoose");

const testimonialSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["video", "written"],
      required: true,
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
    name: {
      type: String,
      trim: true,
      default: "",
    },
    videoUrl: {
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

module.exports = mongoose.model("Testimonial", testimonialSchema);

