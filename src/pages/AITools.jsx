
import { useEffect, useState } from "react";

import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Phone,
  Send,
  Sparkles,
  Video,
  Image as ImageIcon,
  WandSparkles,
  Clapperboard,
  Play,
} from "lucide-react";

import {
  getCourseCards,
  getCoursePageContent,
  resolveMediaUrl,
  submitPageInquiry,
} from "../lib/api";
import { DEFAULT_CONTENT_BY_PAGE } from "../data/coursePageDefaults";
import "./AITools.css";
import Mentors from "./Mentors";

/* =========================================
   AI TOOLS DATA
========================================= */

const aiTools = [
  {
    name: "Seedance",
    description: "Create cinematic videos using AI.",
    image: "/chatgpt.jpg",
    type: "Video",
    icon: Video,
  },
  {
    name: "OpenAI Sora",
    description: "Generate realistic AI-powered videos.",
    image: "/soraai.png",
    type: "Video",
    icon: Play,
  },
  {
    name: "Google Veo",
    description: "Create high-quality cinematic videos.",
    image: "/chatgpt.jpg",
    type: "Video",
    icon: Video,
  },
  {
    name: "Kling AI",
    description: "Turn creative ideas into motion.",
    image: "/klingai.webp",
    type: "Video",
    icon: Clapperboard,
  },
  {
    name: "Runway",
    description: "Professional AI video creation tools.",
    image: "/chatgpt.jpg",
    type: "Video",
    icon: Video,
  },
  {
    name: "Pika",
    description: "Transform prompts into creative videos.",
    image: "/chatgpt.jpg",
    type: "Video",
    icon: Play,
  },
  {
    name: "Hailuo AI",
    description: "Create expressive AI video content.",
    image: "/chatgpt.jpg",
    type: "Video",
    icon: Clapperboard,
  },
  {
    name: "Luma AI",
    description: "Bring visual concepts to life.",
    image: "/lumaai.png",
    type: "Video",
    icon: Sparkles,
  },
  {
    name: "Midjourney",
    description: "Generate artistic images with AI.",
    image: "/chatgpt.jpg",
    type: "Image",
    icon: ImageIcon,
  },
  {
    name: "FLUX AI",
    description: "Create detailed AI-generated visuals.",
    image: "/chatgpt.jpg",
    type: "Image",
    icon: ImageIcon,
  },
  {
    name: "ChatGPT",
    description: "Explore AI-powered creative workflows.",
    image: "/chatgpt.jpg",
    type: "Creative",
    icon: WandSparkles,
  },
  {
    name: "Google Gemini",
    description: "Discover next-generation AI creativity.",
    image: "/gemini.webp",
    type: "Creative",
    icon: Sparkles,
  },
];

const categories = [
  "All Tools",
  "Video",
  "Image",
  "Creative",
];

/* =========================================
   MAIN COMPONENT
========================================= */

