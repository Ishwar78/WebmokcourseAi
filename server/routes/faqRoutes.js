const express = require("express");
const jwt = require("jsonwebtoken");

const Faq = require("../models/Faq");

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

// Public: get all FAQs for Home page
router.get("/faqs", async (_req, res) => {
  try {
    const faqs = await Faq.find({}).sort({ order: 1, createdAt: 1 });
    return res.status(200).json({
      success: true,
      faqs,
    });
  } catch (error) {
    console.error("Get FAQs Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch FAQs",
    });
  }
});

// Admin: get all FAQs
router.get("/admin/faqs", verifyAdmin, async (_req, res) => {
  try {
    const faqs = await Faq.find({}).sort({ order: 1, createdAt: 1 });
    return res.status(200).json({
      success: true,
      faqs,
    });
  } catch (error) {
    console.error("Admin Get FAQs Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch FAQs",
    });
  }
});

// Admin: create FAQ
router.post("/admin/faqs", verifyAdmin, async (req, res) => {
  try {
    const question = (req.body.question || "").trim();
    const answer = (req.body.answer || "").trim();

    if (!question || !answer) {
      return res.status(400).json({
        success: false,
        message: "Both question and answer are required",
      });
    }

    const count = await Faq.countDocuments();
    const faq = await Faq.create({
      question,
      answer,
      order: count + 1,
    });

    return res.status(201).json({
      success: true,
      message: "FAQ added successfully",
      faq,
    });
  } catch (error) {
    console.error("Create FAQ Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to create FAQ",
    });
  }
});

// Admin: update FAQ
router.put("/admin/faqs/:id", verifyAdmin, async (req, res) => {
  try {
    const question = (req.body.question || "").trim();
    const answer = (req.body.answer || "").trim();

    if (!question || !answer) {
      return res.status(400).json({
        success: false,
        message: "Both question and answer are required",
      });
    }

    const faq = await Faq.findByIdAndUpdate(
      req.params.id,
      { question, answer },
      { new: true, runValidators: true }
    );

    if (!faq) {
      return res.status(404).json({
        success: false,
        message: "FAQ not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "FAQ updated successfully",
      faq,
    });
  } catch (error) {
    console.error("Update FAQ Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to update FAQ",
    });
  }
});

// Admin: delete FAQ
router.delete("/admin/faqs/:id", verifyAdmin, async (req, res) => {
  try {
    const faq = await Faq.findByIdAndDelete(req.params.id);
    if (!faq) {
      return res.status(404).json({
        success: false,
        message: "FAQ not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "FAQ deleted successfully",
    });
  } catch (error) {
    console.error("Delete FAQ Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to delete FAQ",
    });
  }
});

module.exports = router;

