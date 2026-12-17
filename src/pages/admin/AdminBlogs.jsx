import { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  Plus,
  Trash2,
  Calendar,
  X,
  ImagePlus,
  Search,
  FileText,
  Pencil,
  Eye,
  Tag,
  Globe,
  CheckCircle2,
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Link2,
  Heading2,
  Heading3,
  RemoveFormatting,
} from "lucide-react";

import {
  getAdminBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
  resolveMediaUrl,
} from "../../lib/api";
import "./AdminBlogs.css";

const normalizeBlog = (blog) => ({
  ...blog,
  id: blog._id || blog.id,
});

const stripHtml = (html) =>
  (html || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const sanitizeHtml = (html) =>
  (html || "").replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "");

const initialBlogs = [
  {
    id: 1,
    title: "How AI Video Workflows Are Transforming Brand Storytelling",
    slug: "how-ai-video-workflows-are-transforming-brand-storytelling",
    category: "AI Video",
    date: "Dec 04, 2026",
    summary:
      "Learn how creative teams move from text prompts to 4K video drafts in minutes.",
    description:
      "AI video workflows are changing how brands create and publish content. Creative teams can now plan, generate and refine video concepts using modern AI-powered tools.",
    coverImage: "",
    seoTitle: "AI Video Workflows for Brand Storytelling",
    seoKeywords: "AI video, brand storytelling, video marketing",
    seoDescription:
      "Explore how AI video workflows help brands create engaging visual stories.",
  },
  {
    id: 2,
    title: "Top 5 Skills Every Digital Marketer Needs in 2026",
    slug: "top-5-skills-every-digital-marketer-needs-in-2026",
    category: "Digital Marketing",
    date: "Dec 01, 2026",
    summary:
      "A practical breakdown of SEO, performance ads, and AI-assisted content creation.",
    description:
      "Digital marketing continues to evolve. Learn about the important skills that help marketers grow businesses, reach audiences and improve campaign performance.",
    coverImage: "",
    seoTitle: "Top Digital Marketing Skills in 2026",
    seoKeywords: "digital marketing, SEO, performance marketing",
    seoDescription:
      "Discover five essential digital marketing skills to develop in 2026.",
  },
];

const emptyForm = {
  title: "",
  slug: "",
  category: "",
  summary: "",
  description: "",
  coverImage: "",
  seoTitle: "",
  seoKeywords: "",
  seoDescription: "",
};

const createSlug = (value) => {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
};

