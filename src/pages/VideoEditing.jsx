
import { useEffect, useState } from "react";

import {
  Film,
  Clapperboard,
  Video,
  Scissors,
  MonitorPlay,
  Layers,
  WandSparkles,
  AudioLines,
  Play,
  Camera,
  Sparkles,
  CheckCircle2,
  Phone,
  Send,
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Music,
  Palette,
} from "lucide-react";

import {
  getCourseCards,
  getCoursePageContent,
  resolveMediaUrl,
  submitPageInquiry,
} from "../lib/api";
import { DEFAULT_CONTENT_BY_PAGE } from "../data/coursePageDefaults";
import "./VideoEditing.css";
import Mentors from "./Mentors";

/* =========================================
   VIDEO EDITING TOOLS DATA
========================================= */

const videoEditingTools = [
  {
    name: "Adobe Premiere Pro",
    description:
      "Edit professional videos with advanced timeline editing, transitions and effects.",
    icon: Film,
    category: "Professional Editing",
  },
  {
    name: "Adobe After Effects",
    description:
      "Create stunning motion graphics, visual effects and professional animations.",
    icon: WandSparkles,
    category: "Motion Graphics",
  },
  {
    name: "DaVinci Resolve",
    description:
      "Master professional video editing, color grading and cinematic post-production.",
    icon: Palette,
    category: "Professional Editing",
  },
  {
    name: "Filmora",
    description:
      "Create engaging videos with easy editing tools, effects and transitions.",
    icon: Video,
    category: "Video Editing",
  },
  {
    name: "CapCut",
    description:
      "Create trending reels, shorts and social media videos with creative effects.",
    icon: Scissors,
    category: "Social Media Editing",
  },
  {
    name: "Final Cut Pro",
    description:
      "Edit high-quality videos using powerful professional editing workflows.",
    icon: MonitorPlay,
    category: "Professional Editing",
  },
  {
    name: "Adobe Audition",
    description:
      "Improve voiceovers, remove unwanted noise and enhance audio quality.",
    icon: AudioLines,
    category: "Audio Editing",
  },
  {
    name: "Blender",
    description:
      "Create 3D animations, visual effects and cinematic video compositions.",
    icon: Layers,
    category: "3D & Animation",
  },
  {
    name: "Canva Video Editor",
    description:
      "Design attractive promotional videos and social media content easily.",
    icon: Clapperboard,
    category: "Video Editing",
  },
  {
    name: "Motion Graphics",
    description:
      "Learn animated typography, logo animation and creative visual storytelling.",
    icon: Sparkles,
    category: "Motion Graphics",
  },
  {
    name: "Audio & Sound Design",
    description:
      "Learn background music, sound effects, audio mixing and sound enhancement.",
    icon: Music,
    category: "Audio Editing",
  },
  {
    name: "Cinematic Video Editing",
    description:
      "Create cinematic sequences using storytelling, transitions and color grading.",
    icon: Camera,
    category: "Professional Editing",
  },
];

/* =========================================
   VIDEO EDITING CATEGORIES
========================================= */

const categories = [
  "All Tools",
  "Professional Editing",
  "Motion Graphics",
  "Video Editing",
  "Audio Editing",
];

/* =========================================
   MAIN VIDEO EDITING COMPONENT
========================================= */

