import { useEffect, useState } from "react";
import {
  Phone,
  MessageCircle,
  Send,
  X,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { getContactDetails, submitGeneralInquiry } from "../lib/api";
import "./MobileBottomBar.css";

export default function MobileBottomBar() {
  const [contact, setContact] = useState({
    phoneLink: "+919876543210",
    whatsappLink: "https://wa.me/919876543210",
  });
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    let active = true;
    getContactDetails()
      .then((details) => {
        if (active && details) {
          setContact({
            phoneLink: details.phoneLink || "+919876543210",
            whatsappLink:
              details.whatsappLink || "https://wa.me/919876543210",
          });
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await submitGeneralInquiry({
        source: "home-popup",
        name: form.name,
        mobile: form.mobile,
        email: form.email,
        subject: form.subject,
        message: form.message,
      });
      setSubmitted(true);
      setForm({
        name: "",
        mobile: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      alert(error.message || "Failed to submit inquiry. Please try again.");
    }
  };

  return (
    <>
      <nav className="mobile-bottom-bar" aria-label="Quick actions">
        <a href={`tel:${contact.phoneLink}`} className="mobile-bottom-btn call">
          <Phone size={16} />
          <span>Call Now</span>
        </a>

        <a
          href={contact.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-bottom-btn whatsapp"
        >
          <MessageCircle size={16} />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          className="mobile-bottom-btn inquiry"
          onClick={() => {
            setSubmitted(false);
            setModalOpen(true);
          }}
        >
          <Send size={16} />
          <span>Inquiry</span>
        </button>
      </nav>

      {modalOpen && (
        <div
          className="mobile-inq-backdrop"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-inq-title"
        >
          <div
            className="mobile-inq-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mobile-inq-header">
              <div>
                <h3 id="mobile-inq-title">Inquiry Now</h3>
                <p>Share your details and our team will reach out shortly.</p>
              </div>
              <button
                type="button"
                className="mobile-inq-close"
                onClick={() => setModalOpen(false)}
                aria-label="Close inquiry popup"
              >
                <X size={18} />
              </button>
            </div>

            <form className="mobile-inq-form" onSubmit={handleSubmit}>
              <label className="mobile-inq-field">
                <span>Your Name *</span>
                <input
                  required
                  type="text"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </label>

              <label className="mobile-inq-field">
                <span>Mobile No *</span>
                <input
                  required
                  type="tel"
                  placeholder="Enter your mobile number"
                  value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                />
              </label>

              <label className="mobile-inq-field">
                <span>Email</span>
                <input
                  type="email"
                  placeholder="name@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </label>

              <label className="mobile-inq-field">
                <span>Course / Subject *</span>
                <input
                  required
                  type="text"
                  placeholder="AI Tools, Digital Marketing, Web Dev..."
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                />
              </label>

              <label className="mobile-inq-field">
                <span>Message</span>
                <textarea
                  rows={2}
                  placeholder="Write your message..."
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                />
              </label>

              {submitted && (
                <div className="mobile-inq-status">
                  <CheckCircle2 size={14} />
                  Thank you! Your inquiry has been submitted.
                </div>
              )}

              <button type="submit" className="mobile-inq-submit">
                Submit Inquiry <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

