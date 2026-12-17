import { useEffect, useRef, useState } from "react";
import {
  Star,
  Video,
  MessageSquareQuote,
  Upload,
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";
import {
  getAdminTestimonials,
  createVideoTestimonial,
  updateVideoTestimonial,
  createWrittenTestimonial,
  updateWrittenTestimonial,
  deleteTestimonial,
  resolveMediaUrl,
} from "../../lib/api";
import "./AdminTestimonials.css";

export default function AdminTestimonials() {
  const [videoList, setVideoList] = useState([]);
  const [writtenList, setWrittenList] = useState([]);
  const [loading, setLoading] = useState(true);

  const [videoForm, setVideoForm] = useState({ title: "", description: "" });
  const [videoFile, setVideoFile] = useState(null);
  const [videoPreview, setVideoPreview] = useState("");
  const [editingVideoId, setEditingVideoId] = useState(null);
  const [savingVideo, setSavingVideo] = useState(false);

  const [writtenForm, setWrittenForm] = useState({
    name: "",
    title: "",
    description: "",
  });
  const [editingWrittenId, setEditingWrittenId] = useState(null);
  const [savingWritten, setSavingWritten] = useState(false);

  const [status, setStatus] = useState({ type: "", message: "" });
  const fileInputRef = useRef(null);

  const loadTestimonials = async () => {
    setLoading(true);
    try {
      const data = await getAdminTestimonials();
      setVideoList(data.videoTestimonials);
      setWrittenList(data.writtenTestimonials);
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Could not load testimonials",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTestimonials();
  }, []);

  useEffect(() => {
    return () => {
      if (videoPreview) {
        URL.revokeObjectURL(videoPreview);
      }
    };
  }, [videoPreview]);

  const resetVideoForm = () => {
    setVideoForm({ title: "", description: "" });
    if (videoPreview) URL.revokeObjectURL(videoPreview);
    setVideoFile(null);
    setVideoPreview("");
    setEditingVideoId(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleVideoFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("video/")) {
      setStatus({
        type: "error",
        message: "Please select a valid video file (MP4, WebM, MOV, OGG).",
      });
      return;
    }

    if (videoPreview) URL.revokeObjectURL(videoPreview);
    setVideoFile(file);
    setVideoPreview(URL.createObjectURL(file));
    setStatus({ type: "", message: "" });
  };

  const handleVideoSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    if (!videoForm.title.trim() || !videoForm.description.trim()) {
      setStatus({
        type: "error",
        message: "Please enter title and description for the video testimonial.",
      });
      return;
    }

    if (!editingVideoId && !videoFile) {
      setStatus({
        type: "error",
        message: "Please choose a video file to upload.",
      });
      return;
    }

    const formData = new FormData();
    formData.append("title", videoForm.title.trim());
    formData.append("description", videoForm.description.trim());
    if (videoFile) {
      formData.append("video", videoFile);
    }

    setSavingVideo(true);
    try {
      if (editingVideoId) {
        const res = await updateVideoTestimonial(editingVideoId, formData);
        setVideoList((prev) =>
          prev.map((item) =>
            item._id === editingVideoId ? res.testimonial : item
          )
        );
        setStatus({
          type: "success",
          message: res.message || "Video testimonial updated successfully!",
        });
      } else {
        const res = await createVideoTestimonial(formData);
        setVideoList((prev) => [res.testimonial, ...prev]);
        setStatus({
          type: "success",
          message: res.message || "Video testimonial added successfully!",
        });
      }
      resetVideoForm();
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Failed to save video testimonial",
      });
    } finally {
      setSavingVideo(false);
    }
  };

  const handleEditVideo = (item) => {
    setEditingVideoId(item._id);
    setVideoForm({ title: item.title, description: item.description });
    if (videoPreview) URL.revokeObjectURL(videoPreview);
    setVideoFile(null);
    setVideoPreview("");
    if (fileInputRef.current) fileInputRef.current.value = "";
    setStatus({ type: "", message: "" });
  };

  const resetWrittenForm = () => {
    setWrittenForm({ name: "", title: "", description: "" });
    setEditingWrittenId(null);
  };

  const handleWrittenSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    const payload = {
      name: writtenForm.name.trim(),
      title: writtenForm.title.trim(),
      description: writtenForm.description.trim(),
    };

    if (!payload.name || !payload.title || !payload.description) {
      setStatus({
        type: "error",
        message: "Please enter reviewer name, title, and review text.",
      });
      return;
    }

    setSavingWritten(true);
    try {
      if (editingWrittenId) {
        const res = await updateWrittenTestimonial(editingWrittenId, payload);
        setWrittenList((prev) =>
          prev.map((item) =>
            item._id === editingWrittenId ? res.testimonial : item
          )
        );
        setStatus({
          type: "success",
          message: res.message || "Written review updated successfully!",
        });
      } else {
        const res = await createWrittenTestimonial(payload);
        setWrittenList((prev) => [res.testimonial, ...prev]);
        setStatus({
          type: "success",
          message: res.message || "Written review added successfully!",
        });
      }
      resetWrittenForm();
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Failed to save written review",
      });
    } finally {
      setSavingWritten(false);
    }
  };

  const handleEditWritten = (item) => {
    setEditingWrittenId(item._id);
    setWrittenForm({
      name: item.name || "",
      title: item.title || "",
      description: item.description || "",
    });
    setStatus({ type: "", message: "" });
  };

  const handleDelete = async (id, type) => {
    if (!window.confirm("Delete this testimonial from the Home page?")) return;
    setStatus({ type: "", message: "" });

    try {
      const res = await deleteTestimonial(id);
      if (type === "video") {
        setVideoList((prev) => prev.filter((item) => item._id !== id));
        if (editingVideoId === id) resetVideoForm();
      } else {
        setWrittenList((prev) => prev.filter((item) => item._id !== id));
        if (editingWrittenId === id) resetWrittenForm();
      }
      setStatus({
        type: "success",
        message: res.message || "Testimonial deleted successfully",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Failed to delete testimonial",
      });
    }
  };

  return (
    <section className="admin-testimonials-page">
      <div className="admin-testimonials-header">
        <div>
          <span className="admin-testimonials-kicker">
            <Star size={14} /> TESTIMONIALS MANAGEMENT
          </span>
          <h1>Video & Written Testimonials</h1>
          <p>
            Add, edit, or delete Video Testimonials and Written Reviews shown on
            the Home page.
          </p>
        </div>
      </div>

      {status.message && (
        <div className={`admin-testimonials-alert ${status.type}`}>
          {status.type === "success" ? (
            <CheckCircle2 size={16} />
          ) : (
            <AlertCircle size={16} />
          )}
          <span>{status.message}</span>
        </div>
      )}

      {/* VIDEO TESTIMONIALS SECTION */}
      <div className="admin-testimonial-section-block">
        <div className="admin-testimonial-block-head">
          <span className="admin-testimonial-badge video">
            <Video size={14} /> VIDEO TESTIMONIALS
          </span>
          <h2>Add / Manage Video Testimonials</h2>
        </div>

        <form className="admin-testimonial-form" onSubmit={handleVideoSubmit}>
          <div className="admin-testimonial-form-head">
            <h3>
              {editingVideoId
                ? "Edit Video Testimonial"
                : "Upload New Video Testimonial"}
            </h3>
            {editingVideoId && (
              <button
                type="button"
                className="admin-testimonial-cancel"
                onClick={resetVideoForm}
              >
                <X size={14} /> Cancel Edit
              </button>
            )}
          </div>

          <label className="admin-testimonial-field">
            <span>Title</span>
            <input
              required
              type="text"
              placeholder="e.g. Longer Text-to-Video Generation"
              value={videoForm.title}
              onChange={(e) =>
                setVideoForm({ ...videoForm, title: e.target.value })
              }
            />
          </label>

          <label className="admin-testimonial-field">
            <span>Description</span>
            <textarea
              required
              rows={3}
              placeholder="Describe the creator story or testimonial..."
              value={videoForm.description}
              onChange={(e) =>
                setVideoForm({ ...videoForm, description: e.target.value })
              }
            />
          </label>

          <label className="admin-testimonial-upload">
            <input
              ref={fileInputRef}
              type="file"
              accept="video/*"
              onChange={handleVideoFileChange}
            />
            <Upload size={20} />
            <strong>
              {videoFile
                ? videoFile.name
                : editingVideoId
                  ? "Optional: Upload a new video to replace current"
                  : "Click to upload testimonial video (MP4, WebM, MOV)"}
            </strong>
          </label>

          {videoPreview && (
            <div className="admin-testimonial-preview">
              <video src={videoPreview} controls muted playsInline />
            </div>
          )}

          <button
            type="submit"
            className="admin-testimonial-submit"
            disabled={savingVideo}
          >
            <Upload size={16} />
            {savingVideo
              ? "Saving..."
              : editingVideoId
                ? "Update Video Testimonial"
                : "Add Video Testimonial"}
          </button>
        </form>

        {loading ? (
          <div className="admin-testimonial-empty">
            Loading video testimonials...
          </div>
        ) : videoList.length === 0 ? (
          <div className="admin-testimonial-empty">
            No custom video testimonials added yet. Upload your first one above!
          </div>
        ) : (
          <div className="admin-video-testimonial-grid">
            {videoList.map((item) => (
              <article key={item._id} className="admin-video-testimonial-card">
                <div className="admin-video-thumb">
                  <video
                    src={resolveMediaUrl(item.videoUrl)}
                    controls
                    muted
                    playsInline
                  />
                </div>
                <div className="admin-video-card-body">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="admin-testimonial-card-actions">
                    <button
                      type="button"
                      className="admin-testimonial-edit-btn"
                      onClick={() => handleEditVideo(item)}
                    >
                      <Pencil size={13} /> Edit
                    </button>
                    <button
                      type="button"
                      className="admin-testimonial-delete-btn"
                      onClick={() => handleDelete(item._id, "video")}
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

      {/* WRITTEN REVIEWS SECTION */}
      <div className="admin-testimonial-section-block">
        <div className="admin-testimonial-block-head">
          <span className="admin-testimonial-badge written">
            <MessageSquareQuote size={14} /> WRITTEN REVIEWS
          </span>
          <h2>Add / Manage Written Reviews</h2>
        </div>

        <form className="admin-testimonial-form" onSubmit={handleWrittenSubmit}>
          <div className="admin-testimonial-form-head">
            <h3>
              {editingWrittenId
                ? "Edit Written Review"
                : "Add New Written Review"}
            </h3>
            {editingWrittenId && (
              <button
                type="button"
                className="admin-testimonial-cancel"
                onClick={resetWrittenForm}
              >
                <X size={14} /> Cancel Edit
              </button>
            )}
          </div>

          <div className="admin-testimonial-row">
            <label className="admin-testimonial-field">
              <span>Reviewer Name</span>
              <input
                required
                type="text"
                placeholder="e.g. Aarav S."
                value={writtenForm.name}
                onChange={(e) =>
                  setWrittenForm({ ...writtenForm, name: e.target.value })
                }
              />
            </label>

            <label className="admin-testimonial-field">
              <span>Review Title</span>
              <input
                required
                type="text"
                placeholder="e.g. Best AI Video Course"
                value={writtenForm.title}
                onChange={(e) =>
                  setWrittenForm({ ...writtenForm, title: e.target.value })
                }
              />
            </label>
          </div>

          <label className="admin-testimonial-field">
            <span>Review Description</span>
            <textarea
              required
              rows={3}
              placeholder="Write the student or customer review..."
              value={writtenForm.description}
              onChange={(e) =>
                setWrittenForm({ ...writtenForm, description: e.target.value })
              }
            />
          </label>

          <button
            type="submit"
            className="admin-testimonial-submit"
            disabled={savingWritten}
          >
            <Plus size={16} />
            {savingWritten
              ? "Saving..."
              : editingWrittenId
                ? "Update Written Review"
                : "Add Written Review"}
          </button>
        </form>

        {loading ? (
          <div className="admin-testimonial-empty">
            Loading written reviews...
          </div>
        ) : writtenList.length === 0 ? (
          <div className="admin-testimonial-empty">
            No custom written reviews added yet. Add your first review above!
          </div>
        ) : (
          <div className="admin-written-review-grid">
            {writtenList.map((item) => (
              <article key={item._id} className="admin-written-review-card">
                <div className="admin-written-card-top">
                  <span className="admin-written-name">{item.name}</span>
                  <div className="admin-testimonial-card-actions">
                    <button
                      type="button"
                      className="admin-testimonial-edit-btn"
                      onClick={() => handleEditWritten(item)}
                    >
                      <Pencil size={13} /> Edit
                    </button>
                    <button
                      type="button"
                      className="admin-testimonial-delete-btn"
                      onClick={() => handleDelete(item._id, "written")}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

