import { useEffect, useRef, useState } from "react";
import {
  LayoutGrid,
  Plus,
  Pencil,
  Trash2,
  ImagePlus,
  CheckCircle2,
  AlertCircle,
  X,
  Download,
  FileText,
  Save,
} from "lucide-react";
import {
  getAdminCourseCards,
  createCourseCard,
  updateCourseCard,
  deleteCourseCard,
  seedCourseCards,
  getCoursePageContent,
  updateCoursePageContent,
  resolveMediaUrl,
} from "../../lib/api";
import {
  DEFAULT_CARDS_BY_PAGE,
  DEFAULT_CONTENT_BY_PAGE,
} from "../../data/coursePageDefaults";
import "./AdminCourseCards.css";

const PAGE_TABS = [
  { key: "ai-tools", label: "AI Tools", categoryHint: "Video, Image, Writing, Audio, Design" },
  { key: "digital-marketing", label: "Digital Marketing", categoryHint: "SEO, PPC, Social Media" },
  { key: "web-development", label: "Web Development", categoryHint: "Frontend, Backend, Database" },
  { key: "graphic-designing", label: "Graphic Designing", categoryHint: "Design, Illustration, Branding" },
  { key: "video-editing", label: "Video Editing", categoryHint: "Editing, Color, Audio, Motion, AI" },
];

