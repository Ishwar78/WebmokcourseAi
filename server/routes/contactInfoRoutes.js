const express = require("express");
const jwt = require("jsonwebtoken");

const ContactInfo = require("../models/ContactInfo");

const router = express.Router();

const DEFAULT_DETAILS = {
  phone: "+91 98765 43210",
  phoneLink: "+919876543210",
  whatsapp: "919876543210",
  whatsappLink: "https://wa.me/919876543210",
  email: "hello@example.com",
  address: "Webmok, Rohtak, Haryana, India",
  mapLink: "https://www.google.com/maps",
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

// Public: get site contact details
router.get("/contact-details", async (_req, res) => {
  try {
    const doc = await ContactInfo.findOne().sort({ updatedAt: -1 });
    return res.status(200).json({
      success: true,
      details: doc || DEFAULT_DETAILS,
    });
  } catch (error) {
    console.error("Get Contact Details Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch contact details",
    });
  }
});

// Admin: update site contact details
router.put("/admin/contact-details", verifyAdmin, async (req, res) => {
  try {
    const phone = (req.body.phone || "").trim();
    const whatsappRaw = (req.body.whatsapp || "").trim();
    const email = (req.body.email || "").trim();
    const address = (req.body.address || "").trim();
    const mapLink = (req.body.mapLink || "").trim();

    if (!phone || !email || !address) {
      return res.status(400).json({
        success: false,
        message: "Phone, email, and address are required",
      });
    }

    const cleanPhoneLink =
      (req.body.phoneLink || "").trim() || phone.replace(/[^\d+]/g, "");
    const cleanWhatsappDigits = whatsappRaw.replace(/[^\d]/g, "");
    const cleanWhatsappLink =
      (req.body.whatsappLink || "").trim() ||
      (cleanWhatsappDigits
        ? `https://wa.me/${cleanWhatsappDigits}`
        : `https://wa.me/${cleanPhoneLink.replace(/[^\d]/g, "")}`);

    let doc = await ContactInfo.findOne().sort({ updatedAt: -1 });
    if (!doc) {
      doc = await ContactInfo.create({
        phone,
        phoneLink: cleanPhoneLink,
        whatsapp: whatsappRaw || cleanWhatsappDigits,
        whatsappLink: cleanWhatsappLink,
        email,
        address,
        mapLink: mapLink || DEFAULT_DETAILS.mapLink,
      });
    } else {
      doc.phone = phone;
      doc.phoneLink = cleanPhoneLink;
      doc.whatsapp = whatsappRaw || cleanWhatsappDigits;
      doc.whatsappLink = cleanWhatsappLink;
      doc.email = email;
      doc.address = address;
      doc.mapLink = mapLink || DEFAULT_DETAILS.mapLink;
      await doc.save();
    }

    return res.status(200).json({
      success: true,
      message: "Contact details updated successfully",
      details: doc,
    });
  } catch (error) {
    console.error("Update Contact Details Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to update contact details",
    });
  }
});

module.exports = router;

