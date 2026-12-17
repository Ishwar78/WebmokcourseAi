const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_API_URL ||
  "https://webmokcourseai.onrender.com";

export const getAdminToken = () =>
  localStorage.getItem("adminToken") ||
  sessionStorage.getItem("adminToken");

export const adminLogout = () => {
  localStorage.removeItem("adminToken");
  localStorage.removeItem("adminData");
  sessionStorage.removeItem("adminToken");
  sessionStorage.removeItem("adminData");
};

export const getCurrentAdmin = async () => {
  const token = getAdminToken();
  if (!token) {
    throw new Error("No admin token found");
  }

  const response = await fetch(`${API_BASE_URL}/api/admin/me`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Session expired");
  }

  return data;
};

export const resolveMediaUrl = (url) => {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }
  if (url.startsWith("/uploads/")) {
    return `${API_BASE_URL}${url}`;
  }
  return url;
};

export const getHeroVideo = async () => {
  const response = await fetch(`${API_BASE_URL}/api/hero-video`, {
    method: "GET",
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch hero video");
  }
  return data.video || null;
};

export const uploadHeroVideo = async (formData) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/hero-video`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to upload hero video");
  }
  return data;
};

export const updateHeroVideo = async (formData) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/hero-video`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to update hero video");
  }
  return data;
};

export const deleteHeroVideo = async () => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/hero-video`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to delete hero video");
  }
  return data;
};

export const getFaqs = async () => {
  const response = await fetch(`${API_BASE_URL}/api/faqs`, {
    method: "GET",
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch FAQs");
  }
  return data.faqs || [];
};

export const getAdminFaqs = async () => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/faqs`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch FAQs");
  }
  return data.faqs || [];
};

export const createFaq = async (payload) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/faqs`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to add FAQ");
  }
  return data;
};

export const updateFaq = async (id, payload) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/faqs/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to update FAQ");
  }
  return data;
};

export const deleteFaq = async (id) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/faqs/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to delete FAQ");
  }
  return data;
};

export const getTestimonials = async () => {
  const response = await fetch(`${API_BASE_URL}/api/testimonials`, {
    method: "GET",
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch testimonials");
  }
  return {
    videoTestimonials: data.videoTestimonials || [],
    writtenTestimonials: data.writtenTestimonials || [],
  };
};

export const getAdminTestimonials = async () => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/testimonials`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch testimonials");
  }
  return {
    videoTestimonials: data.videoTestimonials || [],
    writtenTestimonials: data.writtenTestimonials || [],
  };
};

export const createVideoTestimonial = async (formData) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(
    `${API_BASE_URL}/api/admin/testimonials/video`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    }
  );
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to add video testimonial");
  }
  return data;
};

export const updateVideoTestimonial = async (id, formData) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(
    `${API_BASE_URL}/api/admin/testimonials/video/${id}`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    }
  );
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to update video testimonial");
  }
  return data;
};

export const createWrittenTestimonial = async (payload) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(
    `${API_BASE_URL}/api/admin/testimonials/written`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    }
  );
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to add written review");
  }
  return data;
};

export const updateWrittenTestimonial = async (id, payload) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(
    `${API_BASE_URL}/api/admin/testimonials/written/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    }
  );
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to update written review");
  }
  return data;
};

export const deleteTestimonial = async (id) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/testimonials/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to delete testimonial");
  }
  return data;
};

export const getBlogs = async () => {
  const response = await fetch(`${API_BASE_URL}/api/blogs`, {
    method: "GET",
    cache: "no-store",
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch blogs");
  }
  return data.blogs || [];
};

export const getBlogBySlug = async (slug) => {
  const response = await fetch(`${API_BASE_URL}/api/blogs/${slug}`, {
    method: "GET",
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch blog");
  }
  return data.blog || null;
};

export const getAdminBlogs = async () => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/blogs`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch blogs");
  }
  return data.blogs || [];
};

