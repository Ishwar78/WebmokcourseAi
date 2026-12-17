import { useEffect, useState } from "react";
import {
  GraduationCap,
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
  AlertCircle,
  X,
  Upload,
  Download,
  Eye,
  EyeOff,
} from "lucide-react";
import {
  getAdminMentors,
  createMentor,
  updateMentor,
  deleteMentor,
  seedDefaultMentors,
  resolveMediaUrl,
} from "../../lib/api";
import "./AdminMentors.css";

export const DEFAULT_MENTORS = [
  {
    name: "Deepak",
    role: "DIGITAL AFFILIATE MARKETING HEAD",
    image: "/images/Deepak-Sir.png",
    description:
      "Passionate about digital growth, branding, and helping businesses scale online.",
    videos: "50+",
    views: "5M+",
    order: 1,
  },
  {
    name: "Rahish Sangwan",
    role: "FOUNDER AND CEO",
    image: "/images/Rahish Sir.png",
    description:
      "Focused on speaking confidence, interviews, and practical communication.",
    videos: "100+",
    views: "10M+",
    order: 2,
  },
  {
    name: "Simran Narang",
    role: "SENIOR AI MENTOR",
    image: "/images/simran mam.jpeg",
    description:
      "Helping learners master modern technology, AI tools, and professional skills.",
    videos: "75+",
    views: "8M+",
    order: 3,
  },
];

