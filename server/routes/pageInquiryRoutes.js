const express = require("express");
const jwt = require("jsonwebtoken");

const PageInquiry = require("../models/PageInquiry");

const router = express.Router();

const PAGE_LABELS = {
  "ai-tools": "AI Tools",
  "digital-marketing": "Digital Marketing",
  "web-development": "Web Development",
  "graphic-designing": "Graphic Designing",
  "video-editing": "Video Editing",
};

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

// Public: submit inquiry from any of the 5 navbar pages
router.post("/page-inquiries", async (req, res) => {
  try {
    const pageKey = (req.body.pageKey || "").trim();
    const name = (req.body.name || "").trim();
    const email = (req.body.email || "").trim();
    const phone = (req.body.phone || "").trim();
    const company = (req.body.company || "").trim();
    const interest = (req.body.interest || "").trim();
    const message = (req.body.message || "").trim();

    if (!PAGE_LABELS[pageKey]) {
      return res.status(400).json({
        success: false,
        message: "Invalid page category",
      });
    }

    if (!name || (!phone && !email)) {
      return res.status(400).json({
        success: false,
        message: "Name and mobile number or email are required",
      });
    }

    const inquiry = await PageInquiry.create({
      pageKey,
      pageLabel: PAGE_LABELS[pageKey],
      name,
      email,
      phone,
      company,
      interest,
      message,
    });

    return res.status(201).json({
      success: true,
      message: "Inquiry submitted successfully",
      inquiry,
    });
  } catch (error) {
    console.error("Create Page Inquiry Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to submit inquiry",
    });
  }
});

// Admin: get inquiries (optionally filtered by pageKey)
router.get("/admin/page-inquiries", verifyAdmin, async (req, res) => {
  try {
    const { pageKey } = req.query;
    const filter =
      pageKey && pageKey !== "all" && PAGE_LABELS[pageKey]
        ? { pageKey }
        : {};

    const [inquiries, allInquiries] = await Promise.all([
      PageInquiry.find(filter).sort({ createdAt: -1 }),
      PageInquiry.find({}, "pageKey"),
    ]);

    const counts = {
      all: allInquiries.length,
      "ai-tools": 0,
      "digital-marketing": 0,
      "web-development": 0,
      "graphic-designing": 0,
      "video-editing": 0,
    };

    for (const item of allInquiries) {
      if (counts[item.pageKey] !== undefined) {
        counts[item.pageKey] += 1;
      }
    }

    return res.status(200).json({
      success: true,
      inquiries,
      counts,
    });
  } catch (error) {
    console.error("Admin Get Page Inquiries Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch page inquiries",
    });
  }
});

// Admin: toggle or update inquiry status
router.patch(
  "/admin/page-inquiries/:id/status",
  verifyAdmin,
  async (req, res) => {
    try {
      const existing = await PageInquiry.findById(req.params.id);
      if (!existing) {
        return res.status(404).json({
          success: false,
          message: "Inquiry not found",
        });
      }

      const allowedStatuses = ["New", "Contacted", "Reviewed", "Rejected"];
      const nextStatus = allowedStatuses.includes(req.body.status)
        ? req.body.status
        : existing.status === "New"
          ? "Reviewed"
          : "New";

      existing.status = nextStatus;
      if (req.body.reason !== undefined) {
        existing.reason = String(req.body.reason || "").trim();
      }
      await existing.save();

      return res.status(200).json({
        success: true,
        inquiry: existing,
      });
    } catch (error) {
      console.error("Update Page Inquiry Status Error:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to update inquiry status",
      });
    }
  }
);

// Admin: delete inquiry
router.delete("/admin/page-inquiries/:id", verifyAdmin, async (req, res) => {
  try {
    const deleted = await PageInquiry.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Inquiry not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Inquiry deleted successfully",
    });
  } catch (error) {
    console.error("Delete Page Inquiry Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete inquiry",
    });
  }
});

module.exports = router;

