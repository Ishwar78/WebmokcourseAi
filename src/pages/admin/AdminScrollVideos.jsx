import { useEffect, useRef, useState } from "react";
import {
  Film,
  Upload,
  Pencil,
  Trash2,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";
import {
  getAdminScrollVideos,
  createScrollVideo,
  updateScrollVideo,
  deleteScrollVideo,
  resolveMediaUrl,
} from "../../lib/api";
import "./AdminScrollVideos.css";

const formatBytes = (bytes) => {
  if (!bytes) return "";
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

export default function AdminScrollVideos() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [title, setTitle] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [status, setStatus] = useState({ type: "", message: "" });
  const fileInputRef = useRef(null);

  const loadVideos = async () => {
    setLoading(true);
    try {
      const list = await getAdminScrollVideos();
      setVideos(list);
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Could not load scroll videos",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVideos();
  }, []);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const resetForm = () => {
    setTitle("");
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(null);
    setPreviewUrl("");
    setEditingId(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleFileChange = (e) => {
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
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setStatus({ type: "", message: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    if (!editingId && !selectedFile) {
      setStatus({
        type: "error",
        message: "Please select a video file to upload.",
      });
      return;
    }

    const formData = new FormData();
    formData.append("title", title.trim() || "Scroll Video");
    if (selectedFile) {
      formData.append("video", selectedFile);
    }

    setSaving(true);
    try {
      if (editingId) {
        const res = await updateScrollVideo(editingId, formData);
        setVideos((prev) =>
          prev.map((item) => (item._id === editingId ? res.video : item))
        );
        setStatus({
          type: "success",
          message: res.message || "Scroll video updated successfully!",
        });
      } else {
        const res = await createScrollVideo(formData);
        setVideos((prev) => [res.video, ...prev]);
        setStatus({
          type: "success",
          message: res.message || "Scroll video uploaded successfully!",
        });
      }
      resetForm();
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Failed to save scroll video",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item._id);
    setTitle(item.title || "");
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(null);
    setPreviewUrl("");
    if (fileInputRef.current) fileInputRef.current.value = "";
    setStatus({ type: "", message: "" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this video from the Home scroll gallery?")) {
      return;
    }

    setStatus({ type: "", message: "" });
    try {
      const res = await deleteScrollVideo(id);
      setVideos((prev) => prev.filter((item) => item._id !== id));
      if (editingId === id) resetForm();
      setStatus({
        type: "success",
        message: res.message || "Scroll video deleted successfully",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Failed to delete scroll video",
      });
    }
  };

  return (
    <section className="admin-scroll-videos-page">
      <div className="admin-sv-header">
        <div>
          <span className="admin-sv-kicker">
            <Film size={14} /> SCROLL GALLERY VIDEOS
          </span>
          <h1>Home Page Scroll Videos</h1>
          <p>
            Upload, edit, replace, or delete the scrolling marquee videos shown
            on the Home page.
          </p>
        </div>
      </div>

      {status.message && (
        <div className={`admin-sv-alert ${status.type}`}>
          {status.type === "success" ? (
            <CheckCircle2 size={16} />
          ) : (
            <AlertCircle size={16} />
          )}
          <span>{status.message}</span>
        </div>
      )}

      <form className="admin-sv-form" onSubmit={handleSubmit}>
        <div className="admin-sv-form-head">
          <h2>
            {editingId ? "Edit / Replace Scroll Video" : "Upload Scroll Video"}
          </h2>
          {editingId && (
            <button
              type="button"
              className="admin-sv-cancel-btn"
              onClick={resetForm}
            >
              <X size={14} /> Cancel Edit
            </button>
          )}
        </div>

        <label className="admin-sv-field">
          <span>Video Title (Optional)</span>
          <input
            type="text"
            placeholder="e.g. AI Video Showcase Clip 1"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>

        <label className="admin-sv-upload-box">
          <input
            ref={fileInputRef}
            type="file"
            accept="video/*"
            onChange={handleFileChange}
          />
          <div className="admin-sv-upload-icon">
            <Upload size={22} />
          </div>
          <strong>
            {selectedFile
              ? selectedFile.name
              : editingId
                ? "Optional: Click to upload replacement video"
                : "Click to choose a video file (MP4, WebM, MOV)"}
          </strong>
          <span>Up to 150 MB</span>
        </label>

        {previewUrl && (
          <div className="admin-sv-preview">
            <video src={previewUrl} controls muted loop playsInline />
          </div>
        )}

        <button type="submit" className="admin-sv-submit" disabled={saving}>
          <Upload size={16} />
          {saving
            ? "Saving..."
            : editingId
              ? "Update Scroll Video"
              : "Upload Scroll Video"}
        </button>
      </form>

      <div className="admin-sv-list-wrap">
        <div className="admin-sv-list-head">
          <h2>Uploaded Scroll Videos ({videos.length})</h2>
        </div>

        {loading ? (
          <div className="admin-sv-empty">Loading scroll videos...</div>
        ) : videos.length === 0 ? (
          <div className="admin-sv-empty">
            No custom scroll videos uploaded yet. Home page is showing default
            videos until you upload above.
          </div>
        ) : (
          <div className="admin-sv-grid">
            {videos.map((item) => (
              <article key={item._id} className="admin-sv-card">
                <div className="admin-sv-player">
                  <video
                    src={resolveMediaUrl(item.videoUrl)}
                    controls
                    muted
                    loop
                    playsInline
                  />
                </div>
                <div className="admin-sv-card-body">
                  <h3>{item.title || "Scroll Video"}</h3>
                  <div className="admin-sv-meta">
                    <span>{item.originalName || item.fileName}</span>
                    {item.size > 0 && <span>{formatBytes(item.size)}</span>}
                  </div>
                  <div className="admin-sv-card-actions">
                    <button
                      type="button"
                      className="admin-sv-edit-btn"
                      onClick={() => handleEdit(item)}
                    >
                      <Pencil size={13} /> Edit / Replace
                    </button>
                    <button
                      type="button"
                      className="admin-sv-delete-btn"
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