export default function VideoEditing() {
  const [activeCategory, setActiveCategory] =
    useState("All Tools");

  const [customTools, setCustomTools] = useState([]);
  const [pageContent, setPageContent] = useState(
    DEFAULT_CONTENT_BY_PAGE["video-editing"]
  );
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let active = true;
    getCourseCards("video-editing")
      .then((list) => {
        if (active && Array.isArray(list)) {
          setCustomTools(
            list.map((c) => ({
              id: c._id,
              name: c.title,
              description: c.description,
              category: c.category || "General",
              iconImage: c.iconImage ? resolveMediaUrl(c.iconImage) : "",
              icon: Film,
            }))
          );
        }
      })
      .catch(() => {});

    getCoursePageContent("video-editing")
      .then((data) => {
        if (active && data) {
          setPageContent((prev) => ({
            ...prev,
            ...data,
            highlights:
              Array.isArray(data.highlights) && data.highlights.length > 0
                ? data.highlights
                : prev.highlights,
          }));
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });

  /* =========================================
     FILTER TOOLS
  ========================================= */

  const allVideoTools =
    customTools.length > 0 ? customTools : videoEditingTools;

  const filteredTools =
    activeCategory === "All Tools"
      ? allVideoTools
      : allVideoTools.filter(
          (tool) => tool.category === activeCategory
        );

  /* =========================================
     FORM CHANGE HANDLER
  ========================================= */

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

  /* =========================================
     FORM SUBMIT
  ========================================= */

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await submitPageInquiry({
        pageKey: "video-editing",
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        interest: formData.course,
        message: formData.message,
      });

      setSubmitted(true);

      setFormData({
        name: "",
        email: "",
        phone: "",
        course: "",
        message: "",
      });
    } catch (error) {
      alert(error.message || "Failed to submit inquiry. Please try again.");
    }
  };

  /* =========================================
     SCROLL TO INQUIRY FORM
  ========================================= */

  const scrollToInquiry = () => {
    document
      .getElementById("video-editing-inquiry")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
  };

  return (
    <main className="video-editing-page">

      {/* =====================================
          HERO BANNER SECTION
      ====================================== */}

      <section className="ve-hero-banner">
        <img
          src="/"
          alt="Explore Our Video Editing Tools"
          className="ve-hero-bg-img"
        />
        <div className="ve-hero-overlay" aria-hidden="true" />
        <div className="ve-container ve-hero-inner">
          <div className="ve-section-heading">
            <div className="ve-eyebrow">
              <GraduationCap size={19} />
              PROFESSIONAL VIDEO EDITING
            </div>
            <h1>
              Explore Our <span>Video Editing Tools</span>
            </h1>
            <p>
              Discover professional video editing software and creative tools to
              produce cinematic videos, motion graphics and engaging digital
              content.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================
          MAIN VIDEO EDITING SECTION
      ====================================== */}

      <section className="ve-main-section">

        <div className="ve-container">

          <div className="ve-main-layout">

            {/* =================================
                LEFT SIDE - VIDEO EDITING TOOLS
            ================================== */}

            <div className="ve-tools-left">

              {/* CATEGORY FILTER */}

              <div className="ve-category-filter">

                {categories.map((category) => (

                  <button
                    type="button"
                    key={category}
                    className={
                      activeCategory === category
                        ? "ve-filter-btn active"
                        : "ve-filter-btn"
                    }
                    onClick={() =>
                      setActiveCategory(category)
                    }
                  >
                    {category}
                  </button>

                ))}

              </div>

              {/* VIDEO EDITING TOOLS GRID */}

              <div className="ve-tools-grid">

                {filteredTools.map((tool, index) => {

                  const ToolIcon = tool.icon;

                  return (

                    <article
                      className="ve-tool-card"
                      key={tool.name}
                      style={{
                        animationDelay: `${index * 0.04}s`,
                      }}
                    >

                      {/* LEFT ICON - FULL HEIGHT */}

                      <div className="ve-tool-icon">

                        {tool.iconImage ? (
                          <img
                            src={tool.iconImage}
                            alt={tool.name}
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "contain",
                              padding: "6px",
                            }}
                          />
                        ) : (
                          <ToolIcon
                            size={34}
                            strokeWidth={2}
                          />
                        )}

                      </div>

                      {/* RIGHT CONTENT */}

                      <div className="ve-tool-content">

                        <div className="ve-tool-card-top">

                          <h3>
                            {tool.name}
                          </h3>

                          <span className="ve-tool-arrow">
                            <ArrowUpRight size={17} />
                          </span>

                        </div>

                        <p>
                          {tool.description}
                        </p>

                      </div>

                    </article>

                  );

                })}

              </div>

              {/* BOTTOM NOTE */}

              <div className="ve-tools-note">

                <div className="ve-note-icon">
                  <Sparkles size={22} />
                </div>

                <div>

                  <strong>
                    Create Professional Videos with Creative Skills
                  </strong>

                  <p>
                    Learn video editing, motion graphics, color grading
                    and audio editing through practical projects.
                  </p>

                </div>

              </div>

            </div>

            {/* =================================
                RIGHT SIDE - FIXED / STICKY FORM
            ================================== */}

            <aside className="ve-form-column">

              <div
                className="ve-inquiry-sidebar"
                id="video-editing-inquiry"
              >

                {/* FORM HEADER */}

                <div className="ve-form-header">

                  <span className="ve-form-label">
                    START YOUR CREATIVE JOURNEY
                  </span>

                  <h2>
                    Have a Video Project
                    <span> in Mind?</span>
                  </h2>

                  {/* <p>
                    Share your requirements with us.
                    Our team will help you find the right
                    video editing solution.
                  </p> */}

                </div>

                {/* INQUIRY FORM */}

                <form
                  className="ve-inquiry-form"
                  onSubmit={handleSubmit}
                >

                  {/* FULL NAME */}

                  <div className="ve-form-field">

                    <label htmlFor="ve-name">
                      Full Name *
                    </label>

                    <input
                      id="ve-name"
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  {/* EMAIL */}

                  <div className="ve-form-field">

                    <label htmlFor="ve-email">
                      Email Address *
                    </label>

                    <input
                      id="ve-email"
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  {/* MOBILE */}

                  <div className="ve-form-field">

                    <label htmlFor="ve-phone">
                      Mobile Number *
                    </label>

                    <input
                      id="ve-phone"
                      type="tel"
                      name="phone"
                      placeholder="Enter your mobile number"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  {/* INTERESTED IN */}

                  <div className="ve-form-field">

                    <label htmlFor="ve-course">
                      Interested In *
                    </label>

                    <select
                      id="ve-course"
                      name="course"
                      value={formData.course}
                      onChange={handleChange}
                      required
                    >

                      <option value="">
                        Select Video Editing Course
                      </option>

                      {videoEditingTools.map((tool) => (

                        <option
                          key={tool.name}
                          value={tool.name}
                        >
                          {tool.name}
                        </option>

                      ))}

                      <option value="Complete Video Editing Course">
                        Complete Video Editing Course
                      </option>

                      <option value="Other">
                        Other / Custom Requirement
                      </option>

                    </select>

                  </div>

                  {/* MESSAGE */}

                  <div className="ve-form-field">

                    <label htmlFor="ve-message">
                      Message *
                    </label>

                    <textarea
                      id="ve-message"
                      name="message"
                      rows="4"
                      placeholder="Tell us about your requirements..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  {/* SUCCESS MESSAGE */}

                  {submitted && (

                    <div className="ve-form-success">

                      <CheckCircle2 size={18} />

                      <span>
                        Thank you! Your inquiry has been submitted.
                      </span>

                    </div>

                  )}

                  {/* SUBMIT BUTTON */}

                  <button
                    type="submit"
                    className="ve-submit-btn"
                  >
                    Submit Inquiry
                    <Send size={17} />
                  </button>

                  {/* PRIVACY */}

                  <div className="ve-form-privacy">

                    <CheckCircle2 size={13} />

                    Your information will be kept private.

                  </div>

                </form>

                {/* CALL NOW CARD */}

                <div className="ve-form-call">

                  <div className="ve-call-icon">
                    <Phone size={19} />
                  </div>

                  <div className="ve-call-content">

                    <span>
                      NEED QUICK ASSISTANCE?
                    </span>

                    <strong>
                      Talk to our team
                    </strong>

                  </div>

                  <a
                    href="tel:+910000000000"
                    aria-label="Call our team"
                  >
                    <ArrowUpRight size={20} />
                  </a>

                </div>

              </div>

            </aside>

          </div>

        </div>

      </section>




