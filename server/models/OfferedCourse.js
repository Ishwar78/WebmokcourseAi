const mongoose = require("mongoose");

const offeredCourseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Course title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Course description is required"],
      trim: true,
    },
    videoUrl: {
      type: String,
      required: [true, "Course video is required"],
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

module.exports = mongoose.model("OfferedCourse", offeredCourseSchema);

