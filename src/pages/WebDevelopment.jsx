
import { useEffect, useState } from "react";

import {
  Code2,
  Globe,
  Palette,
  Smartphone,
  Database,
  Server,
  Layers,
  Braces,
  Terminal,
  Github,
  Atom,
  ShoppingCart,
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
import "./WebDevelopment.css";
import Mentors from "./Mentors";

/* =========================================
   WEB DEVELOPMENT TOOLS & TECHNOLOGIES
========================================= */

const webDevelopmentTools = [
  {
    id: 1,
    title: "HTML5",
    description:
      "Learn to structure web pages using modern HTML5 elements and semantic markup.",
    level: "Beginner",
    icon: Code2,
  },
  {
    id: 2,
    title: "CSS3",
    description:
      "Create attractive website layouts, animations and responsive designs using CSS.",
    level: "Beginner",
    icon: Palette,
  },
  {
    id: 3,
    title: "JavaScript",
    description:
      "Build interactive websites with modern JavaScript programming concepts.",
    level: "Beginner to Advanced",
    icon: Braces,
  },
  {
    id: 4,
    title: "React.js",
    description:
      "Develop fast and dynamic user interfaces using reusable React components.",
    level: "Advanced",
    icon: Atom,
  },
  {
    id: 5,
    title: "Bootstrap",
    description:
      "Build responsive websites quickly using Bootstrap components and grid layouts.",
    level: "Beginner",
    icon: Layers,
  },
  {
    id: 7,
    title: "Node.js",
    description:
      "Create scalable server-side applications using JavaScript and Node.js.",
    level: "Advanced",
    icon: Server,
  },
  {
    id: 8,
    title: "Express.js",
    description:
      "Build REST APIs and backend services using the Express.js framework.",
    level: "Advanced",
    icon: Terminal,
  },
  {
    id: 9,
    title: "MongoDB",
    description:
      "Store and manage application data using a flexible NoSQL database.",
    level: "Intermediate",
    icon: Database,
  },
  {
    id: 13,
    title: "Git & GitHub",
    description:
      "Manage source code, track changes and collaborate on development projects.",
    level: "Beginner",
    icon: Github,
  },
  {
    id: 14,
    title: "WordPress",
    description:
      "Create and manage professional websites using WordPress and its plugins.",
    level: "Beginner",
    icon: Globe,
  },
  {
    id: 15,
    title: "Responsive Web Design",
    description:
      "Build websites that work smoothly across mobile, tablet and desktop screens.",
    level: "Beginner",
    icon: Smartphone,
  },
  {
    id: 16,
    title: "E-Commerce Development",
    description:
      "Build online shopping websites with product pages, carts and checkout features.",
    level: "Advanced",
    icon: ShoppingCart,
  },
];

/* =========================================
   MAIN WEB DEVELOPMENT COMPONENT
========================================= */

export default function WebDevelopment() {
  const [customTools, setCustomTools] = useState([]);
  const [pageContent, setPageContent] = useState(
    DEFAULT_CONTENT_BY_PAGE["web-development"]
  );
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let active = true;
    getCourseCards("web-development")
      .then((list) => {
        if (active && Array.isArray(list)) {
          setCustomTools(
            list.map((c) => ({
              id: c._id,
              title: c.title,
              description: c.description,
              iconImage: c.iconImage ? resolveMediaUrl(c.iconImage) : "",
              icon: Code2,
            }))
          );
        }
      })
      .catch(() => {});

    getCoursePageContent("web-development")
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

  const allWebTools =
    customTools.length > 0 ? customTools : webDevelopmentTools;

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

  /* SCROLL TO FORM */

  const scrollToInquiry = () => {
    document
      .getElementById("webdev-inquiry-form")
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
        pageKey: "web-development",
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
    <main className="webdev-page">

      {/* =====================================
          HERO BANNER SECTION
      ====================================== */}

      <section className="webdev-hero-banner">
        <img
          src="/"
          alt="Explore Our Web Development Tools"
          className="webdev-hero-bg-img"
        />
        <div className="webdev-hero-overlay" aria-hidden="true" />
        <div className="webdev-container webdev-hero-inner">
          <div className="webdev-section-heading">
            <div className="webdev-eyebrow">
              <GraduationCap size={19} />
              PROFESSIONAL WEB DEVELOPMENT
            </div>
            <h1>
              Explore Our <span>Web Development Tools</span>
            </h1>
            <p>
              Discover the latest web development technologies and tools to
              build modern, responsive and powerful websites.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================
          MAIN SECTION
      ====================================== */}

      <section className="webdev-main-section">

        <div className="webdev-container">

          <div className="webdev-layout">

            {/* =================================
                LEFT SIDE
                WEB DEVELOPMENT TOOLS
            ================================== */}

            <div className="webdev-tools-left">

              {/* =================================
                  TOOLS GRID
              ================================== */}

              <div className="webdev-tools-grid">

                {allWebTools.map((tool) => {
                  const ToolIcon = tool.icon;

                  return (
                    <article
                      className="webdev-tool-card"
                      key={tool.id}
                    >

                      {/* LEFT ICON */}

                      <div className="webdev-tool-icon">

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

                      <div className="webdev-tool-content">

                        <div className="webdev-tool-title">

                          <h3>{tool.title}</h3>

                        </div>

                        <p className="webdev-tool-description">
                          {tool.description}
                        </p>

                      </div>

                    </article>
                  );
                })}

              </div>

              {/* BOTTOM NOTE */}

              <div className="webdev-tools-note">

                <div className="webdev-note-icon">
                  <Sparkles size={21} />
                </div>

                <div>

                  <strong>
                    Build Your Skills with Modern Technologies
                  </strong>

                  <p>
                    Learn industry-relevant tools and develop
                    practical projects with professional guidance.
                  </p>

                </div>

              </div>

            </div>

            {/* =================================
                RIGHT SIDE INQUIRY FORM
            ================================== */}

            <aside className="webdev-form-column">

              <div
                className="webdev-inquiry-sidebar"
                id="webdev-inquiry-form"
              >

                {/* FORM HEADER */}

                <div className="webdev-form-header">

                  <span className="webdev-form-label">
                    START YOUR DEVELOPMENT JOURNEY
                  </span>

                  <h2>
                    Have a Website
                    <span> Project in Mind?</span>
                  </h2>

                </div>

                {/* INQUIRY FORM */}

                <form
                  className="webdev-inquiry-form"
                  onSubmit={handleSubmit}
                >

                  {/* FULL NAME */}

                  <div className="webdev-form-field">

                    <label htmlFor="webdev-name">
                      Full Name *
                    </label>

                    <input
                      id="webdev-name"
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  {/* EMAIL */}

                  <div className="webdev-form-field">

                    <label htmlFor="webdev-email">
                      Email Address *
                    </label>

                    <input
                      id="webdev-email"
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  {/* MOBILE NUMBER */}

                  <div className="webdev-form-field">

                    <label htmlFor="webdev-phone">
                      Mobile Number *
                    </label>

                    <input
                      id="webdev-phone"
                      type="tel"
                      name="phone"
                      placeholder="Enter your mobile number"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  {/* INTERESTED IN */}

                  <div className="webdev-form-field">

                    <label htmlFor="webdev-course">
                      Interested In *
                    </label>

                    <select
                      id="webdev-course"
                      name="course"
                      value={formData.course}
                      onChange={handleChange}
                      required
                    >

                      <option value="">
                        Select Web Development Service
                      </option>

                      {/* {webDevelopmentTools.map((tool) => (
                        <option
                          key={tool.id}
                          value={tool.title}
                        >
                          {tool.title}
                        </option>
                      ))} */}

                      <option value="Website Development">
                       Full Stack Website Development
                      </option>

                     

                      <option value="Frontend Development">
                        Frontend Development
                      </option>
 <option value="Backend Development">
                        Backend Development
                      </option>
                    </select>

                  </div>

                  {/* PROJECT DETAILS */}

                  <div className="webdev-form-field">

                    <label htmlFor="webdev-message">
                      Project Details *
                    </label>

                    <textarea
                      id="webdev-message"
                      name="message"
                      rows="4"
                      placeholder="Tell us about your website or project requirements..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  {/* SUCCESS MESSAGE */}

                  {submitted && (

                    <div className="webdev-form-success">

                      <CheckCircle2 size={19} />

                      <span>
                        Thank you! Your inquiry has been submitted.
                      </span>

                    </div>

                  )}

                  {/* SUBMIT BUTTON */}

                  <button
                    type="submit"
                    className="webdev-submit-btn"
                  >
                    Submit Inquiry
                    <Send size={17} />
                  </button>

                  {/* PRIVACY */}

                  <div className="webdev-form-privacy">

                    <CheckCircle2 size={14} />

                    Your information will be kept private.

                  </div>

                </form>

                {/* CALL SECTION */}

                <div className="webdev-form-call">

                  <div className="webdev-call-content">

                    <span>
                      NEED HELP WITH YOUR PROJECT?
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
    PREMIUM WEB DEVELOPMENT INTRO SECTION
====================================== */}

<section className="webdev-about-section">

  <div className="webdev-container">

    <div className="webdev-about-main">

      {/* LEFT CONTENT */}

      <div className="webdev-about-left">

        <div className="webdev-about-label">
          <span className="webdev-label-line"></span>
          {pageContent.label}
        </div>

        <h2>{pageContent.heading}</h2>

        <p className="webdev-about-text">{pageContent.paragraph1}</p>

        <p className="webdev-about-text">{pageContent.paragraph2}</p>

        <button
          type="button"
          className="webdev-about-explore"
          onClick={() => {
            document.querySelector(".webdev-tools-grid")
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

      <div className="webdev-about-right">

        <div className="webdev-feature-panel">

          <div className="webdev-panel-top">

            <div>
              <span>{pageContent.panelKicker}</span>
              <h3>{pageContent.panelTitle}</h3>
            </div>

            <div className="webdev-panel-sparkle">
              <Code2 size={25} />
            </div>

          </div>

          <div className="webdev-feature-list">
            {(pageContent.highlights || []).map((item, idx) => {
              const IconComp =
                [Palette, Server, Database, Globe][idx % 4] || Code2;
              return (
                <div className="webdev-feature-item" key={idx}>
                  <div className="webdev-feature-icon">
                    <IconComp size={21} />
                  </div>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                  <ArrowRight size={18} className="webdev-feature-arrow" />
                </div>
              );
            })}
          </div>

          <div className="webdev-panel-footer">
            <span className="webdev-panel-dot"></span>
            {pageContent.panelFooter}
          </div>

        </div>

      </div>

    </div>

    {/* BOTTOM HIGHLIGHT STRIP */}

    <div className="webdev-about-bottom">

      <div className="webdev-about-bottom-icon">
        <Sparkles size={23} />
      </div>

      <div className="webdev-about-bottom-content">

        <h3>{pageContent.bottomTitle}</h3>

        <p>{pageContent.bottomDescription}</p>

      </div>

      <button
        type="button"
        onClick={scrollToInquiry}
        className="webdev-about-contact-btn"
      >
        {pageContent.bottomButtonText}
        <ArrowRight size={18} />
      </button>

    </div>

  </div>

</section>



      {/* =====================================
          BOTTOM CTA
      ====================================== */}

      <section className="webdev-bottom-cta">

        <div className="webdev-container">

          <div className="webdev-bottom-content">

            <div>

              <span>
                <Sparkles size={16} />
                DESIGN. DEVELOP. INNOVATE.
              </span>

              <h2>
                Ready to Build Your Next Website?
              </h2>

              <p>
                Share your idea with us and let's create
                something amazing together.
              </p>

            </div>

            <div className="webdev-bottom-buttons">

              <button
                type="button"
                className="webdev-primary-btn"
                onClick={scrollToInquiry}
              >
                Enquire Now
                <ArrowRight size={17} />
              </button>

              <a
                href="tel:+910000000000"
                className="webdev-call-btn"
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