{/* New Section  */}

<Mentors />


{/* =====================================
    VIDEO EDITING ABOUT SECTION
====================================== */}

<section className="ve-about-section">

  <div className="ve-container">

    <div className="ve-about-main">

      {/* LEFT CONTENT */}

      <div className="ve-about-left">

        <div className="ve-about-label">
          <span className="ve-about-label-line"></span>
          {pageContent.label}
        </div>

        <h2>{pageContent.heading}</h2>

        <p className="ve-about-text">{pageContent.paragraph1}</p>

        <p className="ve-about-text">{pageContent.paragraph2}</p>

        <button
          type="button"
          className="ve-about-explore"
          onClick={() => {
            document.querySelector(".ve-tools-grid")
              ?.scrollIntoView({
                behavior: "smooth",
                block: "center"
              });
          }}
        >
          {pageContent.buttonText}
          <ArrowRight size={18} />
        </button>

      </div>

      {/* RIGHT FEATURE PANEL */}

      <div className="ve-about-right">

        <div className="ve-feature-panel">

          <div className="ve-panel-header">

            <div>
              <span>{pageContent.panelKicker}</span>
              <h3>{pageContent.panelTitle}</h3>
            </div>

            <div className="ve-panel-icon">
              <Clapperboard size={25} />
            </div>

          </div>

          <div className="ve-feature-list">

            {(pageContent.highlights || []).map((item, idx) => {
              const IconComp = [Film, WandSparkles, Palette, AudioLines][
                idx % 4
              ];
              return (
                <div className="ve-feature-item" key={idx}>

                  <div className="ve-feature-icon">
                    <IconComp size={21} />
                  </div>

                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>

                  <ArrowUpRight size={18} className="ve-feature-arrow" />

                </div>
              );
            })}

          </div>

          <div className="ve-panel-footer">
            <span className="ve-panel-dot"></span>
            {pageContent.panelFooter}
          </div>

        </div>

      </div>

    </div>

    {/* BOTTOM HIGHLIGHT */}

    <div className="ve-about-bottom">

      <div className="ve-about-bottom-icon">
        <Sparkles size={23} />
      </div>

      <div className="ve-about-bottom-content">

        <h3>{pageContent.bottomTitle}</h3>

        <p>{pageContent.bottomDescription}</p>

      </div>

      <button
        type="button"
        className="ve-about-contact-btn"
        onClick={scrollToInquiry}
      >
        {pageContent.bottomButtonText}
        <ArrowRight size={18} />
      </button>

    </div>

  </div>

</section>








      {/* =====================================
          BOTTOM CTA SECTION
      ====================================== */}

      <section className="ve-bottom-cta">

        <div className="ve-container">

          <div className="ve-bottom-content">

            <div>

              <span>
                <Sparkles size={15} />
                CREATE. EDIT. INSPIRE.
              </span>

              <h2>
                Ready to Create Amazing Videos?
              </h2>

              <p>
                Let's discuss your next creative video project.
              </p>

            </div>

            <div className="ve-bottom-buttons">

              <button
                type="button"
                className="ve-primary-btn"
                onClick={scrollToInquiry}
              >
                Send an Inquiry
                <ArrowRight size={17} />
              </button>

              <a
                href="tel:+910000000000"
                className="ve-call-btn"
              >
                <Phone size={17} />
                Call Now
              </a>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
