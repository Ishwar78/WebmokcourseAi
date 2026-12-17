import { useEffect, useState } from "react";
import {
  HelpCircle,
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";
import {
  getAdminFaqs,
  createFaq,
  updateFaq,
  deleteFaq,
} from "../../lib/api";
import "./AdminFaqs.css";

export default function AdminFaqs() {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [status, setStatus] = useState({ type: "", message: "" });

  const loadFaqs = async () => {
    setLoading(true);
    try {
      const list = await getAdminFaqs();
      setFaqs(list);
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Could not load FAQs",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFaqs();
  }, []);

  const resetForm = () => {
    setQuestion("");
    setAnswer("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    const trimmedQ = question.trim();
    const trimmedA = answer.trim();
    if (!trimmedQ || !trimmedA) {
      setStatus({
        type: "error",
        message: "Please enter both a question and an answer.",
      });
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        const res = await updateFaq(editingId, {
          question: trimmedQ,
          answer: trimmedA,
        });
        setFaqs((prev) =>
          prev.map((item) => (item._id === editingId ? res.faq : item))
        );
        setStatus({
          type: "success",
          message: res.message || "FAQ updated successfully!",
        });
      } else {
        const res = await createFaq({
          question: trimmedQ,
          answer: trimmedA,
        });
        setFaqs((prev) => [...prev, res.faq]);
        setStatus({
          type: "success",
          message: res.message || "FAQ added successfully!",
        });
      }
      resetForm();
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Failed to save FAQ",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item._id);
    setQuestion(item.question);
    setAnswer(item.answer);
    setStatus({ type: "", message: "" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this FAQ from the Home page?")) return;
    setStatus({ type: "", message: "" });

    try {
      const res = await deleteFaq(id);
      setFaqs((prev) => prev.filter((item) => item._id !== id));
      if (editingId === id) {
        resetForm();
      }
      setStatus({
        type: "success",
        message: res.message || "FAQ deleted successfully",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Failed to delete FAQ",
      });
    }
  };

  return (
    <section className="admin-faqs-page">
      <div className="admin-faqs-header">
        <div>
          <span className="admin-faqs-kicker">
            <HelpCircle size={14} /> FAQ MANAGEMENT
          </span>
          <h1>Home Page FAQs</h1>
          <p>
            Add, edit, or delete Frequently Asked Questions shown on the Home
            page.
          </p>
        </div>
      </div>

      {status.message && (
        <div className={`admin-faqs-alert ${status.type}`}>
          {status.type === "success" ? (
            <CheckCircle2 size={16} />
          ) : (
            <AlertCircle size={16} />
          )}
          <span>{status.message}</span>
        </div>
      )}

      <form className="admin-faq-composer" onSubmit={handleSubmit}>
        <div className="admin-faq-composer-head">
          <h2>{editingId ? "Edit FAQ" : "Add New FAQ"}</h2>
          {editingId && (
            <button
              type="button"
              className="admin-faq-cancel-btn"
              onClick={resetForm}
            >
              <X size={14} /> Cancel Edit
            </button>
          )}
        </div>

        <label className="admin-faq-field">
          <span>Question</span>
          <input
            required
            type="text"
            placeholder="e.g. What courses does Webmok AI offer?"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
        </label>

        <label className="admin-faq-field">
          <span>Answer</span>
          <textarea
            required
            rows={3}
            placeholder="Write a clear, helpful answer..."
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />
        </label>

        <button type="submit" className="admin-faq-submit" disabled={saving}>
          <Plus size={16} />
          {saving
            ? "Saving..."
            : editingId
              ? "Save Changes"
              : "Add FAQ"}
        </button>
      </form>

      <div className="admin-faq-list-wrap">
        <div className="admin-faq-list-head">
          <h2>Published FAQs ({faqs.length})</h2>
        </div>

        {loading ? (
          <div className="admin-faq-empty">Loading FAQs...</div>
        ) : faqs.length === 0 ? (
          <div className="admin-faq-empty">
            No custom FAQs added yet. Add your first question and answer above!
          </div>
        ) : (
          <div className="admin-faq-list">
            {faqs.map((item, idx) => (
              <article key={item._id} className="admin-faq-card">
                <div className="admin-faq-card-top">
                  <span className="admin-faq-index">Q{idx + 1}</span>
                  <div className="admin-faq-card-actions">
                    <button
                      type="button"
                      className="admin-faq-edit-btn"
                      onClick={() => handleEdit(item)}
                      aria-label="Edit FAQ"
                    >
                      <Pencil size={14} /> Edit
                    </button>
                    <button
                      type="button"
                      className="admin-faq-delete-btn"
                      onClick={() => handleDelete(item._id)}
                      aria-label="Delete FAQ"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

