
require("dotenv").config({
  path: require("path").join(__dirname, ".env"),
});

const express = require("express");
const cors = require("cors");
const path = require("path");

const connectDB = require("./config/db");

const app = express();
// =====================================
// MIDDLEWARE
// =====================================

app.use(cors({
  origin: true,
  credentials: true,
}));

app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({
  extended: true,
  limit: "20mb",
}));

// =====================================
// STATIC UPLOADS
// =====================================

app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

// =====================================
// HEALTH CHECK API
// =====================================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Seedance Website API is running!",
  });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is healthy",
    database:
      require("mongoose").connection.readyState === 1
        ? "Connected"
        : "Disconnected",
  });
});
// =====================================
// API ROUTES
// =====================================

const adminRoutes = require("./routes/adminRoutes");
const heroVideoRoutes = require("./routes/heroVideoRoutes");
const faqRoutes = require("./routes/faqRoutes");
const testimonialRoutes = require("./routes/testimonialRoutes");
const blogRoutes = require("./routes/blogRoutes");
const pageInquiryRoutes = require("./routes/pageInquiryRoutes");
const scrollVideoRoutes = require("./routes/scrollVideoRoutes");
const contactInfoRoutes = require("./routes/contactInfoRoutes");
const courseCardRoutes = require("./routes/courseCardRoutes");
const generalInquiryRoutes = require("./routes/generalInquiryRoutes");
const offeredCourseRoutes = require("./routes/offeredCourseRoutes");
const announcementRoutes = require("./routes/announcementRoutes");
const coursePageContentRoutes = require("./routes/coursePageContentRoutes");
const mentorRoutes = require("./routes/mentorRoutes");
app.use("/api/admin", adminRoutes);
app.use("/api", heroVideoRoutes);
app.use("/api", faqRoutes);
app.use("/api", testimonialRoutes);
app.use("/api", blogRoutes);
app.use("/api", pageInquiryRoutes);
app.use("/api", scrollVideoRoutes);
app.use("/api", contactInfoRoutes);
app.use("/api", courseCardRoutes);
app.use("/api", generalInquiryRoutes);
app.use("/api", offeredCourseRoutes);
app.use("/api", announcementRoutes);
app.use("/api", coursePageContentRoutes);
app.use("/api", mentorRoutes);

// =====================================
// 404 HANDLER
// =====================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

// =====================================
// GLOBAL ERROR HANDLER
// =====================================

app.use((err, req, res, next) => {
  console.error("Server Error:", err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// =====================================
// START SERVER AFTER DB CONNECTION
// =====================================

const PORT = process.env.PORT || 5055;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log("=================================");
      console.log(`Server running on port ${PORT}`);
      console.log(`API URL: http://localhost:${PORT}`);
      console.log("=================================");
    });

  } catch (error) {
    console.error("Server Startup Failed:", error.message);
    process.exit(1);
  }
};

startServer();