export default function AdminCourseCards() {
  const [activePage, setActivePage] = useState("ai-tools");
  const [cards, setCards] = useState([]);
  const [counts, setCounts] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);

  const [form, setForm] = useState({
    title: "",
    category: "",
    description: "",
  });
  const [iconFile, setIconFile] = useState(null);
  const [iconPreview, setIconPreview] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState({ type: "", message: "" });
  const fileInputRef = useRef(null);

  const [contentForm, setContentForm] = useState(
    DEFAULT_CONTENT_BY_PAGE["ai-tools"]
  );
  const [savingContent, setSavingContent] = useState(false);

  const currentTab =
    PAGE_TABS.find((t) => t.key === activePage) || PAGE_TABS[0];

  const loadPageData = async (pageKey) => {
    setLoading(true);
    try {
      const [cardsRes, contentRes] = await Promise.all([
        getAdminCourseCards(pageKey),
        getCoursePageContent(pageKey),
      ]);
      setCards(cardsRes.cards);
      setCounts(cardsRes.counts);

      const fallback = DEFAULT_CONTENT_BY_PAGE[pageKey];
      if (contentRes) {
        setContentForm({
          label: contentRes.label || fallback.label,
          heading: contentRes.heading || fallback.heading,
          paragraph1: contentRes.paragraph1 || fallback.paragraph1,
          paragraph2: contentRes.paragraph2 || fallback.paragraph2,
          buttonText: contentRes.buttonText || fallback.buttonText,
          panelKicker: contentRes.panelKicker || fallback.panelKicker,
          panelTitle: contentRes.panelTitle || fallback.panelTitle,
          panelFooter: contentRes.panelFooter || fallback.panelFooter,
          highlights:
            Array.isArray(contentRes.highlights) &&
            contentRes.highlights.length > 0
              ? contentRes.highlights
              : fallback.highlights,
          bottomTitle: contentRes.bottomTitle || fallback.bottomTitle,
          bottomDescription:
            contentRes.bottomDescription || fallback.bottomDescription,
          bottomButtonText:
            contentRes.bottomButtonText || fallback.bottomButtonText,
        });
      } else {
        setContentForm(fallback);
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Could not load page data",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPageData(activePage);
  }, [activePage]);

  useEffect(() => {
    return () => {
      if (iconPreview && iconPreview.startsWith("blob:")) {
        URL.revokeObjectURL(iconPreview);
      }
    };
  }, [iconPreview]);

  const resetForm = () => {
    setForm({ title: "", category: "", description: "" });
    if (iconPreview && iconPreview.startsWith("blob:")) {
      URL.revokeObjectURL(iconPreview);
    }
    setIconFile(null);
    setIconPreview("");
    setEditingId(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleTabSwitch = (key) => {
    setActivePage(key);
    resetForm();
    setStatus({ type: "", message: "" });
  };

  const handleIconChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setStatus({
        type: "error",
        message: "Please select a valid image file (PNG, JPG, WEBP, SVG).",
      });
      return;
    }

    if (iconPreview && iconPreview.startsWith("blob:")) {
      URL.revokeObjectURL(iconPreview);
    }
    setIconFile(file);
    setIconPreview(URL.createObjectURL(file));
    setStatus({ type: "", message: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    if (!form.title.trim() || !form.description.trim()) {
      setStatus({
        type: "error",
        message: "Card title and description are required.",
      });
      return;
    }

    const formData = new FormData();
    formData.append("pageKey", activePage);
    formData.append("title", form.title.trim());
    formData.append("category", form.category.trim() || "General");
    formData.append("description", form.description.trim());
    if (iconFile) {
      formData.append("iconImage", iconFile);
    }

    setSaving(true);
    try {
      if (editingId) {
        const res = await updateCourseCard(editingId, formData);
        setCards((prev) =>
          prev.map((item) => (item._id === editingId ? res.card : item))
        );
        setStatus({
          type: "success",
          message: res.message || "Card updated successfully!",
        });
      } else {
        const res = await createCourseCard(formData);
        setCards((prev) => [res.card, ...prev]);
        setCounts((prev) => ({
          ...prev,
          [activePage]: (prev[activePage] || 0) + 1,
        }));
        setStatus({
          type: "success",
          message: res.message || "Card added successfully!",
        });
      }
      resetForm();
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Failed to save card",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleSeedDefaults = async () => {
    const defaults = DEFAULT_CARDS_BY_PAGE[activePage] || [];
    if (defaults.length === 0) return;

    setSeeding(true);
    setStatus({ type: "", message: "" });
    try {
      const res = await seedCourseCards(activePage, defaults);
      setCards((prev) => [...res.cards, ...prev]);
      setCounts((prev) => ({
        ...prev,
        [activePage]: (prev[activePage] || 0) + res.cards.length,
      }));
      setStatus({
        type: "success",
        message: res.message || "Default cards imported!",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Failed to import default cards",
      });
    } finally {
      setSeeding(false);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item._id);
    setForm({
      title: item.title || "",
      category: item.category || "",
      description: item.description || "",
    });
    if (iconPreview && iconPreview.startsWith("blob:")) {
      URL.revokeObjectURL(iconPreview);
    }
    setIconFile(null);
    setIconPreview(item.iconImage ? resolveMediaUrl(item.iconImage) : "");
    if (fileInputRef.current) fileInputRef.current.value = "";
    setStatus({ type: "", message: "" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this card?")) return;
    setStatus({ type: "", message: "" });

    try {
      const res = await deleteCourseCard(id);
      setCards((prev) => prev.filter((item) => item._id !== id));
      setCounts((prev) => ({
        ...prev,
        [activePage]: Math.max(0, (prev[activePage] || 1) - 1),
      }));
      if (editingId === id) resetForm();
      setStatus({
        type: "success",
        message: res.message || "Card deleted successfully",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Failed to delete card",
      });
    }
  };

  const handleHighlightChange = (idx, field, value) => {
    setContentForm((prev) => ({
      ...prev,
      highlights: prev.highlights.map((h, i) =>
        i === idx ? { ...h, [field]: value } : h
      ),
    }));
  };

  const handleSaveContent = async (e) => {
    e.preventDefault();
    setSavingContent(true);
    setStatus({ type: "", message: "" });
    try {
      const res = await updateCoursePageContent(activePage, contentForm);
      setStatus({
        type: "success",
        message:
          res.message || `${currentTab.label} content updated successfully!`,
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Failed to save page content",
      });
    } finally {
      setSavingContent(false);
    }
  };

  return (
    <section className="admin-course-cards-page">
      <div className="admin-cc-header">
        <div>
          <span className="admin-cc-kicker">
            <LayoutGrid size={14} /> NAVBAR COURSE CARDS &amp; CONTENT
          </span>
          <h1>Manage Page Cards, Icons &amp; Content</h1>
          <p>
            Select any of the 5 navbar pages below to manage all its course
            cards, icons, and the About/Introduction section content.
          </p>
        </div>
      </div>

      {/* 5 NAVBAR PAGE BUTTONS */}
      <div className="admin-cc-tabs" role="tablist" aria-label="Select page">
        {PAGE_TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`admin-cc-tab-btn ${
              activePage === tab.key ? "active" : ""
            }`}
            onClick={() => handleTabSwitch(tab.key)}
          >
            <span>{tab.label}</span>
            <strong className="admin-cc-tab-count">
              {counts[tab.key] ?? 0}
            </strong>
          </button>
        ))}
      </div>

      {status.message && (
        <div className={`admin-cc-alert ${status.type}`}>
          {status.type === "success" ? (
            <CheckCircle2 size={16} />
          ) : (
            <AlertCircle size={16} />
          )}
          <span>{status.message}</span>
        </div>
      )}

      {/* ADD / EDIT CARD FORM */}
      <form className="admin-cc-form" onSubmit={handleSubmit}>
        <div className="admin-cc-form-head">
          <h2>
            {editingId
              ? `Edit Card (${currentTab.label})`
              : `Add Card to ${currentTab.label}`}
          </h2>
          {editingId && (
            <button
              type="button"
              className="admin-cc-cancel"
              onClick={resetForm}
            >
              <X size={14} /> Cancel Edit
            </button>
          )}
        </div>

        <div className="admin-cc-form-row">
          <label className="admin-cc-field">
            <span>Card Name / Title *</span>
            <input
              required
              type="text"
              placeholder={`Enter ${currentTab.label} card title...`}
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </label>

          <label className="admin-cc-field">
            <span>Category / Type</span>
            <input
              type="text"
              placeholder={currentTab.categoryHint}
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
          </label>
        </div>

        <label className="admin-cc-field">
          <span>Card Description *</span>
          <textarea
            required
            rows={2}
            placeholder="Short description shown on the card..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </label>

        <div className="admin-cc-icon-upload-row">
          <label className="admin-cc-upload-box">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleIconChange}
            />
            <ImagePlus size={20} />
            <div>
              <strong>
                {iconFile
                  ? iconFile.name
                  : "Upload Card Icon Image (PNG, JPG, WEBP, SVG)"}
              </strong>
              <span>Recommended square icon image</span>
            </div>
          </label>

          {iconPreview && (
            <div className="admin-cc-icon-preview">
              <img src={iconPreview} alt="Icon preview" />
            </div>
          )}
        </div>

        <button type="submit" className="admin-cc-submit" disabled={saving}>
          <Plus size={16} />
          {saving
            ? "Saving..."
            : editingId
              ? "Update Card"
              : `Add ${currentTab.label} Card`}
        </button>
      </form>

      {/* CARDS LIST FOR ACTIVE PAGE */}
      <div className="admin-cc-list-wrap">
        <div className="admin-cc-list-head">
          <h2>
            {currentTab.label} Cards ({cards.length})
          </h2>
          {cards.length === 0 && !loading && (
            <button
              type="button"
              className="admin-cc-seed-btn"
              onClick={handleSeedDefaults}
              disabled={seeding}
            >
              <Download size={14} />
              {seeding ? "Importing..." : "Import Default Cards to Edit"}
            </button>
          )}
        </div>

        {loading ? (
          <div className="admin-cc-empty">Loading cards...</div>
        ) : cards.length === 0 ? (
          <div className="admin-cc-empty">
            No custom cards in database for {currentTab.label} yet. Click
            &ldquo;Import Default Cards to Edit&rdquo; above or add a new card!
          </div>
        ) : (
          <div className="admin-cc-grid">
            {cards.map((item) => (
              <article key={item._id} className="admin-cc-card">
                <div className="admin-cc-card-top">
                  <div className="admin-cc-card-brand">
                    <div className="admin-cc-card-icon">
                      {item.iconImage ? (
                        <img
                          src={resolveMediaUrl(item.iconImage)}
                          alt={item.title}
                        />
                      ) : (
                        <LayoutGrid size={22} />
                      )}
                    </div>
                    <div>
                      <span className="admin-cc-card-cat">
                        {item.category || "General"}
                      </span>
                      <h3>{item.title}</h3>
                    </div>
                  </div>

                  <div className="admin-cc-card-actions">
                    <button
                      type="button"
                      className="admin-cc-edit-btn"
                      onClick={() => handleEdit(item)}
                      aria-label="Edit card"
                    >
                      <Pencil size={13} />
                    </button>
                    <button
                      type="button"
                      className="admin-cc-delete-btn"
                      onClick={() => handleDelete(item._id)}
                      aria-label="Delete card"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>

                <p>{item.description}</p>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* PAGE CONTENT SECTION EDITOR (THE FUTURE IS INTELLIGENT / ABOUT SECTION) */}
      <form className="admin-cc-form" onSubmit={handleSaveContent}>
        <div className="admin-cc-form-head">
          <div>
            <span className="admin-cc-kicker">
              <FileText size={14} /> ABOUT / INTRODUCTION CONTENT
            </span>
            <h2>Edit {currentTab.label} Bottom Content Section</h2>
          </div>
        </div>

        <div className="admin-cc-form-row">
          <label className="admin-cc-field">
            <span>Section Label (e.g. THE FUTURE IS INTELLIGENT)</span>
            <input
              type="text"
              value={contentForm.label}
              onChange={(e) =>
                setContentForm({ ...contentForm, label: e.target.value })
              }
            />
          </label>

          <label className="admin-cc-field">
            <span>Explore Button Text</span>
            <input
              type="text"
              value={contentForm.buttonText}
              onChange={(e) =>
                setContentForm({ ...contentForm, buttonText: e.target.value })
              }
            />
          </label>
        </div>

        <label className="admin-cc-field">
          <span>Section Heading</span>
          <input
            type="text"
            value={contentForm.heading}
            onChange={(e) =>
              setContentForm({ ...contentForm, heading: e.target.value })
            }
          />
        </label>

        <label className="admin-cc-field">
          <span>Paragraph 1</span>
          <textarea
            rows={3}
            value={contentForm.paragraph1}
            onChange={(e) =>
              setContentForm({ ...contentForm, paragraph1: e.target.value })
            }
          />
        </label>

        <label className="admin-cc-field">
          <span>Paragraph 2</span>
          <textarea
            rows={3}
            value={contentForm.paragraph2}
            onChange={(e) =>
              setContentForm({ ...contentForm, paragraph2: e.target.value })
            }
          />
        </label>

        <div className="admin-cc-form-row">
          <label className="admin-cc-field">
            <span>Right Panel Kicker</span>
            <input
              type="text"
              value={contentForm.panelKicker}
              onChange={(e) =>
                setContentForm({ ...contentForm, panelKicker: e.target.value })
              }
            />
          </label>

          <label className="admin-cc-field">
            <span>Right Panel Title</span>
            <input
              type="text"
              value={contentForm.panelTitle}
              onChange={(e) =>
                setContentForm({ ...contentForm, panelTitle: e.target.value })
              }
            />
          </label>
        </div>

        <div className="admin-cc-highlights-grid">
          {(contentForm.highlights || []).map((item, idx) => (
            <div key={idx} className="admin-cc-highlight-box">
              <label className="admin-cc-field">
                <span>Highlight {idx + 1} Title</span>
                <input
                  type="text"
                  value={item.title}
                  onChange={(e) =>
                    handleHighlightChange(idx, "title", e.target.value)
                  }
                />
              </label>
              <label className="admin-cc-field">
                <span>Highlight {idx + 1} Description</span>
                <input
                  type="text"
                  value={item.description}
                  onChange={(e) =>
                    handleHighlightChange(idx, "description", e.target.value)
                  }
                />
              </label>
            </div>
          ))}
        </div>

        <div className="admin-cc-form-row">
          <label className="admin-cc-field">
            <span>Panel Footer Tagline</span>
            <input
              type="text"
              value={contentForm.panelFooter}
              onChange={(e) =>
                setContentForm({ ...contentForm, panelFooter: e.target.value })
              }
            />
          </label>

          <label className="admin-cc-field">
            <span>Bottom Highlight Button Text</span>
            <input
              type="text"
              value={contentForm.bottomButtonText}
              onChange={(e) =>
                setContentForm({
                  ...contentForm,
                  bottomButtonText: e.target.value,
                })
              }
            />
          </label>
        </div>

        <div className="admin-cc-form-row">
          <label className="admin-cc-field">
            <span>Bottom Highlight Title</span>
            <input
              type="text"
              value={contentForm.bottomTitle}
              onChange={(e) =>
                setContentForm({ ...contentForm, bottomTitle: e.target.value })
              }
            />
          </label>

          <label className="admin-cc-field">
            <span>Bottom Highlight Description</span>
            <input
              type="text"
              value={contentForm.bottomDescription}
              onChange={(e) =>
                setContentForm({
                  ...contentForm,
                  bottomDescription: e.target.value,
                })
              }
            />
          </label>
        </div>

        <button
          type="submit"
          className="admin-cc-submit"
          disabled={savingContent}
        >
          <Save size={16} />
          {savingContent
            ? "Saving Content..."
            : `Save ${currentTab.label} Content`}
        </button>
      </form>
    </section>
  );
}
