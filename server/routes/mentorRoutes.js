const express = require("express");
const fs = require("fs");
const path = require("path");
const multer = require("multer");
const jwt = require("jsonwebtoken");

const Mentor = require("../models/Mentor");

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
    const ext = path.extname(file.originalname || ".png").toLowerCase();
    cb(null, `mentor-${Date.now()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10 MB
  },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed for mentor photo"));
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

// Public: get active mentors
router.get("/mentors", async (_req, res) => {
  try {
    const mentors = await Mentor.find({ isActive: true }).sort({
      order: 1,
      createdAt: 1,
    });

    return res.status(200).json({
      success: true,
      mentors,
    });
  } catch (error) {
    console.error("Get Mentors Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch mentors",
    });
  }
});

// Admin: get all mentors
router.get("/admin/mentors", verifyAdmin, async (_req, res) => {
  try {
    const mentors = await Mentor.find({}).sort({ order: 1, createdAt: 1 });

    return res.status(200).json({
      success: true,
      mentors,
    });
  } catch (error) {
    console.error("Admin Get Mentors Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch mentors",
    });
  }
});

// Admin: create mentor
router.post(
  "/admin/mentors",
  verifyAdmin,
  upload.single("imageFile"),
  async (req, res) => {
    try {
      const name = (req.body.name || "").trim();
      const role = (req.body.role || "").trim();
      const description = (req.body.description || "").trim();
      const videos = (req.body.videos || "0+").trim();
      const views = (req.body.views || "0+").trim();
      const order = Number(req.body.order) || 0;
      const isActive = req.body.isActive !== "false" && req.body.isActive !== false;

      if (!name || !role) {
        return res.status(400).json({
          success: false,
          message: "Mentor name and role are required",
        });
      }

      const image = req.file
        ? `/uploads/${req.file.filename}`
        : (req.body.image || "").trim();

      const mentor = await Mentor.create({
        name,
        role,
        image,
        description,
        videos,
        views,
        order,
        isActive,
      });

      return res.status(201).json({
        success: true,
        message: "Mentor added successfully",
        mentor,
      });
    } catch (error) {
      console.error("Create Mentor Error:", error);
      return res.status(500).json({
        success: false,
        message: error.message || "Failed to create mentor",
      });
    }
  }
);

// Admin: seed default mentors
router.post("/admin/mentors/seed", verifyAdmin, async (req, res) => {
  try {
    const mentors = Array.isArray(req.body.mentors) ? req.body.mentors : [];
    if (mentors.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No mentors provided to import",
      });
    }

    const docs = mentors
      .map((m, idx) => ({
        name: String(m.name || "").trim(),
        role: String(m.role || "").trim(),
        image: String(m.image || "").trim(),
        description: String(m.description || "").trim(),
        videos: String(m.videos || "0+").trim(),
        views: String(m.views || "0+").trim(),
        order: Number(m.order ?? idx) || 0,
        isActive: true,
      }))
      .filter((m) => m.name && m.role);

    const inserted = await Mentor.insertMany(docs);

    return res.status(201).json({
      success: true,
      message: `${inserted.length} default mentors imported!`,
      mentors: inserted,
    });
  } catch (error) {
    console.error("Seed Mentors Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to import default mentors",
    });
  }
});

// Admin: update mentor
router.put(
  "/admin/mentors/:id",
  verifyAdmin,
  upload.single("imageFile"),
  async (req, res) => {
    try {
      const mentor = await Mentor.findById(req.params.id);
      if (!mentor) {
        return res.status(404).json({
          success: false,
          message: "Mentor not found",
        });
      }

      if (req.body.name !== undefined) {
        const name = String(req.body.name).trim();
        if (!name) {
          return res.status(400).json({
            success: false,
            message: "Mentor name cannot be empty",
          });
        }
        mentor.name = name;
      }

      if (req.body.role !== undefined) {
        const role = String(req.body.role).trim();
        if (!role) {
          return res.status(400).json({
            success: false,
            message: "Mentor role cannot be empty",
          });
        }
        mentor.role = role;
      }

      if (req.body.description !== undefined) {
        mentor.description = String(req.body.description).trim();
      }
      if (req.body.videos !== undefined) {
        mentor.videos = String(req.body.videos).trim() || "0+";
      }
      if (req.body.views !== undefined) {
        mentor.views = String(req.body.views).trim() || "0+";
      }
      if (req.body.order !== undefined) {
        mentor.order = Number(req.body.order) || 0;
      }
      if (req.body.isActive !== undefined) {
        mentor.isActive =
          req.body.isActive !== "false" && req.body.isActive !== false;
      }

      if (req.file) {
        if (mentor.image && mentor.image.startsWith("/uploads/")) {
          const oldPath = path.join(
            uploadsDir,
            path.basename(mentor.image)
          );
          if (fs.existsSync(oldPath)) {
            fs.unlink(oldPath, () => {});
          }
        }
        mentor.image = `/uploads/${req.file.filename}`;
      } else if (req.body.image !== undefined) {
        mentor.image = String(req.body.image).trim();
      }

      await mentor.save();

      return res.status(200).json({
        success: true,
        message: "Mentor updated successfully",
        mentor,
      });
    } catch (error) {
      console.error("Update Mentor Error:", error);
      return res.status(500).json({
        success: false,
        message: error.message || "Failed to update mentor",
      });
    }
  }
);

// Admin: delete mentor
router.delete("/admin/mentors/:id", verifyAdmin, async (req, res) => {
  try {
    const mentor = await Mentor.findByIdAndDelete(req.params.id);
    if (!mentor) {
      return res.status(404).json({
        success: false,
        message: "Mentor not found",
      });
    }

    if (mentor.image && mentor.image.startsWith("/uploads/")) {
      const oldPath = path.join(uploadsDir, path.basename(mentor.image));
      if (fs.existsSync(oldPath)) {
        fs.unlink(oldPath, () => {});
      }
    }

    return res.status(200).json({
      success: true,
      message: "Mentor deleted successfully",
    });
  } catch (error) {
    console.error("Delete Mentor Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete mentor",
    });
  }
});

module.exports = router;