export default function AITools() {
  const [activeCategory, setActiveCategory] =
    useState("All Tools");

  const [customTools, setCustomTools] = useState([]);
  const [pageContent, setPageContent] = useState(
    DEFAULT_CONTENT_BY_PAGE["ai-tools"]
  );
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let active = true;

    getCourseCards("ai-tools")
      .then((list) => {
        if (active && Array.isArray(list)) {
          setCustomTools(
            list.map((c) => ({
              id: c._id,
              name: c.title,
              description: c.description,
              image: c.iconImage ? resolveMediaUrl(c.iconImage) : "",
              type: c.category || "General",
              icon: Sparkles,
            }))
          );
        }
      })
      .catch(() => {});

    getCoursePageContent("ai-tools")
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

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });

  /* =========================================
     FILTER AI TOOLS
  ========================================= */

  const allTools = customTools.length > 0 ? customTools : aiTools;

  const filteredTools =
    activeCategory === "All Tools"
      ? allTools
      : allTools.filter(
          (tool) => tool.type === activeCategory
        );

  /* =========================================
     FORM CHANGE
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
        pageKey: "ai-tools",
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        interest: formData.service,
        message: formData.message,
      });

      setSubmitted(true);

      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        message: "",
      });

    } catch (error) {
      alert(error.message || "Failed to submit inquiry. Please try again.");
    }
  };

  /* =========================================
     SCROLL TO INQUIRY
  ========================================= */

  const scrollToInquiry = () => {
    document
      .getElementById("ai-inquiry-form")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
  };

  return (
    <main className="ai-tools-page">

      {/* =====================================
          HERO BANNER SECTION
      ====================================== */}

      <section className="ai-hero-banner">

        <img
          src="/"
          alt="Explore Our AI Tools"
          className="ai-hero-bg-img"
        />

        <div className="ai-hero-overlay" aria-hidden="true" />

        <div className="ai-container ai-hero-inner">

          <div className="ai-section-heading">

            <div className="ai-hero-eyebrow">
              <Sparkles size={17} />
              CURATED AI SUITE
            </div>

            <h1>
              Explore Our <span>AI Tools</span>
            </h1>

            <p>
              Everything you need to create amazing digital experiences.
            </p>

          </div>

        </div>

      </section>

      {/* =====================================
          AI TOOLS AND INQUIRY SECTION
      ====================================== */}

      <section className="ai-tools-section">

        <div className="ai-container">

          <div className="ai-tools-layout">

            {/* LEFT SIDE - AI TOOLS */}

            <div className="ai-tools-left">

              <div className="ai-category-filter">

                {categories.map((category) => (

                  <button
                    key={category}
                    type="button"
                    className={
                      activeCategory === category
                        ? "ai-filter-btn active"
                        : "ai-filter-btn"
                    }
                    onClick={() =>
                      setActiveCategory(category)
                    }
                  >
                    {category}
                  </button>

                ))}

              </div>

              {/* AI TOOLS GRID */}

              <div className="ai-tools-grid">

                {filteredTools.map((tool, index) => {

                  const ToolIcon = tool.icon;

                  return (

                    <article
                      className="ai-tool-card"
                      key={tool.name}
                      style={{
                        animationDelay: `${index * 0.04}s`,
                      }}
                    >

                      <div className="ai-tool-logo">

                        <img
                          src={tool.image}
                          alt={`${tool.name} logo`}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";

                            if (e.currentTarget.nextElementSibling) {
                              e.currentTarget.nextElementSibling.style.display =
                                "grid";
                            }
                          }}
                        />

                        <span className="ai-logo-fallback">
                          <ToolIcon size={30} />
                        </span>

                      </div>

                      <div className="ai-tool-content">

                        <div className="ai-tool-card-top">

                          <h3 className="ai-tool-name">
                            {tool.name}
                          </h3>

                          <span className="ai-tool-arrow">
                            <ArrowUpRight size={17} />
                          </span>

                        </div>

                        <div className="ai-tool-info">

                          <p>
                            {tool.description}
                          </p>

                        </div>

                      </div>

                    </article>

                  );

                })}

              </div>

            </div>

            {/* RIGHT SIDE - INQUIRY FORM */}

            <aside
              className="ai-inquiry-sidebar"
              id="ai-inquiry-form"
            >

              <div className="ai-form-top">

                <h2>
                  Have a Project <span>in Mind?</span>
                </h2>

              </div>

              <form
                className="ai-inquiry-form"
                onSubmit={handleSubmit}
              >

                {/* FULL NAME */}

                <div className="ai-form-field">

                  <label htmlFor="ai-name">
                    Full Name *
                  </label>

                  <input
                    id="ai-name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />

                </div>

                {/* EMAIL */}

                <div className="ai-form-field">

                  <label htmlFor="ai-email">
                    Email Address *
                  </label>

                  <input
                    id="ai-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />

                </div>

                {/* MOBILE */}

                <div className="ai-form-field">

                  <label htmlFor="ai-phone">
                    Mobile Number *
                  </label>

                  <input
                    id="ai-phone"
                    type="tel"
                    name="phone"
                    placeholder="Enter your mobile number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />

                </div>

                {/* COMPANY */}

                <div className="ai-form-field">

                  <label htmlFor="ai-company">
                    Company Name
                  </label>

                  <input
                    id="ai-company"
                    type="text"
                    name="company"
                    placeholder="Your company name"
                    value={formData.company}
                    onChange={handleChange}
                  />

                </div>

                {/* INTERESTED IN */}

                <div className="ai-form-field">

                  <label htmlFor="ai-service">
                    Interested In *
                  </label>

                  <select
                    id="ai-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >

                    <option value="">
                      Select AI Service
                    </option>

                    <option value="AI Course">
                      AI Course
                    </option>

                  </select>

                </div>

                {/* SUCCESS MESSAGE */}

                {submitted && (

                  <div className="ai-form-success">

                    <CheckCircle2 size={18} />

                    Thank you! Your inquiry has been submitted.

                  </div>

                )}

                {/* SUBMIT BUTTON */}

                <button
                  type="submit"
                  className="ai-submit-btn"
                >

                  Submit Inquiry

                  <Send size={17} />

                </button>

                {/* PRIVACY */}

                <div className="ai-form-privacy">

                  <CheckCircle2 size={13} />

                  Your information will be kept private.

                </div>

              </form>

              {/* CALL NOW CARD */}

              <div className="ai-form-call">

                <div className="ai-call-icon">
                  <Phone size={19} />
                </div>

                <div className="ai-call-content">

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

            </aside>

          </div>

        </div>

      </section>

      {/* =====================================
          NEW AI TOOLS CONTENT SECTION
      ====================================== */}

     <Mentors />


