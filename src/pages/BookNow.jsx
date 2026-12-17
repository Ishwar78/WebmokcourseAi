import { useState } from "react";
import { ArrowRight, Calendar, CheckCircle2, Sparkles } from "lucide-react";
import { submitGeneralInquiry } from "../lib/api";
import "./BookNow.css";

export default function BookNow() {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    subject: "",
    date: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await submitGeneralInquiry({
        source: "book-now",
        name: form.name,
        mobile: form.mobile,
        email: form.email,
        subject: form.subject,
        preferredDate: form.date,
        message: form.message
      });

      setSubmitted(true);
      setForm({
        name: "",
        mobile: "",
        email: "",
        subject: "",
        date: "",
        message: ""
      });
    } catch (error) {
      alert(error.message || "Failed to submit booking. Please try again.");
    }
  };

  return (
    <section className="book-now-page">
      <div className="book-now-hero">
        <span className="section-kicker">BOOK A SESSION</span>
        <h1>
          Book your <span>Seedance demo.</span>
        </h1>
        <p>
          Fill out the form below to schedule a personalized walkthrough or
          discuss your video project with our team.
        </p>
      </div>

      <div className="book-now-card">
        <div className="book-now-card-head">
          <span className="book-now-badge">
            <Sparkles size={18} />
          </span>
          <div>
            <h2>Book Now</h2>
            <p>Tell us your details and preferred time.</p>
          </div>
        </div>

        <form className="book-now-form" onSubmit={handleSubmit}>
          <div className="book-now-row">
            <label className="book-field">
              <span>Name</span>
              <input
                required
                type="text"
                placeholder="Enter your name"
                value={form.name}
                onChange={(e) => {
                  setForm({ ...form, name: e.target.value });
                  if (submitted) setSubmitted(false);
                }}
              />
            </label>

            <label className="book-field">
              <span>Mobile No</span>
              <input
                required
                type="tel"
                placeholder="Enter your mobile number"
                value={form.mobile}
                onChange={(e) => {
                  setForm({ ...form, mobile: e.target.value });
                  if (submitted) setSubmitted(false);
                }}
              />
            </label>
          </div>

          <div className="book-now-row">
            <label className="book-field">
              <span>Email</span>
              <input
                required
                type="email"
                placeholder="name@company.com"
                value={form.email}
                onChange={(e) => {
                  setForm({ ...form, email: e.target.value });
                  if (submitted) setSubmitted(false);
                }}
              />
            </label>

            <label className="book-field">
              <span>Preferred Date</span>
              <div className="book-date-wrap">
                <Calendar size={15} />
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => {
                    setForm({ ...form, date: e.target.value });
                    if (submitted) setSubmitted(false);
                  }}
                />
              </div>
            </label>
          </div>

          <label className="book-field">
            <span>Subject</span>
            <input
              required
              type="text"
              placeholder="Product demo, team plan, custom video..."
              value={form.subject}
              onChange={(e) => {
                setForm({ ...form, subject: e.target.value });
                if (submitted) setSubmitted(false);
              }}
            />
          </label>

          <label className="book-field">
            <span>Message</span>
            <textarea
              rows={4}
              placeholder="Share details about your project or questions..."
              value={form.message}
              onChange={(e) => {
                setForm({ ...form, message: e.target.value });
                if (submitted) setSubmitted(false);
              }}
            />
          </label>

          {submitted && (
            <div className="book-now-status">
              <CheckCircle2 size={15} /> Thank you! Your booking request has been submitted.
            </div>
          )}

          <button className="book-now-submit" type="submit">
            Confirm Booking <ArrowRight size={16} />
          </button>
        </form>
      </div>
    </section>
  );
}