export const createBlog = async (formData) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/blogs`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to publish blog");
  }
  return data;
};

export const updateBlog = async (id, formData) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/blogs/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to update blog");
  }
  return data;
};

export const deleteBlog = async (id) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/blogs/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to delete blog");
  }
  return data;
};

export const submitPageInquiry = async (payload) => {
  const response = await fetch(`${API_BASE_URL}/api/page-inquiries`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to submit inquiry");
  }
  return data;
};

export const getAdminPageInquiries = async (pageKey = "all") => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const query = pageKey && pageKey !== "all" ? `?pageKey=${encodeURIComponent(pageKey)}` : "";
  const response = await fetch(`${API_BASE_URL}/api/admin/page-inquiries${query}`, {
    method: "GET",
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch page inquiries");
  }
  return {
    inquiries: data.inquiries || [],
    counts: data.counts || {},
  };
};

export const updatePageInquiryStatus = async (id, status, reason) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const payload = { status };
  if (reason !== undefined) {
    payload.reason = reason;
  }

  const response = await fetch(
    `${API_BASE_URL}/api/admin/page-inquiries/${id}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    }
  );
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to update inquiry status");
  }
  return data.inquiry;
};

export const deletePageInquiry = async (id) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(
    `${API_BASE_URL}/api/admin/page-inquiries/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to delete inquiry");
  }
  return data;
};

export const getScrollVideos = async () => {
  const response = await fetch(`${API_BASE_URL}/api/scroll-videos`, {
    method: "GET",
    cache: "no-store",
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch scroll videos");
  }
  return data.videos || [];
};

export const getAdminScrollVideos = async () => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/scroll-videos`, {
    method: "GET",
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch scroll videos");
  }
  return data.videos || [];
};

export const createScrollVideo = async (formData) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/scroll-videos`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to upload scroll video");
  }
  return data;
};

export const updateScrollVideo = async (id, formData) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(
    `${API_BASE_URL}/api/admin/scroll-videos/${id}`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    }
  );
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to update scroll video");
  }
  return data;
};

export const deleteScrollVideo = async (id) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(
    `${API_BASE_URL}/api/admin/scroll-videos/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to delete scroll video");
  }
  return data;
};

export const getContactDetails = async () => {
  const response = await fetch(`${API_BASE_URL}/api/contact-details`, {
    method: "GET",
    cache: "no-store",
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch contact details");
  }
  return data.details;
};

export const updateContactDetails = async (payload) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/contact-details`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to update contact details");
  }
  return data;
};

export const getCourseCards = async (pageKey) => {
  const query = pageKey ? `?pageKey=${encodeURIComponent(pageKey)}` : "";
  const response = await fetch(`${API_BASE_URL}/api/course-cards${query}`, {
    method: "GET",
    cache: "no-store",
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch course cards");
  }
  return data.cards || [];
};

export const getAdminCourseCards = async (pageKey) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const query = pageKey ? `?pageKey=${encodeURIComponent(pageKey)}` : "";
  const response = await fetch(
    `${API_BASE_URL}/api/admin/course-cards${query}`,
    {
      method: "GET",
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch course cards");
  }
  return {
    cards: data.cards || [],
    counts: data.counts || {},
  };
};

export const createCourseCard = async (formData) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/course-cards`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to add card");
  }
  return data;
};

export const updateCourseCard = async (id, formData) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(
    `${API_BASE_URL}/api/admin/course-cards/${id}`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    }
  );
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to update card");
  }
  return data;
};

export const deleteCourseCard = async (id) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(
    `${API_BASE_URL}/api/admin/course-cards/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to delete card");
  }
  return data;
};

export const submitGeneralInquiry = async (payload) => {
  const response = await fetch(`${API_BASE_URL}/api/inquiries`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to submit inquiry");
  }
  return data;
};

export const getAdminGeneralInquiries = async (source = "all") => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const query =
    source && source !== "all" ? `?source=${encodeURIComponent(source)}` : "";
  const response = await fetch(`${API_BASE_URL}/api/admin/inquiries${query}`, {
    method: "GET",
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch inquiries");
  }
  return {
    inquiries: data.inquiries || [],
    counts: data.counts || {},
  };
};

export const updateGeneralInquiryStatus = async (id, status, reason) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const payload = { status };
  if (reason !== undefined) {
    payload.reason = reason;
  }

  const response = await fetch(
    `${API_BASE_URL}/api/admin/inquiries/${id}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    }
  );
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to update inquiry status");
  }
  return data.inquiry;
};