{/* =====================================
    PREMIUM AI INTRODUCTION SECTION
====================================== */}

<section className="ai-about-section">

  <div className="ai-container">

    <div className="ai-about-main">

      {/* LEFT CONTENT */}

      <div className="ai-about-left">

        <div className="ai-about-label">
          <span className="ai-label-line"></span>
          {pageContent.label}
        </div>

        <h2>{pageContent.heading}</h2>

        <p className="ai-about-text">{pageContent.paragraph1}</p>

        <p className="ai-about-text">{pageContent.paragraph2}</p>

        <button
          type="button"
          className="ai-about-explore"
          onClick={() => {
            document.querySelector(".ai-tools-grid")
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

      <div className="ai-about-right">

        <div className="ai-feature-panel">

          <div className="ai-panel-top">
            <div>
              <span>{pageContent.panelKicker}</span>
              <h3>{pageContent.panelTitle}</h3>
            </div>

            <div className="ai-panel-sparkle">
              <Sparkles size={24} />
            </div>
          </div>

          <div className="ai-feature-list">
            {(pageContent.highlights || []).map((item, idx) => {
              const IconComp =
                [WandSparkles, Video, ImageIcon, Sparkles][idx % 4] || Sparkles;
              return (
                <div className="ai-feature-item" key={idx}>
                  <div className="ai-feature-icon">
                    <IconComp size={21} />
                  </div>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                  <ArrowUpRight size={19} className="ai-feature-arrow" />
                </div>
              );
            })}
          </div>

          <div className="ai-panel-footer">
            <span className="ai-panel-dot"></span>
            {pageContent.panelFooter}
          </div>

        </div>

      </div>

    </div>

    {/* BOTTOM HIGHLIGHT */}

    <div className="ai-about-bottom">

      <div className="ai-about-bottom-icon">
        <Sparkles size={23} />
      </div>

      <div className="ai-about-bottom-content">
        <h3>{pageContent.bottomTitle}</h3>
        <p>{pageContent.bottomDescription}</p>
      </div>

      <button
        type="button"
        onClick={scrollToInquiry}
        className="ai-about-contact-btn"
      >
        {pageContent.bottomButtonText}
        <ArrowUpRight size={18} />
      </button>

    </div>

  </div>

</section>


      {/* =====================================
          BOTTOM CTA SECTION
      ====================================== */}

      <section className="ai-bottom-cta">

        <div className="ai-container">

          <div className="ai-bottom-content">

            <div>

              <span>
                <Sparkles size={14} />
                YOUR IDEAS. OUR TECHNOLOGY.
              </span>

              <h2>
                Ready to Create Something Extraordinary?
              </h2>

              <p>
                Let's discuss your next AI-powered creative project.
              </p>

            </div>

            <div className="ai-bottom-buttons">

              <button
                type="button"
                className="ai-primary-btn"
                onClick={scrollToInquiry}
              >
                Send an Inquiry
                <ArrowRight size={17} />
              </button>

              <a
                href="tel:+910000000000"
                className="ai-call-btn"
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
