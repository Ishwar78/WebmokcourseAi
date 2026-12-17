const express = require("express");
const jwt = require("jsonwebtoken");

const Announcement = require("../models/Announcement");

const router = express.Router();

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

// Public: get active announcements for top scrolling bar
router.get("/announcements", async (_req, res) => {
  try {
    const announcements = await Announcement.find({ isActive: true }).sort({
      createdAt: -1,
    });
    return res.status(200).json({
      success: true,
      announcements,
    });
  } catch (error) {
    console.error("Get Announcements Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch announcements",
    });
  }
});

// Admin: get all announcements
router.get("/admin/announcements", verifyAdmin, async (_req, res) => {
  try {
    const announcements = await Announcement.find({}).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      announcements,
    });
  } catch (error) {
    console.error("Admin Get Announcements Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch announcements",
    });
  }
});

// Admin: create announcement
router.post("/admin/announcements", verifyAdmin, async (req, res) => {
  try {
    const text = (req.body.text || "").trim();
    if (!text) {
      return res.status(400).json({
        success: false,
        message: "Announcement text is required",
      });
    }

    const announcement = await Announcement.create({
      text,
      isActive: req.body.isActive !== false,
    });

    return res.status(201).json({
      success: true,
      message: "Announcement added successfully",
      announcement,
    });
  } catch (error) {
    console.error("Create Announcement Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to add announcement",
    });
  }
});

// Admin: update announcement
router.put("/admin/announcements/:id", verifyAdmin, async (req, res) => {
  try {
    const existing = await Announcement.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Announcement not found",
      });
    }

    if (typeof req.body.text === "string" && req.body.text.trim()) {
      existing.text = req.body.text.trim();
    }
    if (typeof req.body.isActive === "boolean") {
      existing.isActive = req.body.isActive;
    }

    await existing.save();

    return res.status(200).json({
      success: true,
      message: "Announcement updated successfully",
      announcement: existing,
    });
  } catch (error) {
    console.error("Update Announcement Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to update announcement",
    });
  }
});

// Admin: delete announcement
router.delete("/admin/announcements/:id", verifyAdmin, async (req, res) => {
  try {
    const deleted = await Announcement.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Announcement not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Announcement deleted successfully",
    });
  } catch (error) {
    console.error("Delete Announcement Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete announcement",
    });
  }
});

module.exports = router;

