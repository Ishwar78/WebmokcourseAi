const mongoose = require("mongoose");

const highlightSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true, default: "" },
    description: { type: String, trim: true, default: "" },
  },
  { _id: false }
);

const coursePageContentSchema = new mongoose.Schema(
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
      required: true,
      unique: true,
    },
    label: { type: String, trim: true, default: "" },
    heading: { type: String, trim: true, default: "" },
    paragraph1: { type: String, trim: true, default: "" },
    paragraph2: { type: String, trim: true, default: "" },
    buttonText: { type: String, trim: true, default: "" },
    panelKicker: { type: String, trim: true, default: "" },
    panelTitle: { type: String, trim: true, default: "" },
    panelFooter: { type: String, trim: true, default: "" },
    highlights: {
      type: [highlightSchema],
      default: [],
    },
    bottomTitle: { type: String, trim: true, default: "" },
    bottomDescription: { type: String, trim: true, default: "" },
    bottomButtonText: { type: String, trim: true, default: "" },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("CoursePageContent", coursePageContentSchema);