export const deleteGeneralInquiry = async (id) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/inquiries/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to delete inquiry");
  }
  return data;
};

export const getOfferedCourses = async () => {
  const response = await fetch(`${API_BASE_URL}/api/offered-courses`, {
    method: "GET",
    cache: "no-store",
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch offered courses");
  }
  return data.courses || [];
};

export const getAdminOfferedCourses = async () => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/offered-courses`, {
    method: "GET",
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch offered courses");
  }
  return data.courses || [];
};

export const createOfferedCourse = async (formData) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/offered-courses`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to add offered course");
  }
  return data;
};

export const updateOfferedCourse = async (id, formData) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(
    `${API_BASE_URL}/api/admin/offered-courses/${id}`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    }
  );
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to update offered course");
  }
  return data;
};

export const deleteOfferedCourse = async (id) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(
    `${API_BASE_URL}/api/admin/offered-courses/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to delete offered course");
  }
  return data;
};

export const getAnnouncements = async () => {
  const response = await fetch(`${API_BASE_URL}/api/announcements`, {
    method: "GET",
    cache: "no-store",
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch announcements");
  }
  return data.announcements || [];
};

export const getAdminAnnouncements = async () => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/announcements`, {
    method: "GET",
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch announcements");
  }
  return data.announcements || [];
};

export const createAnnouncement = async (payload) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/announcements`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to add announcement");
  }
  return data;
};

export const updateAnnouncement = async (id, payload) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(
    `${API_BASE_URL}/api/admin/announcements/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    }
  );
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to update announcement");
  }
  return data;
};

export const deleteAnnouncement = async (id) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(
    `${API_BASE_URL}/api/admin/announcements/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to delete announcement");
  }
  return data;
};

export const seedCourseCards = async (pageKey, cards) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/course-cards/seed`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ pageKey, cards }),
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to import default cards");
  }
  return data;
};

export const getCoursePageContent = async (pageKey) => {
  const response = await fetch(
    `${API_BASE_URL}/api/course-page-content?pageKey=${encodeURIComponent(pageKey)}`,
    {
      method: "GET",
      cache: "no-store",
    }
  );
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch page content");
  }
  return data.content || null;
};

export const updateCoursePageContent = async (pageKey, payload) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(
    `${API_BASE_URL}/api/admin/course-page-content/${encodeURIComponent(pageKey)}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    }
  );
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to update page content");
  }
  return data;
};

export const getAdminRoleUsers = async () => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/roles`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch role users");
  }
  return data.users || [];
};

export const createAdminRoleUser = async (payload) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/roles`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to create role user");
  }
  return data;
};

export const updateAdminRoleUser = async (id, payload) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/roles/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to update role user");
  }
  return data;
};

export const deleteAdminRoleUser = async (id) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/roles/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to delete role user");
  }
  return data;
};

export const getMentors = async () => {
  const response = await fetch(`${API_BASE_URL}/api/mentors`, {
    method: "GET",
    cache: "no-store",
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch mentors");
  }
  return data.mentors || [];
};

export const getAdminMentors = async () => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/mentors`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch mentors");
  }
  return data.mentors || [];
};

export const createMentor = async (formData) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/mentors`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to add mentor");
  }
  return data;
};

export const seedDefaultMentors = async (mentors) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/mentors/seed`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ mentors }),
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to import default mentors");
  }
  return data;
};

export const updateMentor = async (id, formData) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/mentors/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to update mentor");
  }
  return data;
};

export const deleteMentor = async (id) => {
  const token = getAdminToken();
  if (!token) throw new Error("No admin token found");

  const response = await fetch(`${API_BASE_URL}/api/admin/mentors/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to delete mentor");
  }
  return data;
};

export { API_BASE_URL };

