const express = require("express");
const fs = require("fs");
const path = require("path");
const multer = require("multer");
const jwt = require("jsonwebtoken");

const HeroVideo = require("../models/HeroVideo");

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
    cb(null, `hero-video-${Date.now()}${ext}`);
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

// Public: get active hero video
router.get("/hero-video", async (_req, res) => {
  try {
    const video = await HeroVideo.findOne().sort({ updatedAt: -1 });
    return res.status(200).json({
      success: true,
      video: video || null,
    });
  } catch (error) {
    console.error("Get Hero Video Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch hero video",
    });
  }
});

// Admin: upload or replace hero video
router.post(
  "/admin/hero-video",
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

      const existing = await HeroVideo.findOne().sort({ updatedAt: -1 });
      if (existing) {
        removeFileIfExists(existing.fileName);
        await HeroVideo.deleteMany({});
      }

      const video = await HeroVideo.create({
        title: (req.body.title || "").trim() || "Home Hero Video",
        fileName: req.file.filename,
        originalName: req.file.originalname || req.file.filename,
        url: `/uploads/${req.file.filename}`,
        mimeType: req.file.mimetype || "video/mp4",
        size: req.file.size || 0,
      });

      return res.status(201).json({
        success: true,
        message: "Hero video uploaded successfully",
        video,
      });
    } catch (error) {
      if (req.file) {
        removeFileIfExists(req.file.filename);
      }
      console.error("Upload Hero Video Error:", error);
      return res.status(500).json({
        success: false,
        message: error.message || "Failed to upload hero video",
      });
    }
  }
);

// Admin: edit title and/or replace video file
router.put(
  "/admin/hero-video",
  verifyAdmin,
  upload.single("video"),
  async (req, res) => {
    try {
      const existing = await HeroVideo.findOne().sort({ updatedAt: -1 });

      if (!existing && !req.file) {
        return res.status(404).json({
          success: false,
          message: "No uploaded hero video found to edit. Please upload a video first.",
        });
      }

      if (!existing && req.file) {
        const created = await HeroVideo.create({
          title: (req.body.title || "").trim() || "Home Hero Video",
          fileName: req.file.filename,
          originalName: req.file.originalname || req.file.filename,
          url: `/uploads/${req.file.filename}`,
          mimeType: req.file.mimetype || "video/mp4",
          size: req.file.size || 0,
        });

        return res.status(200).json({
          success: true,
          message: "Hero video updated successfully",
          video: created,
        });
      }

      if (req.file) {
        removeFileIfExists(existing.fileName);
        existing.fileName = req.file.filename;
        existing.originalName = req.file.originalname || req.file.filename;
        existing.url = `/uploads/${req.file.filename}`;
        existing.mimeType = req.file.mimetype || "video/mp4";
        existing.size = req.file.size || 0;
      }

      if (typeof req.body.title === "string" && req.body.title.trim()) {
        existing.title = req.body.title.trim();
      }

      await existing.save();

      return res.status(200).json({
        success: true,
        message: "Hero video updated successfully",
        video: existing,
      });
    } catch (error) {
      if (req.file) {
        removeFileIfExists(req.file.filename);
      }
      console.error("Update Hero Video Error:", error);
      return res.status(500).json({
        success: false,
        message: error.message || "Failed to update hero video",
      });
    }
  }
);

// Admin: delete uploaded hero video (reverts home page to default)
router.delete("/admin/hero-video", verifyAdmin, async (_req, res) => {
  try {
    const allVideos = await HeroVideo.find({});
    for (const item of allVideos) {
      removeFileIfExists(item.fileName);
    }
    await HeroVideo.deleteMany({});

    return res.status(200).json({
      success: true,
      message: "Hero video deleted. Home page reverted to default video.",
    });
  } catch (error) {
    console.error("Delete Hero Video Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete hero video",
    });
  }
});

module.exports = router;

