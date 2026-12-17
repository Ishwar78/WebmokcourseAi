const express = require("express");
const fs = require("fs");
const path = require("path");
const multer = require("multer");
const jwt = require("jsonwebtoken");

const OfferedCourse = require("../models/OfferedCourse");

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
    cb(null, `offered-course-${Date.now()}${ext}`);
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

// Public: get all offered courses for Home page
router.get("/offered-courses", async (_req, res) => {
  try {
    const courses = await OfferedCourse.find({}).sort({ createdAt: 1 });
    return res.status(200).json({
      success: true,
      courses,
    });
  } catch (error) {
    console.error("Get Offered Courses Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch offered courses",
    });
  }
});

// Admin: get all offered courses
router.get("/admin/offered-courses", verifyAdmin, async (_req, res) => {
  try {
    const courses = await OfferedCourse.find({}).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      courses,
    });
  } catch (error) {
    console.error("Admin Get Offered Courses Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch offered courses",
    });
  }
});

// Admin: add offered course with video upload
router.post(
  "/admin/offered-courses",
  verifyAdmin,
  upload.single("video"),
  async (req, res) => {
    try {
      const title = (req.body.title || "").trim();
      const description = (req.body.description || "").trim();

      if (!title || !description) {
        if (req.file) removeFileIfExists(req.file.filename);
        return res.status(400).json({
          success: false,
          message: "Course title and description are required",
        });
      }

      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Please select a video file to upload",
        });
      }

      const course = await OfferedCourse.create({
        title,
        description,
        videoUrl: `/uploads/${req.file.filename}`,
        fileName: req.file.filename,
        originalName: req.file.originalname || req.file.filename,
        size: req.file.size || 0,
      });

      return res.status(201).json({
        success: true,
        message: "Offered course added successfully",
        course,
      });
    } catch (error) {
      if (req.file) removeFileIfExists(req.file.filename);
      console.error("Create Offered Course Error:", error);
      return res.status(500).json({
        success: false,
        message: error.message || "Failed to add offered course",
      });
    }
  }
);

// Admin: update offered course (title, description, optional video replacement)
router.put(
  "/admin/offered-courses/:id",
  verifyAdmin,
  upload.single("video"),
  async (req, res) => {
    try {
      const existing = await OfferedCourse.findById(req.params.id);
      if (!existing) {
        if (req.file) removeFileIfExists(req.file.filename);
        return res.status(404).json({
          success: false,
          message: "Offered course not found",
        });
      }

      const title = (req.body.title || "").trim();
      const description = (req.body.description || "").trim();

      if (title) existing.title = title;
      if (description) existing.description = description;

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
        message: "Offered course updated successfully",
        course: existing,
      });
    } catch (error) {
      if (req.file) removeFileIfExists(req.file.filename);
      console.error("Update Offered Course Error:", error);
      return res.status(500).json({
        success: false,
        message: error.message || "Failed to update offered course",
      });
    }
  }
);

// Admin: delete offered course
router.delete("/admin/offered-courses/:id", verifyAdmin, async (req, res) => {
  try {
    const deleted = await OfferedCourse.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Offered course not found",
      });
    }

    removeFileIfExists(deleted.fileName);

    return res.status(200).json({
      success: true,
      message: "Offered course deleted successfully",
    });
  } catch (error) {
    console.error("Delete Offered Course Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete offered course",
    });
  }
});

module.exports = router;

