const express = require("express");
const jwt = require("jsonwebtoken");

const GeneralInquiry = require("../models/GeneralInquiry");

const router = express.Router();

const SOURCE_LABELS = {
  "book-now": "Book Now",
  "home-hero": "Home Hero Form",
  "home-popup": "Home Inquiry Popup",
  "contact-page": "Contact Page",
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

// Public: submit inquiry from Book Now, Home Hero, Home Popup, or Contact Page
router.post("/inquiries", async (req, res) => {
  try {
    const source = (req.body.source || "").trim();
    const name = (req.body.name || "").trim();
    const mobile = (req.body.mobile || "").trim();
    const email = (req.body.email || "").trim();
    const subject = (req.body.subject || "").trim();
    const preferredDate = (req.body.preferredDate || "").trim();
    const company = (req.body.company || "").trim();
    const budget = (req.body.budget || "").trim();
    const message = (req.body.message || "").trim();

    if (!SOURCE_LABELS[source]) {
      return res.status(400).json({
        success: false,
        message: "Invalid inquiry source",
      });
    }

    if (!name || (!mobile && !email)) {
      return res.status(400).json({
        success: false,
        message: "Name and mobile number or email are required",
      });
    }

    const inquiry = await GeneralInquiry.create({
      source,
      sourceLabel: SOURCE_LABELS[source],
      name,
      mobile,
      email,
      subject,
      preferredDate,
      company,
      budget,
      message,
    });

    return res.status(201).json({
      success: true,
      message: "Inquiry submitted successfully",
      inquiry,
    });
  } catch (error) {
    console.error("Create General Inquiry Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to submit inquiry",
    });
  }
});

// Admin: get all general inquiries (optionally filtered by source)
router.get("/admin/inquiries", verifyAdmin, async (req, res) => {
  try {
    const { source } = req.query;
    const filter =
      source && source !== "all" && SOURCE_LABELS[source] ? { source } : {};

    const [inquiries, allInquiries] = await Promise.all([
      GeneralInquiry.find(filter).sort({ createdAt: -1 }),
      GeneralInquiry.find({}, "source"),
    ]);

    const counts = {
      all: allInquiries.length,
      "book-now": 0,
      "home-hero": 0,
      "home-popup": 0,
      "contact-page": 0,
    };

    for (const item of allInquiries) {
      if (counts[item.source] !== undefined) {
        counts[item.source] += 1;
      }
    }

    return res.status(200).json({
      success: true,
      inquiries,
      counts,
    });
  } catch (error) {
    console.error("Admin Get General Inquiries Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch inquiries",
    });
  }
});

// Admin: toggle or update inquiry status
router.patch("/admin/inquiries/:id/status", verifyAdmin, async (req, res) => {
  try {
    const existing = await GeneralInquiry.findById(req.params.id);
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
    console.error("Update General Inquiry Status Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to update inquiry status",
    });
  }
});

// Admin: delete inquiry
router.delete("/admin/inquiries/:id", verifyAdmin, async (req, res) => {
  try {
    const deleted = await GeneralInquiry.findByIdAndDelete(req.params.id);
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
    console.error("Delete General Inquiry Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete inquiry",
    });
  }
});

module.exports = router;

