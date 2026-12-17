const express = require("express");
const fs = require("fs");
const path = require("path");
const multer = require("multer");
const jwt = require("jsonwebtoken");

const Blog = require("../models/Blog");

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
    cb(null, `blog-${Date.now()}${ext}`);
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
      cb(new Error("Only image files are allowed for blog cover"));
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

const createSlug = (text) =>
  (text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");

const estimateReadTime = (text) => {
  const words = (text || "").trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 180));
  return `${mins} min read`;
};

const formatDate = () =>
  new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "2-digit",
    year: "numeric",
  });

// Public: list all blogs
router.get("/blogs", async (_req, res) => {
  try {
    const blogs = await Blog.find({}).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      blogs,
    });
  } catch (error) {
    console.error("Get Blogs Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch blogs",
    });
  }
});

// Public: get single blog by slug
router.get("/blogs/:slug", async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug.toLowerCase() });
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    return res.status(200).json({
      success: true,
      blog,
    });
  } catch (error) {
    console.error("Get Blog Detail Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch blog",
    });
  }
});

// Admin: list all blogs
router.get("/admin/blogs", verifyAdmin, async (_req, res) => {
  try {
    const blogs = await Blog.find({}).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      blogs,
    });
  } catch (error) {
    console.error("Admin Get Blogs Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch blogs",
    });
  }
});

// Admin: create blog
router.post(
  "/admin/blogs",
  verifyAdmin,
  upload.single("coverImage"),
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

      let slug = createSlug(req.body.slug || title) || `blog-${Date.now()}`;
      const existingSlug = await Blog.findOne({ slug });
      if (existingSlug) {
        slug = `${slug}-${Date.now().toString().slice(-4)}`;
      }

      const coverImage = req.file
        ? `/uploads/${req.file.filename}`
        : (req.body.coverImageUrl || "").trim();

      const blog = await Blog.create({
        title,
        slug,
        category: (req.body.category || "").trim() || "General",
        summary: (req.body.summary || "").trim(),
        description,
        coverImage,
        fileName: req.file ? req.file.filename : "",
        readTime: estimateReadTime(description),
        date: formatDate(),
        featured: req.body.featured === "true" || req.body.featured === true,
        seoTitle: (req.body.seoTitle || "").trim(),
        seoKeywords: (req.body.seoKeywords || "").trim(),
        seoDescription: (req.body.seoDescription || "").trim(),
      });

      return res.status(201).json({
        success: true,
        message: "Blog published successfully",
        blog,
      });
    } catch (error) {
      if (req.file) removeFileIfExists(req.file.filename);
      console.error("Create Blog Error:", error);
      return res.status(500).json({
        success: false,
        message: error.message || "Failed to publish blog",
      });
    }
  }
);

// Admin: update blog
router.put(
  "/admin/blogs/:id",
  verifyAdmin,
  upload.single("coverImage"),
  async (req, res) => {
    try {
      const existing = await Blog.findById(req.params.id);
      if (!existing) {
        if (req.file) removeFileIfExists(req.file.filename);
        return res.status(404).json({
          success: false,
          message: "Blog not found",
        });
      }

      const title = (req.body.title || "").trim();
      const description = (req.body.description || "").trim();

      if (title) existing.title = title;
      if (description) {
        existing.description = description;
        existing.readTime = estimateReadTime(description);
      }

      if (typeof req.body.slug === "string" && req.body.slug.trim()) {
        const nextSlug = createSlug(req.body.slug);
        if (nextSlug && nextSlug !== existing.slug) {
          const conflict = await Blog.findOne({
            slug: nextSlug,
            _id: { $ne: existing._id },
          });
          existing.slug = conflict
            ? `${nextSlug}-${Date.now().toString().slice(-4)}`
            : nextSlug;
        }
      }

      if (typeof req.body.category === "string") {
        existing.category = req.body.category.trim() || "General";
      }
      if (typeof req.body.summary === "string") {
        existing.summary = req.body.summary.trim();
      }
      if (typeof req.body.seoTitle === "string") {
        existing.seoTitle = req.body.seoTitle.trim();
      }
      if (typeof req.body.seoKeywords === "string") {
        existing.seoKeywords = req.body.seoKeywords.trim();
      }
      if (typeof req.body.seoDescription === "string") {
        existing.seoDescription = req.body.seoDescription.trim();
      }

      if (req.file) {
        removeFileIfExists(existing.fileName);
        existing.fileName = req.file.filename;
        existing.coverImage = `/uploads/${req.file.filename}`;
      }

      await existing.save();

      return res.status(200).json({
        success: true,
        message: "Blog updated successfully",
        blog: existing,
      });
    } catch (error) {
      if (req.file) removeFileIfExists(req.file.filename);
      console.error("Update Blog Error:", error);
      return res.status(500).json({
        success: false,
        message: error.message || "Failed to update blog",
      });
    }
  }
);

// Admin: delete blog
router.delete("/admin/blogs/:id", verifyAdmin, async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    if (blog.fileName) {
      removeFileIfExists(blog.fileName);
    }

    return res.status(200).json({
      success: true,
      message: "Blog deleted successfully",
    });
  } catch (error) {
    console.error("Delete Blog Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to delete blog",
    });
  }
});

module.exports = router;

