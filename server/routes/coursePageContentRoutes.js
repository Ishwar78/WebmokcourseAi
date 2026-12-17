const express = require("express");
const jwt = require("jsonwebtoken");

const CoursePageContent = require("../models/CoursePageContent");

const router = express.Router();

const VALID_PAGES = new Set([
  "ai-tools",
  "digital-marketing",
  "web-development",
  "graphic-designing",
  "video-editing",
]);

const verifyAdmin = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    req.admin = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

// Public: get content section for a navbar page
router.get("/course-page-content", async (req, res) => {
  try {
    const { pageKey } = req.query;
    if (!pageKey || !VALID_PAGES.has(pageKey)) {
      return res.status(400).json({
        success: false,
        message: "Valid pageKey is required",
      });
    }

    const content = await CoursePageContent.findOne({ pageKey });
    return res.status(200).json({
      success: true,
      content: content || null,
    });
  } catch (error) {
    console.error("Get Course Page Content Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch page content",
    });
  }
});

// Admin: create or update content section for a navbar page
router.put(
  "/admin/course-page-content/:pageKey",
  verifyAdmin,
  async (req, res) => {
    try {
      const { pageKey } = req.params;
      if (!VALID_PAGES.has(pageKey)) {
        return res.status(400).json({
          success: false,
          message: "Invalid pageKey",
        });
      }

      const payload = {
        pageKey,
        label: (req.body.label || "").trim(),
        heading: (req.body.heading || "").trim(),
        paragraph1: (req.body.paragraph1 || "").trim(),
        paragraph2: (req.body.paragraph2 || "").trim(),
        buttonText: (req.body.buttonText || "").trim(),
        panelKicker: (req.body.panelKicker || "").trim(),
        panelTitle: (req.body.panelTitle || "").trim(),
        panelFooter: (req.body.panelFooter || "").trim(),
        highlights: Array.isArray(req.body.highlights)
          ? req.body.highlights.map((h) => ({
              title: (h.title || "").trim(),
              description: (h.description || "").trim(),
            }))
          : [],
        bottomTitle: (req.body.bottomTitle || "").trim(),
        bottomDescription: (req.body.bottomDescription || "").trim(),
        bottomButtonText: (req.body.bottomButtonText || "").trim(),
      };

      const content = await CoursePageContent.findOneAndUpdate(
        { pageKey },
        payload,
        { new: true, upsert: true, runValidators: true }
      );

      return res.status(200).json({
        success: true,
        message: "Page content updated successfully",
        content,
      });
    } catch (error) {
      console.error("Update Course Page Content Error:", error);
      return res.status(500).json({
        success: false,
        message: error.message || "Failed to update page content",
      });
    }
  }
);

module.exports = router;