export default function AdminBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [coverPreview, setCoverPreview] = useState("");
  const [coverFile, setCoverFile] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const [selectedBlog, setSelectedBlog] = useState(null);
  const editorRef = useRef(null);

  useEffect(() => {
    if (isFormOpen && editorRef.current) {
      if (editorRef.current.innerHTML !== (form.description || "")) {
        editorRef.current.innerHTML = form.description || "";
      }
    }
  }, [isFormOpen, editingId]);

  const execEditorCommand = (command, value = null) => {
    if (!editorRef.current) return;
    editorRef.current.focus();
    document.execCommand(command, false, value);
    setForm((prev) => ({
      ...prev,
      description: editorRef.current.innerHTML,
    }));
  };

  const handleAddLink = () => {
    const url = window.prompt("Enter URL (https://...):");
    if (!url) return;
    execEditorCommand("createLink", url.trim());
  };

  useEffect(() => {
    let active = true;
    getAdminBlogs()
      .then((list) => {
        if (active) {
          setBlogs(list.map(normalizeBlog));
        }
      })
      .catch((error) => {
        console.error("Load Admin Blogs Error:", error);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredBlogs = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    if (!search) return blogs;

    return blogs.filter((blog) =>
      [
        blog.title,
        blog.category,
        blog.slug,
        blog.summary,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search)
    );
  }, [blogs, searchTerm]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => {
      const updated = {
        ...prev,
        [name]: value,
      };

      if (name === "title") {
        updated.slug = createSlug(value);
      }

      return updated;
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size should be less than 5MB.");
      e.target.value = "";
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    setCoverPreview((oldPreview) => {
      if (oldPreview && oldPreview.startsWith("blob:")) {
        URL.revokeObjectURL(oldPreview);
      }
      return previewUrl;
    });

    setCoverFile(file);
    setForm((prev) => ({
      ...prev,
      coverImage: previewUrl,
    }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setCoverFile(null);

    setCoverPreview((oldPreview) => {
      if (oldPreview && oldPreview.startsWith("blob:")) {
        URL.revokeObjectURL(oldPreview);
      }
      return "";
    });

    setEditingId(null);
  };

  const openAddForm = () => {
    resetForm();
    setIsFormOpen(true);
    setSelectedBlog(null);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    resetForm();
  };

  const handleEditBlog = (blog) => {
    setEditingId(blog.id);

    setForm({
      title: blog.title || "",
      slug: blog.slug || "",
      category: blog.category || "",
      summary: blog.summary || "",
      description: blog.description || "",
      coverImage: blog.coverImage || "",
      seoTitle: blog.seoTitle || "",
      seoKeywords: blog.seoKeywords || "",
      seoDescription: blog.seoDescription || "",
    });

    setCoverFile(null);
    setCoverPreview(blog.coverImage ? resolveMediaUrl(blog.coverImage) : "");
    setIsFormOpen(true);
    setSelectedBlog(null);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      alert("Please enter blog title.");
      return;
    }

    if (!stripHtml(form.description)) {
      alert("Please enter blog description.");
      return;
    }

    const formData = new FormData();
    formData.append("title", form.title.trim());
    formData.append("slug", form.slug || createSlug(form.title));
    formData.append("category", form.category.trim() || "General");
    formData.append("summary", form.summary.trim());
    formData.append("description", form.description.trim());
    formData.append("seoTitle", form.seoTitle.trim());
    formData.append("seoKeywords", form.seoKeywords.trim());
    formData.append("seoDescription", form.seoDescription.trim());
    if (coverFile) {
      formData.append("coverImage", coverFile);
    }

    setSaving(true);
    try {
      if (editingId) {
        const res = await updateBlog(editingId, formData);
        const updated = normalizeBlog(res.blog);
        setBlogs((prev) =>
          prev.map((blog) => (blog.id === editingId ? updated : blog))
        );
      } else {
        const res = await createBlog(formData);
        const created = normalizeBlog(res.blog);
        setBlogs((prev) => [created, ...prev]);
      }

      setIsFormOpen(false);
      resetForm();
    } catch (error) {
      alert(error.message || "Failed to save blog.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteBlog = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    try {
      await deleteBlog(id);
      setBlogs((prev) => prev.filter((blog) => blog.id !== id));

      if (selectedBlog?.id === id) {
        setSelectedBlog(null);
      }
    } catch (error) {
      alert(error.message || "Failed to delete blog.");
    }
  };

  const handleViewBlog = (blog) => {
    setSelectedBlog(blog);
  };

  return (
    <section className="admin-blogs-page">

      {/* =====================================
          PAGE HEADER
      ====================================== */}

      <div className="admin-blogs-header">

        <div className="admin-blogs-header-content">

          <span className="admin-blogs-kicker">
            <BookOpen size={14} />
            BLOG MANAGEMENT
          </span>

          <h1>Manage Blog Posts</h1>

          <p>
            Create, edit and manage your website blog articles
            with SEO details.
          </p>

        </div>

        <button
          type="button"
          className="admin-blog-add-btn"
          onClick={openAddForm}
        >
          <Plus size={18} />
          Add New Blog
        </button>

      </div>

      {/* =====================================
          BLOG STATISTICS
      ====================================== */}

      <div className="admin-blog-stats">

        <div className="admin-blog-stat-card">
          <div className="admin-blog-stat-icon">
            <BookOpen size={21} />
          </div>

          <div>
            <span>Total Blogs</span>
            <strong>{blogs.length}</strong>
          </div>
        </div>

        <div className="admin-blog-stat-card">
          <div className="admin-blog-stat-icon purple">
            <FileText size={21} />
          </div>

          <div>
            <span>Blog Articles</span>
            <strong>{blogs.length}</strong>
          </div>
        </div>

        <div className="admin-blog-stat-card">
          <div className="admin-blog-stat-icon blue">
            <Globe size={21} />
          </div>

          <div>
            <span>SEO Ready</span>
            <strong>
              {blogs.filter(
                (blog) =>
                  blog.seoTitle &&
                  blog.seoDescription &&
                  blog.seoKeywords
              ).length}
            </strong>
          </div>
        </div>

      </div>

      {/* =====================================
          ADD / EDIT BLOG FORM
      ====================================== */}

      {isFormOpen && (

        <div className="admin-blog-form-section" id="admin-blog-form">

          <div className="admin-blog-form-heading">

            <div>
              <span className="admin-blogs-kicker">
                <FileText size={14} />
                BLOG EDITOR
              </span>

              <h2>
                {editingId ? "Edit Blog Post" : "Create New Blog"}
              </h2>

              <p>
                Add your blog content and configure search engine details.
              </p>
            </div>

            <button
              type="button"
              className="admin-blog-close-btn"
              onClick={closeForm}
              aria-label="Close blog form"
            >
              <X size={20} />
            </button>

          </div>

          <form
            className="admin-blog-form"
            onSubmit={handleSubmit}
          >

            {/* BASIC INFORMATION */}

            <div className="admin-blog-form-group">

              <div className="admin-blog-group-title">
                <FileText size={17} />
                <h3>Basic Information</h3>
              </div>

              <div className="admin-blog-form-grid">

                <label className="admin-blog-field full-width">
                  <span>Blog Title *</span>

                  <input
                    type="text"
                    name="title"
                    placeholder="Enter your blog title"
                    value={form.title}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label className="admin-blog-field">
                  <span>Blog Slug (Auto Generated)</span>

                  <input
                    type="text"
                    name="slug"
                    value={form.slug}
                    readOnly
                    placeholder="blog-title-will-appear-here"
                  />

                  <small>
                    URL-friendly slug generated from your title.
                  </small>
                </label>

                <label className="admin-blog-field">
                  <span>Category</span>

                  <input
                    type="text"
                    name="category"
                    placeholder="AI Video, Marketing, Technology..."
                    value={form.category}
                    onChange={handleChange}
                  />
                </label>

                <label className="admin-blog-field full-width">
                  <span>Short Summary *</span>

                  <textarea
                    name="summary"
                    rows="3"
                    placeholder="Write a short summary for your blog card..."
                    value={form.summary}
                    onChange={handleChange}
                    required
                  />
                </label>

                <div className="admin-blog-field full-width">
                  <span>Full Description *</span>

                  <div className="admin-rte-wrapper">
                    <div className="admin-rte-toolbar" role="toolbar" aria-label="Text formatting">
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => execEditorCommand("bold")}
                        title="Bold"
                      >
                        <Bold size={14} />
                      </button>
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => execEditorCommand("italic")}
                        title="Italic"
                      >
                        <Italic size={14} />
                      </button>
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => execEditorCommand("underline")}
                        title="Underline"
                      >
                        <Underline size={14} />
                      </button>
                      <span className="admin-rte-divider" />
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => execEditorCommand("formatBlock", "H2")}
                        title="Heading 2"
                      >
                        <Heading2 size={14} />
                      </button>
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => execEditorCommand("formatBlock", "H3")}
                        title="Heading 3"
                      >
                        <Heading3 size={14} />
                      </button>
                      <span className="admin-rte-divider" />
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => execEditorCommand("insertUnorderedList")}
                        title="Bullet List"
                      >
                        <List size={14} />
                      </button>
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => execEditorCommand("insertOrderedList")}
                        title="Numbered List"
                      >
                        <ListOrdered size={14} />
                      </button>
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={handleAddLink}
                        title="Insert Link"
                      >
                        <Link2 size={14} />
                      </button>
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => execEditorCommand("removeFormat")}
                        title="Clear Formatting"
                      >
                        <RemoveFormatting size={14} />
                      </button>
                    </div>

                    <div
                      ref={editorRef}
                      className="admin-rte-editor"
                      contentEditable
                      suppressContentEditableWarning
                      data-placeholder="Write your complete blog content here..."
                      onInput={(e) => {
                        const html = e.currentTarget.innerHTML;
                        setForm((prev) => ({
                          ...prev,
                          description: html,
                        }));
                      }}
                    />
                  </div>

                  <small>
                    Format your blog article with headings, bold text, lists, and links.
                  </small>
                </div>

              </div>

            </div>

            {/* COVER IMAGE */}

            <div className="admin-blog-form-group">

              <div className="admin-blog-group-title">
                <ImagePlus size={17} />
                <h3>Blog Cover Image</h3>
              </div>

              <label className="admin-blog-upload">

                {coverPreview ? (
                  <img
                    src={coverPreview}
                    alt="Blog cover preview"
                    className="admin-blog-image-preview"
                  />
                ) : (
                  <div className="admin-blog-upload-placeholder">
                    <ImagePlus size={35} />

                    <strong>Upload Blog Cover Image</strong>

                    <span>
                      Click to select an image (Max 5MB)
                    </span>

                    <small>JPG, PNG, WEBP</small>
                  </div>
                )}

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                />

              </label>

              {coverPreview && (
                <button
                  type="button"
                  className="admin-blog-remove-image"
                  onClick={() => {
                    setCoverPreview((oldPreview) => {
                      if (oldPreview) URL.revokeObjectURL(oldPreview);
                      return "";
                    });

                    setForm((prev) => ({
                      ...prev,
                      coverImage: "",
                    }));
                  }}
                >
                  <Trash2 size={14} />
                  Remove Cover Image
                </button>
              )}

            </div>

            {/* SEO INFORMATION */}

            <div className="admin-blog-form-group">

              <div className="admin-blog-group-title">
                <Globe size={17} />
                <h3>SEO Settings</h3>
              </div>

              <div className="admin-blog-form-grid">

                <label className="admin-blog-field full-width">
                  <span>SEO Title</span>

                  <input
                    type="text"
                    name="seoTitle"
                    placeholder="Enter SEO title"
                    value={form.seoTitle}
                    onChange={handleChange}
                  />

                  <small>
                    Recommended: around 50–60 characters.
                  </small>
                </label>

                <label className="admin-blog-field full-width">
                  <span>SEO Keywords</span>

                  <input
                    type="text"
                    name="seoKeywords"
                    placeholder="AI video, digital marketing, web development..."
                    value={form.seoKeywords}
                    onChange={handleChange}
                  />

                  <small>
                    Separate keywords with commas.
                  </small>
                </label>

                <label className="admin-blog-field full-width">
                  <span>SEO Description</span>

                  <textarea
                    name="seoDescription"
                    rows="4"
                    placeholder="Write SEO meta description..."
                    value={form.seoDescription}
                    onChange={handleChange}
                  />

                  <small>
                    Recommended: around 150–160 characters.
                  </small>
                </label>

              </div>

            </div>

            {/* FORM ACTIONS */}

            <div className="admin-blog-form-actions">

              <button
                type="button"
                className="admin-blog-cancel-btn"
                onClick={closeForm}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="admin-blog-submit"
              >
                <CheckCircle2 size={17} />
                {editingId ? "Update Blog" : "Publish Blog"}
              </button>

            </div>

          </form>

        </div>

      )}

      {/* =====================================
          BLOG LIST HEADER
      ====================================== */}

      <div className="admin-blogs-list-header">

        <div>
          <h2>All Blog Posts</h2>
          <p>
            Manage all your website articles from here.
          </p>
        </div>

        <div className="admin-blog-search">

          <Search size={17} />

          <input
            type="search"
            placeholder="Search blogs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

        </div>

      </div>

      {/* =====================================
          BLOG LIST
      ====================================== */}

      <div className="admin-blogs-list">

        {filteredBlogs.length > 0 ? (

          filteredBlogs.map((post) => (

            <article className="admin-blog-card" key={post.id}>

              <div className="admin-blog-card-image">

                {post.coverImage ? (
                  <img
                    src={resolveMediaUrl(post.coverImage)}
                    alt={post.title}
                  />
                ) : (
                  <div className="admin-blog-no-image">
                    <ImagePlus size={28} />
                    <span>No Cover Image</span>
                  </div>
                )}

              </div>

              <div className="admin-blog-card-content">

                <div className="admin-blog-card-top">

                  <div className="admin-blog-card-main">

                    <span className="admin-blog-category">
                      <Tag size={12} />
                      {post.category || "General"}
                    </span>

                    <h3>{post.title}</h3>

                  </div>

                  <div className="admin-blog-card-actions">

                    <button
                      type="button"
                      className="admin-blog-view"
                      onClick={() => handleViewBlog(post)}
                      title="View Blog"
                    >
                      <Eye size={16} />
                    </button>

                    <button
                      type="button"
                      className="admin-blog-edit"
                      onClick={() => handleEditBlog(post)}
                      title="Edit Blog"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      type="button"
                      className="admin-blog-delete"
                      onClick={() => handleDeleteBlog(post.id)}
                      title="Delete Blog"
                    >
                      <Trash2 size={16} />
                    </button>

                  </div>

                </div>

                {post.summary && (
                  <p className="admin-blog-card-summary">
                    {post.summary}
                  </p>
                )}

                <div className="admin-blog-card-meta">

                  <span>
                    <Calendar size={13} />
                    {post.date}
                  </span>

                  <span className="admin-blog-slug">
                    /{post.slug}
                  </span>

                </div>

              </div>

            </article>

          ))

        ) : (

          <div className="admin-blog-empty">

            <BookOpen size={38} />

            <h3>No blogs found</h3>

            <p>
              Try another search or create a new blog post.
            </p>

            {!isFormOpen && (
              <button
                type="button"
                onClick={openAddForm}
                className="admin-blog-add-btn"
              >
                <Plus size={16} />
                Add New Blog
              </button>
            )}

          </div>

        )}

      </div>

      {/* =====================================
          BLOG PREVIEW MODAL
      ====================================== */}

      {selectedBlog && (

        <div
          className="admin-blog-modal-overlay"
          onClick={() => setSelectedBlog(null)}
        >

          <div
            className="admin-blog-preview-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="admin-blog-modal-header">

              <h2>Blog Preview</h2>

              <button
                type="button"
                onClick={() => setSelectedBlog(null)}
              >
                <X size={20} />
              </button>

            </div>

            <div className="admin-blog-preview-content">

              {selectedBlog.coverImage && (
                <img
                  src={resolveMediaUrl(selectedBlog.coverImage)}
                  alt={selectedBlog.title}
                  className="admin-blog-preview-cover"
                />
              )}

              <span className="admin-blog-category">
                {selectedBlog.category}
              </span>

              <h1>{selectedBlog.title}</h1>

              <div className="admin-blog-preview-date">
                <Calendar size={14} />
                {selectedBlog.date}
              </div>

              <h3>Short Summary</h3>
              <p>{selectedBlog.summary}</p>

              <h3>Description</h3>
              <div
                className="admin-blog-preview-description"
                dangerouslySetInnerHTML={{
                  __html: sanitizeHtml(selectedBlog.description),
                }}
              />

              <div className="admin-blog-preview-seo">

                <h3>SEO Details</h3>

                <strong>SEO Title</strong>
                <p>{selectedBlog.seoTitle || "Not added"}</p>

                <strong>SEO Keywords</strong>
                <p>{selectedBlog.seoKeywords || "Not added"}</p>

                <strong>SEO Description</strong>
                <p>{selectedBlog.seoDescription || "Not added"}</p>

              </div>

            </div>

          </div>

        </div>

      )}

    </section>
  );
}