export default function AdminMentors() {
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [importing, setImporting] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [description, setDescription] = useState("");
  const [videos, setVideos] = useState("50+");
  const [views, setViews] = useState("5M+");
  const [order, setOrder] = useState(0);
  const [image, setImage] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [status, setStatus] = useState({ type: "", message: "" });

  const loadMentors = async () => {
    setLoading(true);
    try {
      const list = await getAdminMentors();
      setMentors(list);
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Could not load mentors",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMentors();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setRole("");
    setDescription("");
    setVideos("50+");
    setViews("5M+");
    setOrder(0);
    setImage("");
    setImageFile(null);
    setPreviewUrl("");
    setIsActive(true);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleEdit = (mentor) => {
    setStatus({ type: "", message: "" });
    setEditingId(mentor._id);
    setName(mentor.name || "");
    setRole(mentor.role || "");
    setDescription(mentor.description || "");
    setVideos(mentor.videos || "0+");
    setViews(mentor.views || "0+");
    setOrder(mentor.order || 0);
    setImage(mentor.image || "");
    setImageFile(null);
    setPreviewUrl(mentor.image ? resolveMediaUrl(mentor.image) : "");
    setIsActive(mentor.isActive !== false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    if (!name.trim() || !role.trim()) {
      setStatus({
        type: "error",
        message: "Mentor name and role are required.",
      });
      return;
    }

    const formData = new FormData();
    formData.append("name", name.trim());
    formData.append("role", role.trim());
    formData.append("description", description.trim());
    formData.append("videos", videos.trim() || "0+");
    formData.append("views", views.trim() || "0+");
    formData.append("order", String(Number(order) || 0));
    formData.append("isActive", String(isActive));

    if (imageFile) {
      formData.append("imageFile", imageFile);
    } else {
      formData.append("image", image.trim());
    }

    setSaving(true);
    try {
      if (editingId) {
        const res = await updateMentor(editingId, formData);
        setMentors((prev) =>
          prev
            .map((m) => (m._id === editingId ? res.mentor : m))
            .sort((a, b) => (a.order || 0) - (b.order || 0))
        );
        setStatus({
          type: "success",
          message: res.message || "Mentor updated successfully!",
        });
      } else {
        const res = await createMentor(formData);
        setMentors((prev) =>
          [...prev, res.mentor].sort((a, b) => (a.order || 0) - (b.order || 0))
        );
        setStatus({
          type: "success",
          message: res.message || "Mentor added successfully!",
        });
      }
      resetForm();
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Could not save mentor",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleImportDefaults = async () => {
    setImporting(true);
    setStatus({ type: "", message: "" });
    try {
      const res = await seedDefaultMentors(DEFAULT_MENTORS);
      setMentors(res.mentors || []);
      setStatus({
        type: "success",
        message: res.message || "Default mentors imported!",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Failed to import default mentors",
      });
    } finally {
      setImporting(false);
    }
  };

  const handleToggleActive = async (mentor) => {
    setStatus({ type: "", message: "" });
    const formData = new FormData();
    formData.append("isActive", String(!(mentor.isActive !== false)));
    try {
      const res = await updateMentor(mentor._id, formData);
      setMentors((prev) =>
        prev.map((m) => (m._id === mentor._id ? res.mentor : m))
      );
      setStatus({
        type: "success",
        message: res.mentor.isActive
          ? `${res.mentor.name} is now visible on website.`
          : `${res.mentor.name} is hidden from website.`,
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Could not update status",
      });
    }
  };

  const handleDelete = async (mentor) => {
    if (!window.confirm(`Delete mentor "${mentor.name}"?`)) return;
    setStatus({ type: "", message: "" });
    try {
      await deleteMentor(mentor._id);
      setMentors((prev) => prev.filter((m) => m._id !== mentor._id));
      if (editingId === mentor._id) resetForm();
      setStatus({
        type: "success",
        message: "Mentor deleted successfully.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Could not delete mentor",
      });
    }
  };

  return (
    <div className="admin-mentors-page">
      <div className="admin-mentors-header">
        <div>
          <span className="admin-mentors-kicker">
            <GraduationCap size={14} />
            EXPERT MENTORS CAROUSEL
          </span>
          <h1>Mentors Management</h1>
          <p>
            Add, edit, upload photos, or delete mentors shown in the Home page
            and Mentors page carousel.
          </p>
        </div>

        {mentors.length === 0 && !loading && (
          <button
            type="button"
            className="admin-mentors-import-btn"
            onClick={handleImportDefaults}
            disabled={importing}
          >
            <Download size={16} />
            {importing ? "Importing..." : "Import Default Mentors"}
          </button>
        )}
      </div>

      {status.message && (
        <div className={`admin-mentors-alert ${status.type}`}>
          {status.type === "success" ? (
            <CheckCircle2 size={17} />
          ) : (
            <AlertCircle size={17} />
          )}
          <span>{status.message}</span>
        </div>
      )}

      <form className="admin-mentors-form" onSubmit={handleSubmit}>
        <div className="admin-mentors-form-head">
          <h2>{editingId ? "Edit Mentor" : "Add New Mentor"}</h2>
          {editingId && (
            <button
              type="button"
              className="admin-mentors-cancel"
              onClick={resetForm}
            >
              <X size={15} />
              Cancel Edit
            </button>
          )}
        </div>

        <div className="admin-mentors-grid">
          <label className="admin-mentors-field">
            <span>Mentor Name *</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rahish Sangwan"
              required
            />
          </label>

          <label className="admin-mentors-field">
            <span>Role / Designation *</span>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g. SENIOR AI MENTOR"
              required
            />
          </label>

          <label className="admin-mentors-field">
            <span>Videos Count</span>
            <input
              type="text"
              value={videos}
              onChange={(e) => setVideos(e.target.value)}
              placeholder="e.g. 50+"
            />
          </label>

          <label className="admin-mentors-field">
            <span>Views Count</span>
            <input
              type="text"
              value={views}
              onChange={(e) => setViews(e.target.value)}
              placeholder="e.g. 5M+"
            />
          </label>

          <label className="admin-mentors-field">
            <span>Display Order</span>
            <input
              type="number"
              value={order}
              onChange={(e) => setOrder(e.target.value)}
              placeholder="0"
            />
          </label>

          <label className="admin-mentors-field">
            <span>Image URL (optional if uploading file)</span>
            <input
              type="text"
              value={image}
              onChange={(e) => {
                setImage(e.target.value);
                if (!imageFile) {
                  setPreviewUrl(resolveMediaUrl(e.target.value));
                }
              }}
              placeholder="/images/Deepak-Sir.png or https://..."
            />
          </label>
        </div>

        <label className="admin-mentors-field">
          <span>Mentor Bio / Description</span>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Write a short bio about the mentor..."
          />
        </label>

        <div className="admin-mentors-upload-row">
          <label className="admin-mentors-upload-btn">
            <Upload size={16} />
            <span>{imageFile ? imageFile.name : "Upload Mentor Photo"}</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              hidden
            />
          </label>

          {previewUrl && (
            <div className="admin-mentors-preview">
              <img src={previewUrl} alt="Mentor preview" />
            </div>
          )}
        </div>

        <div className="admin-mentors-form-footer">
          <label className="admin-mentors-active-toggle">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
            />
            <span>Active (Show on Website)</span>
          </label>

          <button
            type="submit"
            className="admin-mentors-submit"
            disabled={saving}
          >
            <Plus size={16} />
            {saving
              ? "Saving..."
              : editingId
              ? "Update Mentor"
              : "Add Mentor"}
          </button>
        </div>
      </form>

      <div className="admin-mentors-list-wrap">
        <h2>All Mentors ({mentors.length})</h2>

        {loading ? (
          <p className="admin-mentors-empty">Loading mentors...</p>
        ) : mentors.length === 0 ? (
          <p className="admin-mentors-empty">
            No mentors in database yet. Add a mentor above or click &quot;Import
            Default Mentors&quot;.
          </p>
        ) : (
          <div className="admin-mentors-list">
            {mentors.map((mentor) => (
              <div key={mentor._id} className="admin-mentors-card">
                <div className="admin-mentors-card-left">
                  <div className="admin-mentors-thumb">
                    {mentor.image ? (
                      <img
                        src={resolveMediaUrl(mentor.image)}
                        alt={mentor.name}
                      />
                    ) : (
                      <span>{(mentor.name || "M").charAt(0)}</span>
                    )}
                  </div>
                  <div className="admin-mentors-info">
                    <div className="admin-mentors-name-row">
                      <strong>{mentor.name}</strong>
                      <span className="admin-mentors-role-pill">
                        {mentor.role}
                      </span>
                      <span
                        className={`admin-mentors-status ${
                          mentor.isActive !== false ? "active" : "hidden"
                        }`}
                      >
                        {mentor.isActive !== false ? "Active" : "Hidden"}
                      </span>
                    </div>
                    {mentor.description && (
                      <p className="admin-mentors-desc">{mentor.description}</p>
                    )}
                    <div className="admin-mentors-stats">
                      <span>Videos: {mentor.videos || "0+"}</span>
                      <span>Views: {mentor.views || "0+"}</span>
                      <span>Order: {mentor.order || 0}</span>
                    </div>
                  </div>
                </div>

                <div className="admin-mentors-actions">
                  <button
                    type="button"
                    className="admin-mentors-btn"
                    onClick={() => handleEdit(mentor)}
                  >
                    <Pencil size={14} />
                    Edit
                  </button>
                  <button
                    type="button"
                    className="admin-mentors-btn"
                    onClick={() => handleToggleActive(mentor)}
                  >
                    {mentor.isActive !== false ? (
                      <EyeOff size={14} />
                    ) : (
                      <Eye size={14} />
                    )}
                    {mentor.isActive !== false ? "Hide" : "Show"}
                  </button>
                  <button
                    type="button"
                    className="admin-mentors-btn danger"
                    onClick={() => handleDelete(mentor)}
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

