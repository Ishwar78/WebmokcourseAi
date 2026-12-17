const express = require("express");
const fs = require("fs");
const path = require("path");
const multer = require("multer");
const jwt = require("jsonwebtoken");

const ScrollVideo = require("../models/ScrollVideo");

const router = express.Router();

const uploadsDir = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || ".mp4").toLowerCase();
    cb(null, `scroll-video-${Date.now()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 150 * 1024 * 1024, // 150 MB
  },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith("video/")) {
      cb(null, true);
    } else {
      cb(new Error("Only video files (MP4, WebM, MOV, OGG) are allowed"));
    }
  },
});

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

const removeFileIfExists = (fileName) => {
  if (!fileName) return;
  const targetPath = path.join(uploadsDir, path.basename(fileName));
  if (fs.existsSync(targetPath)) {
    fs.unlinkSync(targetPath);
  }
};

// Public: get all scroll videos for Home page marquee
router.get("/scroll-videos", async (_req, res) => {
  try {
    const videos = await ScrollVideo.find({}).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      videos,
    });
  } catch (error) {
    console.error("Get Scroll Videos Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch scroll videos",
    });
  }
});

// Admin: get all scroll videos
router.get("/admin/scroll-videos", verifyAdmin, async (_req, res) => {
  try {
    const videos = await ScrollVideo.find({}).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      videos,
    });
  } catch (error) {
    console.error("Admin Get Scroll Videos Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch scroll videos",
    });
  }
});

// Admin: upload a new scroll video
router.post(
  "/admin/scroll-videos",
  verifyAdmin,
  upload.single("video"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Please select a video file to upload",
        });
      }

      const video = await ScrollVideo.create({
        title: (req.body.title || "").trim() || "Scroll Video",
        videoUrl: `/uploads/${req.file.filename}`,
        fileName: req.file.filename,
        originalName: req.file.originalname || req.file.filename,
        size: req.file.size || 0,
      });

      return res.status(201).json({
        success: true,
        message: "Scroll video uploaded successfully",
        video,
      });
    } catch (error) {
      if (req.file) removeFileIfExists(req.file.filename);
      console.error("Upload Scroll Video Error:", error);
      return res.status(500).json({
        success: false,
        message: error.message || "Failed to upload scroll video",
      });
    }
  }
);

// Admin: update title or replace scroll video file
router.put(
  "/admin/scroll-videos/:id",
  verifyAdmin,
  upload.single("video"),
  async (req, res) => {
    try {
      const existing = await ScrollVideo.findById(req.params.id);
      if (!existing) {
        if (req.file) removeFileIfExists(req.file.filename);
        return res.status(404).json({
          success: false,
          message: "Scroll video not found",
        });
      }

      if (typeof req.body.title === "string" && req.body.title.trim()) {
        existing.title = req.body.title.trim();
      }

      if (req.file) {
        removeFileIfExists(existing.fileName);
        existing.fileName = req.file.filename;
        existing.originalName = req.file.originalname || req.file.filename;
        existing.videoUrl = `/uploads/${req.file.filename}`;
        existing.size = req.file.size || 0;
      }

      await existing.save();

      return res.status(200).json({
        success: true,
        message: "Scroll video updated successfully",
        video: existing,
      });
    } catch (error) {
      if (req.file) removeFileIfExists(req.file.filename);
      console.error("Update Scroll Video Error:", error);
      return res.status(500).json({
        success: false,
        message: error.message || "Failed to update scroll video",
      });
    }
  }
);

// Admin: delete scroll video
router.delete("/admin/scroll-videos/:id", verifyAdmin, async (req, res) => {
  try {
    const deleted = await ScrollVideo.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Scroll video not found",
      });
    }

    removeFileIfExists(deleted.fileName);

    return res.status(200).json({
      success: true,
      message: "Scroll video deleted successfully",
    });
  } catch (error) {
    console.error("Delete Scroll Video Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete scroll video",
    });
  }
});

module.exports = router;

