import { useEffect, useState } from "react";
import {
  Megaphone,
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
  AlertCircle,
  X,
  Eye,
  EyeOff,
} from "lucide-react";
import {
  getAdminAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
} from "../../lib/api";
import "./AdminAnnouncements.css";

export default function AdminAnnouncements() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState({ type: "", message: "" });

  const loadAnnouncements = async () => {
    setLoading(true);
    try {
      const list = await getAdminAnnouncements();
      setItems(list);
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Could not load announcements",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnnouncements();
  }, []);

  const resetForm = () => {
    setText("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    const trimmed = text.trim();
    if (!trimmed) {
      setStatus({
        type: "error",
        message: "Please enter announcement text.",
      });
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        const res = await updateAnnouncement(editingId, { text: trimmed });
        setItems((prev) =>
          prev.map((item) => (item._id === editingId ? res.announcement : item))
        );
        setStatus({
          type: "success",
          message: res.message || "Notice updated successfully!",
        });
      } else {
        const res = await createAnnouncement({ text: trimmed, isActive: true });
        setItems((prev) => [res.announcement, ...prev]);
        setStatus({
          type: "success",
          message: res.message || "Notice added successfully!",
        });
      }
      resetForm();
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Failed to save notice",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (item) => {
    try {
      const res = await updateAnnouncement(item._id, {
        isActive: !item.isActive,
      });
      setItems((prev) =>
        prev.map((row) => (row._id === item._id ? res.announcement : row))
      );
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Failed to toggle visibility",
      });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this top bar notice?")) return;
    setStatus({ type: "", message: "" });
    try {
      const res = await deleteAnnouncement(id);
      setItems((prev) => prev.filter((item) => item._id !== id));
      if (editingId === id) resetForm();
      setStatus({
        type: "success",
        message: res.message || "Notice deleted successfully",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Failed to delete notice",
      });
    }
  };

  return (
    <section className="admin-announcements-page">
      <div className="admin-ann-header">
        <div>
          <span className="admin-ann-kicker">
            <Megaphone size={14} /> TOP NOTICE BAR
          </span>
          <h1>Scrolling Top Marquee Bar</h1>
          <p>
            Add or edit the scrolling announcement lines displayed at the very
            top of the website.
          </p>
        </div>
      </div>

      {status.message && (
        <div className={`admin-ann-alert ${status.type}`}>
          {status.type === "success" ? (
            <CheckCircle2 size={16} />
          ) : (
            <AlertCircle size={16} />
          )}
          <span>{status.message}</span>
        </div>
      )}

      <form className="admin-ann-form" onSubmit={handleSubmit}>
        <div className="admin-ann-form-head">
          <h2>{editingId ? "Edit Notice Line" : "Add New Notice Line"}</h2>
          {editingId && (
            <button
              type="button"
              className="admin-ann-cancel"
              onClick={resetForm}
            >
              <X size={14} /> Cancel Edit
            </button>
          )}
        </div>

        <label className="admin-ann-field">
          <span>Notice Text *</span>
          <input
            required
            type="text"
            placeholder="e.g. New Batch Starting Soon — Enroll in AI, Digital Marketing & Web Development!"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </label>

        <button type="submit" className="admin-ann-submit" disabled={saving}>
          <Plus size={16} />
          {saving
            ? "Saving..."
            : editingId
              ? "Save Changes"
              : "Add Notice Line"}
        </button>
      </form>

      <div className="admin-ann-list-wrap">
        <h2>Notice Lines ({items.length})</h2>

        {loading ? (
          <div className="admin-ann-empty">Loading notices...</div>
        ) : items.length === 0 ? (
          <div className="admin-ann-empty">
            No custom notices added yet. Add your first notice line above!
          </div>
        ) : (
          <div className="admin-ann-list">
            {items.map((item) => (
              <article key={item._id} className="admin-ann-card">
                <div className="admin-ann-card-text">
                  <span
                    className={`admin-ann-badge ${
                      item.isActive ? "active" : "inactive"
                    }`}
                  >
                    {item.isActive ? "ACTIVE" : "HIDDEN"}
                  </span>
                  <p>{item.text}</p>
                </div>

                <div className="admin-ann-actions">
                  <button
                    type="button"
                    className="admin-ann-toggle-btn"
                    onClick={() => handleToggleActive(item)}
                    title={item.isActive ? "Hide" : "Show"}
                  >
                    {item.isActive ? <EyeOff size={14} /> : <Eye size={14} />}
                    {item.isActive ? "Hide" : "Show"}
                  </button>
                  <button
                    type="button"
                    className="admin-ann-edit-btn"
                    onClick={() => {
                      setEditingId(item._id);
                      setText(item.text);
                      setStatus({ type: "", message: "" });
                    }}
                  >
                    <Pencil size={14} /> Edit
                  </button>
                  <button
                    type="button"
                    className="admin-ann-delete-btn"
                    onClick={() => handleDelete(item._id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

