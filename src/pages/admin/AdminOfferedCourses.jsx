import { useEffect, useRef, useState } from "react";
import {
  GraduationCap,
  Upload,
  Pencil,
  Trash2,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";
import {
  getAdminOfferedCourses,
  createOfferedCourse,
  updateOfferedCourse,
  deleteOfferedCourse,
  resolveMediaUrl,
} from "../../lib/api";
import "./AdminOfferedCourses.css";

const formatBytes = (bytes) => {
  if (!bytes) return "";
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

export default function AdminOfferedCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({ title: "", description: "" });
  const [videoFile, setVideoFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [status, setStatus] = useState({ type: "", message: "" });
  const fileInputRef = useRef(null);

  const loadCourses = async () => {
    setLoading(true);
    try {
      const list = await getAdminOfferedCourses();
      setCourses(list);
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Could not load offered courses",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const resetForm = () => {
    setForm({ title: "", description: "" });
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setVideoFile(null);
    setPreviewUrl("");
    setEditingId(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleVideoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("video/")) {
      setStatus({
        type: "error",
        message: "Please select a valid video file (MP4, WebM, MOV, OGG).",
      });
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setVideoFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setStatus({ type: "", message: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    if (!form.title.trim() || !form.description.trim()) {
      setStatus({
        type: "error",
        message: "Course title and description are required.",
      });
      return;
    }

    if (!editingId && !videoFile) {
      setStatus({
        type: "error",
        message: "Please select a course video file to upload.",
      });
      return;
    }

    const formData = new FormData();
    formData.append("title", form.title.trim());
    formData.append("description", form.description.trim());
    if (videoFile) {
      formData.append("video", videoFile);
    }

    setSaving(true);
    try {
      if (editingId) {
        const res = await updateOfferedCourse(editingId, formData);
        setCourses((prev) =>
          prev.map((item) => (item._id === editingId ? res.course : item))
        );
        setStatus({
          type: "success",
          message: res.message || "Offered course updated successfully!",
        });
      } else {
        const res = await createOfferedCourse(formData);
        setCourses((prev) => [res.course, ...prev]);
        setStatus({
          type: "success",
          message: res.message || "Offered course added successfully!",
        });
      }
      resetForm();
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Failed to save offered course",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item._id);
    setForm({
      title: item.title || "",
      description: item.description || "",
    });
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setVideoFile(null);
    setPreviewUrl("");
    if (fileInputRef.current) fileInputRef.current.value = "";
    setStatus({ type: "", message: "" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this offered course from the Home page?")) {
      return;
    }

    setStatus({ type: "", message: "" });
    try {
      const res = await deleteOfferedCourse(id);
      setCourses((prev) => prev.filter((item) => item._id !== id));
      if (editingId === id) resetForm();
      setStatus({
        type: "success",
        message: res.message || "Offered course deleted successfully",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Failed to delete offered course",
      });
    }
  };

  return (
    <section className="admin-offered-courses-page">
      <div className="admin-oc-header">
        <div>
          <span className="admin-oc-kicker">
            <GraduationCap size={14} /> HOME OFFERED COURSES
          </span>
          <h1>Manage Offered Courses</h1>
          <p>
            Upload course videos and content shown in the Offered Courses
            section on the Home page.
          </p>
        </div>
      </div>

      {status.message && (
        <div className={`admin-oc-alert ${status.type}`}>
          {status.type === "success" ? (
            <CheckCircle2 size={16} />
          ) : (
            <AlertCircle size={16} />
          )}
          <span>{status.message}</span>
        </div>
      )}

      <form className="admin-oc-form" onSubmit={handleSubmit}>
        <div className="admin-oc-form-head">
          <h2>
            {editingId ? "Edit Offered Course" : "Add New Offered Course"}
          </h2>
          {editingId && (
            <button
              type="button"
              className="admin-oc-cancel-btn"
              onClick={resetForm}
            >
              <X size={14} /> Cancel Edit
            </button>
          )}
        </div>

        <label className="admin-oc-field">
          <span>Course Title *</span>
          <input
            required
            type="text"
            placeholder="e.g. Digital Marketing"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </label>

        <label className="admin-oc-field">
          <span>Course Description *</span>
          <textarea
            required
            rows={3}
            placeholder="Describe what students will learn in this course..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </label>

        <label className="admin-oc-upload-box">
          <input
            ref={fileInputRef}
            type="file"
            accept="video/*"
            onChange={handleVideoChange}
          />
          <div className="admin-oc-upload-icon">
            <Upload size={22} />
          </div>
          <strong>
            {videoFile
              ? videoFile.name
              : editingId
                ? "Optional: Upload a new video to replace current"
                : "Click to upload course video (MP4, WebM, MOV)"}
          </strong>
          <span>Up to 150 MB</span>
        </label>

        {previewUrl && (
          <div className="admin-oc-preview">
            <video src={previewUrl} controls muted loop playsInline />
          </div>
        )}

        <button type="submit" className="admin-oc-submit" disabled={saving}>
          <Upload size={16} />
          {saving
            ? "Saving..."
            : editingId
              ? "Update Offered Course"
              : "Add Offered Course"}
        </button>
      </form>

      <div className="admin-oc-list-wrap">
        <div className="admin-oc-list-head">
          <h2>Uploaded Offered Courses ({courses.length})</h2>
        </div>

        {loading ? (
          <div className="admin-oc-empty">Loading offered courses...</div>
        ) : courses.length === 0 ? (
          <div className="admin-oc-empty">
            No custom offered courses uploaded yet. Home page is showing default
            courses until you add above.
          </div>
        ) : (
          <div className="admin-oc-grid">
            {courses.map((item) => (
              <article key={item._id} className="admin-oc-card">
                <div className="admin-oc-player">
                  <video
                    src={resolveMediaUrl(item.videoUrl)}
                    controls
                    muted
                    loop
                    playsInline
                  />
                </div>

                <div className="admin-oc-card-body">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="admin-oc-meta">
                    <span>{item.originalName || item.fileName}</span>
                    {item.size > 0 && <span>{formatBytes(item.size)}</span>}
                  </div>
                  <div className="admin-oc-card-actions">
                    <button
                      type="button"
                      className="admin-oc-edit-btn"
                      onClick={() => handleEdit(item)}
                    >
                      <Pencil size={13} /> Edit
                    </button>
                    <button
                      type="button"
                      className="admin-oc-delete-btn"
                      onClick={() => handleDelete(item._id)}
                    >
                      <Trash2 size={13} /> Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

