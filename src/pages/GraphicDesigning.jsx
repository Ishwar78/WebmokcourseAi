
import { useEffect, useState } from "react";

import {
  Palette,
  PenTool,
  Image,
  Layers,
  Video,
  Camera,
  Brush,
  WandSparkles,
  Layout,
  Aperture,
  Type,
  Shapes,
  Monitor,
  Clapperboard,
  PencilRuler,
  Send,
  CheckCircle2,
  Sparkles,
  GraduationCap,
  Phone,
  ArrowRight,
} from "lucide-react";

import {
  getCourseCards,
  getCoursePageContent,
  resolveMediaUrl,
  submitPageInquiry,
} from "../lib/api";
import { DEFAULT_CONTENT_BY_PAGE } from "../data/coursePageDefaults";
import "./GraphicDesigning.css";
import Mentors from "./Mentors";

/* =========================================
   GRAPHIC DESIGNING TOOLS & COURSES
========================================= */

const graphicDesignTools = [
  {
    id: 1,
    title: "Adobe Photoshop",
    description:
      "Learn professional photo editing, image manipulation and creative graphic designing.",
    level: "Beginner to Advanced",
    icon: Image,
  },
  {
    id: 2,
    title: "Adobe Illustrator",
    description:
      "Create professional vector illustrations, logos, icons and creative artwork.",
    level: "Beginner to Advanced",
    icon: PenTool,
  },
  {
    id: 3,
    title: "CorelDRAW",
    description:
      "Design print materials, banners, brochures, business cards and vector graphics.",
    level: "Beginner",
    icon: Shapes,
  },
  {
    id: 4,
    title: "Figma",
    description:
      "Create modern website interfaces, app designs, prototypes and collaborative layouts.",
    level: "Intermediate",
    icon: Layout,
  },
  {
    id: 5,
    title: "Canva",
    description:
      "Design social media posts, presentations, marketing graphics and visual content.",
    level: "Beginner",
    icon: Palette,
  },
  {
    id: 6,
    title: "Adobe InDesign",
    description:
      "Create professional magazines, brochures, catalogs and multi-page layouts.",
    level: "Intermediate",
    icon: Layers,
  },
  {
    id: 7,
    title: "Adobe After Effects",
    description:
      "Create motion graphics, visual effects, animated titles and creative animations.",
    level: "Advanced",
    icon: WandSparkles,
  },
  {
    id: 8,
    title: "Adobe Premiere Pro",
    description:
      "Edit professional videos with transitions, effects, audio and cinematic storytelling.",
    level: "Intermediate",
    icon: Video,
  },
  {
    id: 9,
    title: "Adobe Lightroom",
    description:
      "Enhance photographs with professional color correction and image adjustments.",
    level: "Beginner",
    icon: Camera,
  },
  {
    id: 10,
    title: "UI/UX Design",
    description:
      "Learn user research, wireframing, interface design and user-friendly experiences.",
    level: "Intermediate",
    icon: Monitor,
  },
  {
    id: 11,
    title: "Logo Design",
    description:
      "Create memorable brand logos using professional design principles and creativity.",
    level: "Beginner to Advanced",
    icon: Brush,
  },
  {
    id: 12,
    title: "Brand Identity Design",
    description:
      "Build complete brand identities with colors, typography and visual guidelines.",
    level: "Intermediate",
    icon: Aperture,
  },
  {
    id: 13,
    title: "Motion Graphics",
    description:
      "Design engaging animated graphics, visual storytelling and digital animations.",
    level: "Advanced",
    icon: Clapperboard,
  },
  {
    id: 14,
    title: "Typography Design",
    description:
      "Learn font selection, text composition and creative typography techniques.",
    level: "Beginner",
    icon: Type,
  },
  {
    id: 15,
    title: "Social Media Design",
    description:
      "Create attractive Instagram posts, Facebook creatives, ads and promotional designs.",
    level: "Beginner",
    icon: Sparkles,
  },
  {
    id: 16,
    title: "3D Graphic Design",
    description:
      "Explore 3D visuals, creative compositions, modeling and modern digital artwork.",
    level: "Advanced",
    icon: PencilRuler,
  },
];

/* =========================================
   MAIN GRAPHIC DESIGNING COMPONENT
========================================= */

