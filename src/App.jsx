
import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import TopAnnouncementBar from "./components/TopAnnouncementBar.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import MobileBottomBar from "./components/MobileBottomBar.jsx";

import Home from "./pages/Home.jsx";
import Features from "./pages/Features.jsx";
import Pricing from "./pages/Pricing.jsx";
import Download from "./pages/Download.jsx";
import Contact from "./pages/Contact.jsx";
import Blog from "./pages/Blog.jsx";
import BlogDetail from "./pages/BlogDetail";

import Login from "./pages/Login.jsx";
import BookNow from "./pages/BookNow.jsx";
import AITools from "./pages/AITools.jsx";
import Marketing from "./pages/Marketing.jsx";
import WebDevelopment from "./pages/WebDevelopment";
import GraphicDesigning from "./pages/GraphicDesigning";
import FeaturedBlogs from "./pages/FeaturedBlogs";
import VideoEditing from "./pages/VideoEditing";

import Mentors from "./pages/Mentors.jsx";



import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsConditions from "./pages/TermsConditions";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

import "./App.css";

export default function App() {
  const location = useLocation();

  const isAdminRoute = location.pathname.startsWith("/admin");

  // Automatically scroll to top whenever route changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [location.pathname]);

  return (
    <div className="app-shell">
      {!isAdminRoute && <TopAnnouncementBar />}
      {!isAdminRoute && <Header />}

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/download" element={<Download />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />

          <Route path="/blog/:slug" element={<BlogDetail />} />

          <Route path="/login" element={<Login />} />
          <Route path="/book-now" element={<BookNow />} />
          <Route path="/ai-tools" element={<AITools />} />
          <Route path="/digital-marketing" element={<Marketing />} />
          <Route path="/web-development" element={<WebDevelopment />} />
          <Route path="/graphic-designing" element={<GraphicDesigning />} />
          <Route path="/featured-blogs" element={<FeaturedBlogs />} />
          <Route path="/video-editing" element={<VideoEditing />} />

          <Route path="/mentors" element={<Mentors />} />



          <Route
  path="/privacy-policy"
  element={<PrivacyPolicy />}
/>

<Route
  path="/terms-and-conditions"
  element={<TermsConditions />}
/>

          {/* Admin Routes */}
          <Route
            path="/admin"
            element={<Navigate to="/admin/login" replace />}
          />

          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin/dashboard"
            element={<AdminDashboard section="overview" />}
          />
          <Route
            path="/admin/contacts"
            element={<AdminDashboard section="contacts" />}
          />
          <Route
            path="/admin/inquiries"
            element={<AdminDashboard section="inquiries" />}
          />
          <Route
            path="/admin/mentors"
            element={<AdminDashboard section="mentors" />}
          />
          <Route
            path="/admin/blogs"
            element={<AdminDashboard section="blogs" />}
          />
          <Route
            path="/admin/hero-video"
            element={<AdminDashboard section="hero-video" />}
          />
          <Route
            path="/admin/faqs"
            element={<AdminDashboard section="faqs" />}
          />
          <Route
            path="/admin/testimonials"
            element={<AdminDashboard section="testimonials" />}
          />
          <Route
            path="/admin/page-inquiries"
            element={<AdminDashboard section="page-inquiries" />}
          />
          <Route
            path="/admin/scroll-videos"
            element={<AdminDashboard section="scroll-videos" />}
          />
          <Route
            path="/admin/course-cards"
            element={<AdminDashboard section="course-cards" />}
          />
          <Route
            path="/admin/offered-courses"
            element={<AdminDashboard section="offered-courses" />}
          />
          <Route
            path="/admin/announcements"
            element={<AdminDashboard section="announcements" />}
          />
          <Route
            path="/admin/roles"
            element={<AdminDashboard section="roles" />}
          />

          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      {!isAdminRoute && <Footer />}
      {!isAdminRoute && <MobileBottomBar />}
    </div>
  );
}
