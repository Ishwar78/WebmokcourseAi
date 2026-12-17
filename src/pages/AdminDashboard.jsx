import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { Menu } from "lucide-react";
import { getCurrentAdmin, adminLogout } from "../lib/api";
import { hasSectionAccess, getFirstAllowedRoute } from "../data/adminPermissions";
import AdminSidebar from "../components/AdminSidebar";
import AdminOverview from "./admin/AdminOverview";
import AdminContacts from "./admin/AdminContacts";
import AdminInquiries from "./admin/AdminInquiries";
import AdminBlogs from "./admin/AdminBlogs";
import AdminHeroVideo from "./admin/AdminHeroVideo";
import AdminFaqs from "./admin/AdminFaqs";
import AdminTestimonials from "./admin/AdminTestimonials";
import AdminPageInquiries from "./admin/AdminPageInquiries";
import AdminScrollVideos from "./admin/AdminScrollVideos";
import AdminCourseCards from "./admin/AdminCourseCards";
import AdminOfferedCourses from "./admin/AdminOfferedCourses";
import AdminAnnouncements from "./admin/AdminAnnouncements";
import AdminRoles from "./admin/AdminRoles";
import AdminMentors from "./admin/AdminMentors";
import "./AdminDashboard.css";

const sectionTitles = {
  overview: "Overview",
  contacts: "Contact",
  inquiries: "Inquiry",
  mentors: "Mentors",
  blogs: "Blog",
  "hero-video": "Home Hero Video",
  faqs: "FAQ",
  testimonials: "Testimonials",
  "page-inquiries": "Course Inquiries",
  "scroll-videos": "Scroll Videos",
  "course-cards": "Course Cards",
  "offered-courses": "Offered Courses",
  announcements: "Top Notice Bar",
  roles: "Role Management",
};

export default function AdminDashboard({ section = "overview" }) {
  const [admin, setAdmin] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const verifyAdmin = async () => {
      const token =
        localStorage.getItem("adminToken") ||
        sessionStorage.getItem("adminToken");

      if (!token) {
        window.location.replace("/admin/login");
        return;
      }

      try {
        const response = await getCurrentAdmin();
        if (mounted) {
          setAdmin(response.admin);
        }
      } catch {
        if (mounted) {
          adminLogout();
          window.location.replace("/admin/login");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    verifyAdmin();

    return () => {
      mounted = false;
    };
  }, []);

  const handleLogout = () => {
    if (!window.confirm("Are you sure you want to logout?")) return;
    adminLogout();
    window.location.replace("/admin/login");
  };

  if (loading) {
    return (
      <div className="admin-dashboard-loading">
        <div className="admin-loading-spinner" />
        <p>Verifying admin session...</p>
      </div>
    );
  }

  if (!admin) {
    return null;
  }

  if (!hasSectionAccess(admin, section)) {
    const firstAllowedRoute = getFirstAllowedRoute(admin);
    if (firstAllowedRoute) {
      return <Navigate to={firstAllowedRoute} replace />;
    }

    return (
      <div className="admin-dashboard-loading">
        <p>No dashboard permissions assigned to your account. Please contact Super Admin.</p>
        <button
          type="button"
          onClick={() => {
            adminLogout();
            window.location.replace("/admin/login");
          }}
          style={{
            marginTop: "12px",
            padding: "10px 18px",
            borderRadius: "10px",
            border: "none",
            background: "#2563eb",
            color: "#fff",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    );
  }

  const renderSection = () => {
    switch (section) {
      case "contacts":
        return <AdminContacts />;
      case "inquiries":
        return <AdminInquiries />;
      case "mentors":
        return <AdminMentors />;
      case "blogs":
        return <AdminBlogs />;
      case "hero-video":
        return <AdminHeroVideo />;
      case "faqs":
        return <AdminFaqs />;
      case "testimonials":
        return <AdminTestimonials />;
      case "page-inquiries":
        return <AdminPageInquiries />;
      case "scroll-videos":
        return <AdminScrollVideos />;
      case "course-cards":
        return <AdminCourseCards />;
      case "offered-courses":
        return <AdminOfferedCourses />;
      case "announcements":
        return <AdminAnnouncements />;
      case "roles":
        return <AdminRoles currentAdmin={admin} />;
      case "overview":
      default:
        return <AdminOverview admin={admin} />;
    }
  };

  return (
    <div className="admin-dashboard-shell">
      <AdminSidebar
        admin={admin}
        sidebarOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
      />

      <div className="admin-dashboard-main">
        <header className="admin-dashboard-topbar">
          <button
            type="button"
            className="admin-mobile-menu-btn"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <Menu size={20} />
          </button>

          <strong className="admin-topbar-title">
            {sectionTitles[section] || "Overview"}
          </strong>
        </header>

        <div className="admin-dashboard-content">{renderSection()}</div>
      </div>
    </div>
  );
}