export default function GraphicDesigning() {
  const [customTools, setCustomTools] = useState([]);
  const [pageContent, setPageContent] = useState(
    DEFAULT_CONTENT_BY_PAGE["graphic-designing"]
  );
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let active = true;
    getCourseCards("graphic-designing")
      .then((list) => {
        if (active && Array.isArray(list)) {
          setCustomTools(
            list.map((c) => ({
              id: c._id,
              title: c.title,
              description: c.description,
              iconImage: c.iconImage ? resolveMediaUrl(c.iconImage) : "",
              icon: Palette,
            }))
          );
        }
      })
      .catch(() => {});

    getCoursePageContent("graphic-designing")
      .then((data) => {
        if (active && data) {
          setPageContent((prev) => ({ ...prev, ...data }));
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const allGraphicTools =
    customTools.length > 0 ? customTools : graphicDesignTools;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });

  /* FORM CHANGE HANDLER */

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

  /* SCROLL TO INQUIRY FORM */

  const scrollToInquiry = () => {
    document
      .getElementById("graphic-inquiry-form")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
  };

  /* FORM SUBMIT */

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await submitPageInquiry({
        pageKey: "graphic-designing",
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

  return (
    <main className="graphic-page">

      {/* =====================================
          HERO BANNER SECTION
      ====================================== */}

      <section className="graphic-hero-banner">
        <img
          src="/"
          alt="Explore Our Graphic Designing Tools"
          className="graphic-hero-bg-img"
        />
        <div className="graphic-hero-overlay" aria-hidden="true" />
        <div className="graphic-container graphic-hero-inner">
          <div className="graphic-section-heading">
            <div className="graphic-eyebrow">
              <GraduationCap size={19} />
              PROFESSIONAL GRAPHIC DESIGNING
            </div>
            <h1>
              Explore Our <span>Graphic Designing Tools</span>
            </h1>
            <p>
              Discover creative design tools and technologies to create
              stunning graphics, professional visuals and amazing digital
              experiences.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================
          MAIN GRAPHIC DESIGNING SECTION
      ====================================== */}

      <section className="graphic-main-section">

        <div className="graphic-container">

          <div className="graphic-layout">

            {/* =================================
                LEFT SIDE
                GRAPHIC DESIGNING TOOLS
            ================================== */}

            <div className="graphic-tools-left">

              {/* =================================
                  GRAPHIC TOOLS GRID
              ================================== */}

              <div className="graphic-tools-grid">

                {allGraphicTools.map((tool) => {
                  const ToolIcon = tool.icon;

                  return (
                    <article
                      className="graphic-tool-card"
                      key={tool.id}
                    >

                      {/* LEFT ICON */}

                      <div className="graphic-tool-icon">

                        {tool.iconImage ? (
                          <img
                            src={tool.iconImage}
                            alt={tool.title}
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

                      <div className="graphic-tool-content">

                        <div className="graphic-tool-title">

                          <h3>{tool.title}</h3>

                        </div>

                        <p className="graphic-tool-description">
                          {tool.description}
                        </p>

                      </div>

                    </article>
                  );
                })}

              </div>

              {/* BOTTOM NOTE */}

              <div className="graphic-tools-note">

                <div className="graphic-note-icon">
                  <Sparkles size={21} />
                </div>

                <div>

                  <strong>
                    Turn Your Creativity Into Professional Skills
                  </strong>

                  <p>
                    Learn modern graphic designing tools and
                    develop creative projects with professional guidance.
                  </p>

                </div>

              </div>

            </div>

            {/* =================================
                RIGHT SIDE INQUIRY FORM
            ================================== */}

            <aside className="graphic-form-column">

              <div
                className="graphic-inquiry-sidebar"
                id="graphic-inquiry-form"
              >

                {/* FORM HEADER */}

                <div className="graphic-form-header">

                  <span className="graphic-form-label">
                    START YOUR CREATIVE JOURNEY
                  </span>

                  <h2>
                    Have a Creative
                    <span> Project in Mind?</span>
                  </h2>

                  <p>
                    Share your requirements with us.
                    Our team will help you find the right
                    graphic designing solution.
                  </p>

                </div>

                {/* INQUIRY FORM */}

                <form
                  className="graphic-inquiry-form"
                  onSubmit={handleSubmit}
                >

                  {/* FULL NAME */}

                  <div className="graphic-form-field">

                    <label htmlFor="graphic-name">
                      Full Name *
                    </label>

                    <input
                      id="graphic-name"
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  {/* EMAIL */}

                  <div className="graphic-form-field">

                    <label htmlFor="graphic-email">
                      Email Address *
                    </label>

                    <input
                      id="graphic-email"
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  {/* MOBILE */}

                  <div className="graphic-form-field">

                    <label htmlFor="graphic-phone">
                      Mobile Number *
                    </label>

                    <input
                      id="graphic-phone"
                      type="tel"
                      name="phone"
                      placeholder="Enter your mobile number"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  {/* INTERESTED IN */}

                  <div className="graphic-form-field">

                    <label htmlFor="graphic-course">
                      Interested In *
                    </label>

                    <select
                      id="graphic-course"
                      name="course"
                      value={formData.course}
                      onChange={handleChange}
                      required
                    >

                      <option value="">
                        Select Graphic Design Service
                      </option>

                      {graphicDesignTools.map((tool) => (
                        <option
                          key={tool.id}
                          value={tool.title}
                        >
                          {tool.title}
                        </option>
                      ))}

                      <option value="Complete Graphic Designing">
                        Complete Graphic Designing
                      </option>

                      <option value="Other">
                        Other / Custom Requirement
                      </option>

                    </select>

                  </div>

                  {/* PROJECT DETAILS */}

                  <div className="graphic-form-field">

                    <label htmlFor="graphic-message">
                      Project Details *
                    </label>

                    <textarea
                      id="graphic-message"
                      name="message"
                      rows="4"
                      placeholder="Tell us about your design or project requirements..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  {/* SUCCESS MESSAGE */}

                  {submitted && (

                    <div className="graphic-form-success">

                      <CheckCircle2 size={19} />

                      <span>
                        Thank you! Your inquiry has been submitted.
                      </span>

                    </div>

                  )}

                  {/* SUBMIT BUTTON */}

                  <button
                    type="submit"
                    className="graphic-submit-btn"
                  >
                    Submit Inquiry
                    <Send size={17} />
                  </button>

                  {/* PRIVACY */}

                  <div className="graphic-form-privacy">

                    <CheckCircle2 size={14} />

                    Your information will be kept private.

                  </div>

                </form>

                {/* CALL SECTION */}

                <div className="graphic-form-call">

                  <div className="graphic-call-content">

                    <span>
                      NEED HELP WITH YOUR DESIGN?
                    </span>

                    <strong>
                      Talk to our team
                    </strong>

                  </div>

                  <a
                    href="tel:+910000000000"
                    aria-label="Call our team"
                  >
                    <Phone size={19} />
                  </a>

                </div>

              </div>

            </aside>

          </div>

        </div>

      </section>



{/* New Section */}


<Mentors />




{/* =====================================
    PREMIUM GRAPHIC DESIGNING ABOUT SECTION
====================================== */}

<section className="graphic-about-section">

  <div className="graphic-container">

    <div className="graphic-about-main">

      {/* LEFT CONTENT */}

      <div className="graphic-about-left">

        <div className="graphic-about-label">
          <span className="graphic-label-line"></span>
          {pageContent.label}
        </div>

        <h2>{pageContent.heading}</h2>

        <p className="graphic-about-text">{pageContent.paragraph1}</p>

        <p className="graphic-about-text">{pageContent.paragraph2}</p>

        <button
          type="button"
          className="graphic-about-explore"
          onClick={() => {
            document.querySelector(".graphic-tools-grid")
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

      <div className="graphic-about-right">

        <div className="graphic-feature-panel">

          <div className="graphic-panel-top">

            <div>
              <span>{pageContent.panelKicker}</span>
              <h3>{pageContent.panelTitle}</h3>
            </div>

            <div className="graphic-panel-sparkle">
              <Palette size={25} />
            </div>

          </div>

          <div className="graphic-feature-list">
            {(pageContent.highlights || []).map((item, idx) => {
              const IconComp =
                [PenTool, Image, Monitor, Video][idx % 4] || Palette;
              return (
                <div className="graphic-feature-item" key={idx}>
                  <div className="graphic-feature-icon">
                    <IconComp size={21} />
                  </div>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                  <ArrowRight size={18} className="graphic-feature-arrow" />
                </div>
              );
            })}
          </div>

          <div className="graphic-panel-footer">
            <span className="graphic-panel-dot"></span>
            {pageContent.panelFooter}
          </div>

        </div>

      </div>

    </div>

    {/* BOTTOM HIGHLIGHT STRIP */}

    <div className="graphic-about-bottom">

      <div className="graphic-about-bottom-icon">
        <Sparkles size={23} />
      </div>

      <div className="graphic-about-bottom-content">

        <h3>{pageContent.bottomTitle}</h3>

        <p>{pageContent.bottomDescription}</p>

      </div>

      <button
        type="button"
        onClick={scrollToInquiry}
        className="graphic-about-contact-btn"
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

      <section className="graphic-bottom-cta">

        <div className="graphic-container">

          <div className="graphic-bottom-content">

            <div>

              <span>
                <Sparkles size={16} />
                CREATE. DESIGN. INSPIRE.
              </span>

              <h2>
                Ready to Bring Your Creative Ideas to Life?
              </h2>

              <p>
                Share your design requirements and let's
                create something visually amazing together.
              </p>

            </div>

            <div className="graphic-bottom-buttons">

              <button
                type="button"
                className="graphic-primary-btn"
                onClick={scrollToInquiry}
              >
                Enquire Now
                <ArrowRight size={17} />
              </button>

              <a
                href="tel:+910000000000"
                className="graphic-call-btn"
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
