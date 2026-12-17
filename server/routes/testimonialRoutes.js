const express = require("express");
const fs = require("fs");
const path = require("path");
const multer = require("multer");
const jwt = require("jsonwebtoken");

const Testimonial = require("../models/Testimonial");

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
    cb(null, `testimonial-${Date.now()}${ext}`);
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

// Public: get all video & written testimonials
router.get("/testimonials", async (_req, res) => {
  try {
    const [videoTestimonials, writtenTestimonials] = await Promise.all([
      Testimonial.find({ type: "video" }).sort({ createdAt: -1 }),
      Testimonial.find({ type: "written" }).sort({ createdAt: -1 }),
    ]);

    return res.status(200).json({
      success: true,
      videoTestimonials,
      writtenTestimonials,
    });
  } catch (error) {
    console.error("Get Testimonials Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch testimonials",
    });
  }
});

// Admin: get all testimonials
router.get("/admin/testimonials", verifyAdmin, async (_req, res) => {
  try {
    const [videoTestimonials, writtenTestimonials] = await Promise.all([
      Testimonial.find({ type: "video" }).sort({ createdAt: -1 }),
      Testimonial.find({ type: "written" }).sort({ createdAt: -1 }),
    ]);

    return res.status(200).json({
      success: true,
      videoTestimonials,
      writtenTestimonials,
    });
  } catch (error) {
    console.error("Admin Get Testimonials Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch testimonials",
    });
  }
});

// Admin: add video testimonial
router.post(
  "/admin/testimonials/video",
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
          message: "Title and description are required",
        });
      }

      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Please select a video file to upload",
        });
      }

      const testimonial = await Testimonial.create({
        type: "video",
        title,
        description,
        videoUrl: `/uploads/${req.file.filename}`,
        fileName: req.file.filename,
      });

      return res.status(201).json({
        success: true,
        message: "Video testimonial added successfully",
        testimonial,
      });
    } catch (error) {
      if (req.file) removeFileIfExists(req.file.filename);
      console.error("Create Video Testimonial Error:", error);
      return res.status(500).json({
        success: false,
        message: error.message || "Failed to add video testimonial",
      });
    }
  }
);

// Admin: update video testimonial
router.put(
  "/admin/testimonials/video/:id",
  verifyAdmin,
  upload.single("video"),
  async (req, res) => {
    try {
      const existing = await Testimonial.findOne({
        _id: req.params.id,
        type: "video",
      });

      if (!existing) {
        if (req.file) removeFileIfExists(req.file.filename);
        return res.status(404).json({
          success: false,
          message: "Video testimonial not found",
        });
      }

      const title = (req.body.title || "").trim();
      const description = (req.body.description || "").trim();

      if (title) existing.title = title;
      if (description) existing.description = description;

      if (req.file) {
        removeFileIfExists(existing.fileName);
        existing.fileName = req.file.filename;
        existing.videoUrl = `/uploads/${req.file.filename}`;
      }

      await existing.save();

      return res.status(200).json({
        success: true,
        message: "Video testimonial updated successfully",
        testimonial: existing,
      });
    } catch (error) {
      if (req.file) removeFileIfExists(req.file.filename);
      console.error("Update Video Testimonial Error:", error);
      return res.status(500).json({
        success: false,
        message: error.message || "Failed to update video testimonial",
      });
    }
  }
);

// Admin: add written review
router.post("/admin/testimonials/written", verifyAdmin, async (req, res) => {
  try {
    const name = (req.body.name || "").trim();
    const title = (req.body.title || "").trim();
    const description = (req.body.description || "").trim();

    if (!name || !title || !description) {
      return res.status(400).json({
        success: false,
        message: "Name, title, and review description are required",
      });
    }

    const testimonial = await Testimonial.create({
      type: "written",
      name,
      title,
      description,
    });

    return res.status(201).json({
      success: true,
      message: "Written review added successfully",
      testimonial,
    });
  } catch (error) {
    console.error("Create Written Testimonial Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to add written review",
    });
  }
});

// Admin: update written review
router.put(
  "/admin/testimonials/written/:id",
  verifyAdmin,
  async (req, res) => {
    try {
      const name = (req.body.name || "").trim();
      const title = (req.body.title || "").trim();
      const description = (req.body.description || "").trim();

      if (!name || !title || !description) {
        return res.status(400).json({
          success: false,
          message: "Name, title, and review description are required",
        });
      }

      const testimonial = await Testimonial.findOneAndUpdate(
        { _id: req.params.id, type: "written" },
        { name, title, description },
        { new: true, runValidators: true }
      );

      if (!testimonial) {
        return res.status(404).json({
          success: false,
          message: "Written review not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Written review updated successfully",
        testimonial,
      });
    } catch (error) {
      console.error("Update Written Testimonial Error:", error);
      return res.status(500).json({
        success: false,
        message: error.message || "Failed to update written review",
      });
    }
  }
);

// Admin: delete any testimonial (video or written)
router.delete("/admin/testimonials/:id", verifyAdmin, async (req, res) => {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
    if (!testimonial) {
      return res.status(404).json({
        success: false,
        message: "Testimonial not found",
      });
    }

    if (testimonial.type === "video" && testimonial.fileName) {
      removeFileIfExists(testimonial.fileName);
    }

    return res.status(200).json({
      success: true,
      message: "Testimonial deleted successfully",
    });
  } catch (error) {
    console.error("Delete Testimonial Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to delete testimonial",
    });
  }
});

module.exports = router;

