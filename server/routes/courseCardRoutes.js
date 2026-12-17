const express = require("express");
const fs = require("fs");
const path = require("path");
const multer = require("multer");
const jwt = require("jsonwebtoken");

const CourseCard = require("../models/CourseCard");

const router = express.Router();

const VALID_PAGES = new Set([
  "ai-tools",
  "digital-marketing",
  "web-development",
  "graphic-designing",
  "video-editing",
]);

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
    cb(null, `card-icon-${Date.now()}${ext}`);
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
      cb(new Error("Only image files are allowed for card icon"));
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

// Public: get cards for a specific navbar page
router.get("/course-cards", async (req, res) => {
  try {
    const { pageKey } = req.query;
    const filter = pageKey && VALID_PAGES.has(pageKey) ? { pageKey } : {};
    const cards = await CourseCard.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      cards,
    });
  } catch (error) {
    console.error("Get Course Cards Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch course cards",
    });
  }
});

// Admin: get cards + per-page counts
router.get("/admin/course-cards", verifyAdmin, async (req, res) => {
  try {
    const { pageKey } = req.query;
    const filter = pageKey && VALID_PAGES.has(pageKey) ? { pageKey } : {};

    const [cards, allCards] = await Promise.all([
      CourseCard.find(filter).sort({ createdAt: -1 }),
      CourseCard.find({}, "pageKey"),
    ]);

    const counts = {
      "ai-tools": 0,
      "digital-marketing": 0,
      "web-development": 0,
      "graphic-designing": 0,
      "video-editing": 0,
    };

    for (const item of allCards) {
      if (counts[item.pageKey] !== undefined) {
        counts[item.pageKey] += 1;
      }
    }

    return res.status(200).json({
      success: true,
      cards,
      counts,
    });
  } catch (error) {
    console.error("Admin Get Course Cards Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch course cards",
    });
  }
});

// Admin: create a new course card
router.post(
  "/admin/course-cards",
  verifyAdmin,
  upload.single("iconImage"),
  async (req, res) => {
    try {
      const pageKey = (req.body.pageKey || "").trim();
      const title = (req.body.title || "").trim();
      const description = (req.body.description || "").trim();
      const category = (req.body.category || "").trim() || "General";

      if (!VALID_PAGES.has(pageKey)) {
        if (req.file) removeFileIfExists(req.file.filename);
        return res.status(400).json({
          success: false,
          message: "Invalid page category",
        });
      }

      if (!title || !description) {
        if (req.file) removeFileIfExists(req.file.filename);
        return res.status(400).json({
          success: false,
          message: "Card title and description are required",
        });
      }

      const card = await CourseCard.create({
        pageKey,
        title,
        description,
        category,
        iconImage: req.file ? `/uploads/${req.file.filename}` : "",
        fileName: req.file ? req.file.filename : "",
      });

      return res.status(201).json({
        success: true,
        message: "Card added successfully",
        card,
      });
    } catch (error) {
      if (req.file) removeFileIfExists(req.file.filename);
      console.error("Create Course Card Error:", error);
      return res.status(500).json({
        success: false,
        message: error.message || "Failed to add card",
      });
    }
  }
);

// Admin: update an existing course card
router.put(
  "/admin/course-cards/:id",
  verifyAdmin,
  upload.single("iconImage"),
  async (req, res) => {
    try {
      const existing = await CourseCard.findById(req.params.id);
      if (!existing) {
        if (req.file) removeFileIfExists(req.file.filename);
        return res.status(404).json({
          success: false,
          message: "Card not found",
        });
      }

      const title = (req.body.title || "").trim();
      const description = (req.body.description || "").trim();
      const category = (req.body.category || "").trim();

      if (title) existing.title = title;
      if (description) existing.description = description;
      if (category) existing.category = category;

      if (req.file) {
        removeFileIfExists(existing.fileName);
        existing.fileName = req.file.filename;
        existing.iconImage = `/uploads/${req.file.filename}`;
      }

      await existing.save();

      return res.status(200).json({
        success: true,
        message: "Card updated successfully",
        card: existing,
      });
    } catch (error) {
      if (req.file) removeFileIfExists(req.file.filename);
      console.error("Update Course Card Error:", error);
      return res.status(500).json({
        success: false,
        message: error.message || "Failed to update card",
      });
    }
  }
);

// Admin: bulk seed default cards for a page
router.post("/admin/course-cards/seed", verifyAdmin, async (req, res) => {
  try {
    const pageKey = (req.body.pageKey || "").trim();
    const items = Array.isArray(req.body.cards) ? req.body.cards : [];

    if (!VALID_PAGES.has(pageKey)) {
      return res.status(400).json({
        success: false,
        message: "Invalid page category",
      });
    }

    if (items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No cards provided to import",
      });
    }

    const docs = items
      .filter((c) => c.title && c.description)
      .map((c) => ({
        pageKey,
        title: String(c.title).trim(),
        description: String(c.description).trim(),
        category: String(c.category || "General").trim(),
        iconImage: String(c.iconImage || "").trim(),
        fileName: "",
      }));

    const inserted = await CourseCard.insertMany(docs);
    return res.status(201).json({
      success: true,
      message: `${inserted.length} default cards imported successfully`,
      cards: inserted,
    });
  } catch (error) {
    console.error("Seed Course Cards Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to import default cards",
    });
  }
});

// Admin: delete a course card
router.delete("/admin/course-cards/:id", verifyAdmin, async (req, res) => {
  try {
    const deleted = await CourseCard.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Card not found",
      });
    }

    removeFileIfExists(deleted.fileName);

    return res.status(200).json({
      success: true,
      message: "Card deleted successfully",
    });
  } catch (error) {
    console.error("Delete Course Card Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete card",
    });
  }
});

module.exports = router;

