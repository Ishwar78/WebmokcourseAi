import { useEffect, useState } from "react";

import {
  ArrowRight,
  Sparkles,
  Mail,
  MessageCircle,
  Video,
  Image as ImageIcon,
  Users,
  CheckCircle2,
  Send,
  Clock3,
  Zap,
  ShieldCheck,
  Headphones,
  Phone,
  MapPin,
  ExternalLink,
  Globe,
} from "lucide-react";

import { getContactDetails, submitGeneralInquiry } from "../lib/api";
import "./Contact.css";

/* =========================================
   CONTACT DETAILS
   Default fallback details
========================================= */

const defaultContactDetails = {
  phone: "+91 98765 43210",
  phoneLink: "+919876543210",

  whatsapp: "919876543210",
  whatsappLink: "https://wa.me/919876543210",

  email: "hello@example.com",

  address: "Webmok, Rohtak, Haryana, India",

  mapLink: "https://www.google.com/maps",
};

export default function Contact() {
  const [contactDetails, setContactDetails] = useState(defaultContactDetails);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    interest: "",
    budget: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let active = true;
    getContactDetails()
      .then((data) => {
        if (active && data) {
          setContactDetails((prev) => ({
            ...prev,
            ...data,
          }));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (submitted) {
      setSubmitted(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await submitGeneralInquiry({
        source: "contact-page",
        name: formData.name,
        email: formData.email,
        company: formData.company,
        subject: formData.interest,
        budget: formData.budget,
        message: formData.message,
      });

      setSubmitted(true);

      setFormData({
        name: "",
        email: "",
        company: "",
        interest: "",
        budget: "",
        message: "",
      });
    } catch (error) {
      alert(error.message || "Failed to submit contact form. Please try again.");
    }
  };

  return (
    <main className="contact-page">

      {/* BACKGROUND DECORATIONS */}

      <div className="contact-bg-glow contact-glow-one"></div>
      <div className="contact-bg-glow contact-glow-two"></div>
      <div className="contact-bg-grid"></div>

      {/* =====================================
          CONTACT HERO
      ====================================== */}

      <section className="contact-section">

        <div className="contact-container">

          {/* =================================
              LEFT SIDE CONTENT
          ================================== */}

          <div className="contact-left">

            <div className="contact-eyebrow">

              <span className="contact-eyebrow-icon">
                <Sparkles size={15} />
              </span>

              <span>LET'S CONNECT</span>

            </div>

            <h1 className="contact-main-heading">
              Let's talk about
              <span className="contact-gradient-text">
                {" "}what you want to create.
              </span>
            </h1>

            <p className="contact-description">
              Have an idea, a project or a question? We'd love
              to hear from you. Get in touch with our team using
              the contact details below or send us a message.
            </p>

            {/* =================================
                CONTACT DETAILS
            ================================== */}

            <div className="contact-details-section">

              <div className="contact-details-heading">
                <span>GET IN TOUCH</span>
                <h2>Contact Information</h2>
                <p>
                  Reach out to us through your preferred channel.
                  We're happy to help.
                </p>
              </div>

              <div className="contact-details-list">

                {/* PHONE */}

                <div className="contact-detail-card">

                  <div className="contact-detail-icon phone-icon">
                    <Phone size={21} />
                  </div>

                  <div className="contact-detail-content">

                    <span>CALL US</span>

                    <h3>{contactDetails.phone}</h3>

                    <p>
                      Speak directly with our team.
                    </p>

                    <a
                      href={`tel:${contactDetails.phoneLink}`}
                      className="contact-detail-link"
                    >
                      Call Now
                      <ArrowRight size={15} />
                    </a>

                  </div>

                  <Phone
                    className="contact-detail-decoration"
                    size={40}
                  />

                </div>

                {/* WHATSAPP */}

                <div className="contact-detail-card">

                  <div className="contact-detail-icon whatsapp-icon">
                    <MessageCircle size={21} />
                  </div>

                  <div className="contact-detail-content">

                    <span>WHATSAPP</span>

                    <h3>Chat With Our Team</h3>

                    <p>
                      Send us your questions on WhatsApp.
                    </p>

                    <a
                      href={contactDetails.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-detail-link"
                    >
                      Chat Now
                      <ExternalLink size={14} />
                    </a>

                  </div>

                  <MessageCircle
                    className="contact-detail-decoration"
                    size={40}
                  />

                </div>

                {/* EMAIL */}

                <div className="contact-detail-card">

                  <div className="contact-detail-icon email-icon">
                    <Mail size={21} />
                  </div>

                  <div className="contact-detail-content">

                    <span>EMAIL ADDRESS</span>

                    <h3>{contactDetails.email}</h3>

                    <p>
                      Send your project details by email.
                    </p>

                    <a
                      href={`mailto:${contactDetails.email}`}
                      className="contact-detail-link"
                    >
                      Send Email
                      <ArrowRight size={15} />
                    </a>

                  </div>

                  <Mail
                    className="contact-detail-decoration"
                    size={40}
                  />

                </div>

                {/* ADDRESS */}

                <div className="contact-detail-card">

                  <div className="contact-detail-icon address-icon">
                    <MapPin size={21} />
                  </div>

                  <div className="contact-detail-content">

                    <span>OUR OFFICE ADDRESS</span>

                    <h3>{contactDetails.address}</h3>

                    <p>
                      Visit our office or find our location.
                    </p>

                    <a
                      href={contactDetails.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-detail-link"
                    >
                      Get Directions
                      <ExternalLink size={14} />
                    </a>

                  </div>

                  <MapPin
                    className="contact-detail-decoration"
                    size={40}
                  />

                </div>

              </div>

            </div>

            {/* =================================
                CONTACT HIGHLIGHTS
            ================================== */}


            {/* TRUST POINTS */}

            <div className="contact-trust-row">

              <div>
                <CheckCircle2 size={16} />
                <span>Creative Support</span>
              </div>

              <div>
                <CheckCircle2 size={16} />
                <span>Business Enquiries</span>
              </div>

              <div>
                <ShieldCheck size={16} />
                <span>Professional Approach</span>
              </div>

            </div>

          </div>

          {/* =================================
              RIGHT SIDE FORM
          ================================== */}

          <div className="contact-right">

            <div
              className="contact-form-card"
              id="contact-form-card"
            >

              <div className="contact-form-header">

                <div className="contact-form-heading-icon">
                  <Send size={21} />
                </div>

                <div className="contact-form-heading-content">

                  <span className="contact-form-kicker">
                    CONTACT FORM
                  </span>

                  <h2>Send us a message</h2>

                  <p>
                    Fill in the details below and tell us
                    how we can help.
                  </p>

                </div>

              </div>

              <div className="contact-form-divider"></div>

              <form
                className="contact-form"
                onSubmit={handleSubmit}
              >

                {/* NAME AND EMAIL */}

                <div className="contact-form-row">

                  <label className="contact-field">

                    <span>
                      Full Name <b>*</b>
                    </span>

                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      required
                    />

                  </label>

                  <label className="contact-field">

                    <span>
                      Email Address <b>*</b>
                    </span>

                    <input
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      required
                    />

                  </label>

                </div>

                {/* COMPANY */}

                <label className="contact-field">

                  <span>Mobile Number</span>

                  <input
                    type="number"
                    name="company"
                    placeholder="Enter mobile number "
                    value={formData.company}
                    onChange={handleChange}
                    autoComplete="mobile"
                  />

                </label>

                {/* INTEREST AND BUDGET */}

                <div className="contact-form-row">

                  <label className="contact-field">

                    <span>
                      I'm Interested In <b>*</b>
                    </span>

                    <select
                      name="interest"
                      value={formData.interest}
                      onChange={handleChange}
                      required
                    >

                      <option value="" disabled>
                        Select an option
                      </option>

                      <option value="AI Course">
                        AI Course
                      </option>

                      <option value="digital Marketing with Ai">
                        Digital Marketing with Ai
                      </option>

                      <option value="Website Development">
                        Website Development 
                      </option>

                      <option value="Graphic Designing">
                        Graphic Designing
                      </option>

                      <option value="Video Editing">
                        Video Editing
                      </option>

                      <option value="Other">
                        Other
                      </option>

                    </select>

                  </label>

                  {/* <label className="contact-field">

                    <span>Project Budget</span>

                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                    >

                      <option value="">
                        Select budget
                      </option>

                      <option value="Below $500">
                        Below $500
                      </option>

                      <option value="$500 - $1,000">
                        $500 - $1,000
                      </option>

                      <option value="$1,000 - $5,000">
                        $1,000 - $5,000
                      </option>

                      <option value="$5,000+">
                        $5,000+
                      </option>

                      <option value="Not decided">
                        Not decided yet
                      </option>

                    </select>

                  </label> */}

                </div>

                {/* MESSAGE */}

                <label className="contact-field contact-message-field">

                  <span>
                    Tell Us About Your Project <b>*</b>
                  </span>

                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Describe your idea, requirements or questions..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />

                </label>

                {/* SUCCESS MESSAGE */}

                {submitted && (

                  <div
                    className="contact-success"
                    role="status"
                    aria-live="polite"
                  >

                    <CheckCircle2 size={19} />

                    <span>
                      Thank you! Your message has been
                      submitted successfully.
                    </span>

                  </div>

                )}

                {/* SUBMIT BUTTON */}

                <button
                  type="submit"
                  className="contact-submit-btn"
                >

                  <span>Send Message</span>
                  <ArrowRight size={19} />

                </button>

                <div className="contact-form-footer">

                  <Clock3 size={15} />

                  <span>
                    Fill out the form and our team will
                    review your enquiry.
                  </span>

                </div>

              </form>

            </div>

            {/* FORM SUPPORT NOTE */}

            <div className="contact-support-note">

              <span className="contact-support-icon">
                <Headphones size={17} />
              </span>

              <span>
                Need assistance? We're here to help.
              </span>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          BOTTOM CTA SECTION
      ====================================== */}

      <section className="contact-bottom-section">

        <div className="contact-bottom-inner">

          <div className="contact-bottom-icon">
            <Zap size={24} />
          </div>

          <div className="contact-bottom-text">

            <h3>Have something creative in mind?</h3>

            <p>
              Let's turn your next big idea into something
              extraordinary.
            </p>

          </div>

          <button
            type="button"
            className="contact-bottom-link"
            onClick={() => {
              document
                .querySelector(".contact-form-card")
                ?.scrollIntoView({
                  behavior: "smooth",
                  block: "center",
                });
            }}
          >

            Start a Conversation
            <ArrowRight size={17} />

          </button>

        </div>

      </section>

    </main>
  );
}