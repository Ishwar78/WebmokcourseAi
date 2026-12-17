export const ADMIN_SECTIONS = [
  { key: "overview", label: "Overview", to: "/admin/dashboard" },
  { key: "contacts", label: "Contact", to: "/admin/contacts" },
  { key: "inquiries", label: "Inquiry", to: "/admin/inquiries" },
  { key: "mentors", label: "Mentors", to: "/admin/mentors" },
  { key: "blogs", label: "Blog", to: "/admin/blogs" },
  { key: "hero-video", label: "Hero Video", to: "/admin/hero-video" },
  { key: "faqs", label: "FAQ", to: "/admin/faqs" },
  { key: "testimonials", label: "Testimonial", to: "/admin/testimonials" },
  { key: "page-inquiries", label: "Course Inquiries", to: "/admin/page-inquiries" },
  { key: "scroll-videos", label: "Scroll Videos", to: "/admin/scroll-videos" },
  { key: "course-cards", label: "Course Cards", to: "/admin/course-cards" },
  { key: "offered-courses", label: "Offered Courses", to: "/admin/offered-courses" },
  { key: "announcements", label: "Top Notice Bar", to: "/admin/announcements" },
  { key: "roles", label: "Role Management", to: "/admin/roles" },
];

export const hasSectionAccess = (admin, sectionKey) => {
  if (!admin) return false;
  if (admin.isSuperAdmin !== false) return true;
  const perms = Array.isArray(admin.permissions) ? admin.permissions : [];
  return perms.includes(sectionKey);
};

export const getFirstAllowedRoute = (admin) => {
  if (!admin) return "/admin/login";
  if (admin.isSuperAdmin !== false) return "/admin/dashboard";
  const perms = Array.isArray(admin.permissions) ? admin.permissions : [];
  const firstSection = ADMIN_SECTIONS.find((s) => perms.includes(s.key));
  return firstSection ? firstSection.to : null;
};

