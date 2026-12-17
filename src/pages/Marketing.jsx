
import { useEffect, useState } from "react";

import {
  ArrowRight,
  Phone,
  Send,
  CheckCircle2,
  Sparkles,
  GraduationCap,
} from "lucide-react";

import {
  getCourseCards,
  getCoursePageContent,
  resolveMediaUrl,
  submitPageInquiry,
} from "../lib/api";
import { DEFAULT_CONTENT_BY_PAGE } from "../data/coursePageDefaults";
import "./Marketing.css";
import Mentors from "./Mentors";

/* =========================================
   MARKETING COURSES
========================================= */

const marketingCourses = [
  {
    id: 1,
    title: "Digital Marketing",
    description:
      "Learn complete digital marketing strategies to grow businesses online.",
    duration: "3 Months",
    level: "Beginner to Advanced",
    image: "/Marketing/overview.gif",
  },


  {
    id: 2,
    title: "SEO Training",
    description:
      "Learn how to rank websites on Google with practical SEO techniques.",
    duration: "2 Months",
    level: "Beginner",
    image: "/Marketing/searchengine.gif",
  },
  {
    id: 3,
    title: "Social Media Marketing",
    description:
      "Master Instagram, Facebook and social media growth strategies.",
    duration: "2 Months",
    level: "Beginner to Advanced",
    image: "/Marketing/socialicon.png",
  },
  {
    id: 4,
    title: "Google Ads & PPC",
    description:
      "Learn Google Ads, campaign management and paid advertising.",
    duration: "2 Months",
    level: "Intermediate",
    image: "/Marketing/overview.gif",
  },
  {
    id: 5,
    title: "Content Marketing",
    description:
      "Create engaging content and build a strong digital presence.",
    duration: "2 Months",
    level: "Beginner",
    image: "/Marketing/content.gif",
  },
  {
    id: 6,
    title: "Email Marketing",
    description:
      "Learn email campaigns, automation and customer engagement.",
    duration: "1 Month",
    level: "Beginner",
    image: "/Marketing/emailmarketing.gif",
  },
  {
    id: 7,
    title: "Affiliate Marketing",
    description:
      "Discover affiliate strategies and learn how to build online income.",
    duration: "2 Months",
    level: "Beginner",
    image: "/Marketing/affiliate.gif",
  },
  {
    id: 8,
    title: "Business Strategy",
    description:
      "Learn branding, audience targeting and business positioning.",
    duration: "2 Months",
    level: "Intermediate",
    image: "/Marketing/business.png",
  },
  {
    id: 9,
    title: "Performance Marketing",
    description:
      "Understand marketing analytics, conversions and campaign optimization.",
    duration: "3 Months",
    level: "Advanced",
    image: "/Marketing/performance.png",
  },
];

/* =========================================
   MAIN COMPONENT
========================================= */

export default function Marketing() {
  const [customCourses, setCustomCourses] = useState([]);
  const [pageContent, setPageContent] = useState(
    DEFAULT_CONTENT_BY_PAGE["digital-marketing"]
  );
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let active = true;
    getCourseCards("digital-marketing")
      .then((list) => {
        if (active && Array.isArray(list)) {
          setCustomCourses(
            list.map((c) => ({
              id: c._id,
              title: c.title,
              description: c.description,
              image: c.iconImage
                ? resolveMediaUrl(c.iconImage)
                : "/Marketing/overview.gif",
            }))
          );
        }
      })
      .catch(() => {});

    getCoursePageContent("digital-marketing")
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

  const allMarketingCourses =
    customCourses.length > 0 ? customCourses : marketingCourses;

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

  /* SCROLL TO INQUIRY */

  const scrollToInquiry = () => {
    document
      .getElementById("marketing-inquiry-form")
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
        pageKey: "digital-marketing",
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
    <main className="marketing-page">

      {/* =====================================
          HERO BANNER SECTION
      ====================================== */}

      <section className="marketing-hero-banner">
        <img
          src="/"
          alt="Explore Our Marketing Courses"
          className="marketing-hero-bg-img"
        />
        <div className="marketing-hero-overlay" aria-hidden="true" />
        <div className="marketing-container marketing-hero-inner">
          <div className="marketing-section-heading">
            <div className="marketing-eyebrow">
              <GraduationCap size={19} />
              OUR PROFESSIONAL COURSES
            </div>
            <h1>
              Explore Our <span>Marketing Courses</span>
            </h1>
            <p>
              Discover professional marketing courses designed to build your
              skills and grow your digital career.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================
          COURSES AND INQUIRY SECTION
      ====================================== */}

      <section className="marketing-main-section">

        <div className="marketing-container">

          <div className="marketing-layout">

            {/* =================================
                LEFT SIDE COURSES
            ================================== */}

            <div className="marketing-courses-left">

              {/* =================================
                  COURSE GRID
              ================================== */}

              <div className="marketing-courses-grid">

                {allMarketingCourses.map((course) => (

                  <article
                    className="marketing-course-card"
                    key={course.id}
                  >

                    {/* LEFT COURSE IMAGE */}

                    <div className="marketing-course-icon">

                      <img
                        src={course.image}
                        alt={`${course.title} icon`}
                        loading="lazy"
                      />

                    </div>

                    {/* RIGHT COURSE CONTENT */}

                    <div className="marketing-course-content">

                      <div className="marketing-course-title">

                        <h3>{course.title}</h3>

                      </div>

                      <p className="marketing-course-description">
                        {course.description}
                      </p>

                    </div>

                  </article>

                ))}

              </div>

              {/* COURSE NOTE */}

              <div className="marketing-course-note">

                <div className="marketing-note-icon">
                  <Sparkles size={21} />
                </div>

                <div>

                  <strong>
                    Find the Right Course for Your Goals
                  </strong>

                  <p>
                    Contact our team to learn more about
                    course details and enrollment.
                  </p>

                </div>

              </div>

            </div>

            {/* =================================
                RIGHT SIDE STICKY FORM
            ================================== */}

            <aside className="marketing-form-column">

              <div
                className="marketing-inquiry-sidebar"
                id="marketing-inquiry-form"
              >

                {/* FORM HEADER */}

                <div className="marketing-form-header">

                  <h2>
                    Have a Course
                    <span> in Mind?</span>
                  </h2>

                </div>

                {/* INQUIRY FORM */}

                <form
                  className="marketing-inquiry-form"
                  onSubmit={handleSubmit}
                >

                  {/* FULL NAME */}

                  <div className="marketing-form-field">

                    <label htmlFor="marketing-name">
                      Full Name *
                    </label>

                    <input
                      id="marketing-name"
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  {/* MOBILE NUMBER */}

                  <div className="marketing-form-field">

                    <label htmlFor="marketing-phone">
                      Mobile Number *
                    </label>

                    <input
                      id="marketing-phone"
                      type="tel"
                      name="phone"
                      placeholder="Enter your mobile number"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  {/* COURSE */}

                  <div className="marketing-form-field">

                    <label htmlFor="marketing-course">
                      Interested In *
                    </label>

                    <select
                      id="marketing-course"
                      name="course"
                      value={formData.course}
                      onChange={handleChange}
                      required
                    >

                      <option value="">
                        Select Marketing Course
                      </option>

                      {/* {marketingCourses.map((course) => (

                        <option
                          key={course.id}
                          value={course.title}
                        >
                          {course.title}
                        </option>

                      ))} */}

                      <option value="Digital Marketing">
                        Digital Marketing 
                      </option>
                      <option value="Digital Marketing with Ai">
                        Digital Marketing with Ai
                      </option>

                    </select>

                  </div>

                  {/* MESSAGE */}

                  <div className="marketing-form-field">

                    <label htmlFor="marketing-message">
                      Message*
                    </label>

                    <textarea
                      id="marketing-message"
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

                    <div className="marketing-form-success">

                      <CheckCircle2 size={19} />

                      <span>
                        Thank you! Your inquiry has been submitted.
                      </span>

                    </div>

                  )}

                  {/* SUBMIT BUTTON */}

                  <button
                    type="submit"
                    className="marketing-submit-btn"
                  >
                    Submit Inquiry
                    <Send size={17} />
                  </button>

                  {/* PRIVACY */}

                  <div className="marketing-form-privacy">

                    <CheckCircle2 size={14} />

                    Your information will be kept private.

                  </div>

                </form>

                {/* CALL NOW */}

                <div className="marketing-form-call">

                  <div className="marketing-call-content">

                    <span>
                      NEED HELP CHOOSING A COURSE?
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





{/* New Section  */}

<Mentors />

{/* =====================================
    PREMIUM DIGITAL MARKETING INTRO SECTION
====================================== */}

<section className="marketing-about-section">

  <div className="marketing-container">

    <div className="marketing-about-main">

      {/* LEFT CONTENT */}

      <div className="marketing-about-left">

        <div className="marketing-about-label">
          <span className="marketing-label-line"></span>
          {pageContent.label}
        </div>

        <h2>{pageContent.heading}</h2>

        <p className="marketing-about-text">{pageContent.paragraph1}</p>

        <p className="marketing-about-text">{pageContent.paragraph2}</p>

        <button
          type="button"
          className="marketing-about-explore"
          onClick={() => {
            document.querySelector(".marketing-courses-grid")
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

      <div className="marketing-about-right">

        <div className="marketing-feature-panel">

          <div className="marketing-panel-top">

            <div>
              <span>{pageContent.panelKicker}</span>
              <h3>{pageContent.panelTitle}</h3>
            </div>

            <div className="marketing-panel-sparkle">
              <GraduationCap size={25} />
            </div>

          </div>

          <div className="marketing-feature-list">
            {(pageContent.highlights || []).map((item, idx) => {
              const IconComp =
                [Sparkles, GraduationCap, Send, CheckCircle2][idx % 4] ||
                Sparkles;
              return (
                <div className="marketing-feature-item" key={idx}>
                  <div className="marketing-feature-icon">
                    <IconComp size={21} />
                  </div>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                  <ArrowRight size={18} className="marketing-feature-arrow" />
                </div>
              );
            })}
          </div>

          <div className="marketing-panel-footer">
            <span className="marketing-panel-dot"></span>
            {pageContent.panelFooter}
          </div>

        </div>

      </div>

    </div>

    {/* BOTTOM HIGHLIGHT STRIP */}

    <div className="marketing-about-bottom">

      <div className="marketing-about-bottom-icon">
        <Sparkles size={23} />
      </div>

      <div className="marketing-about-bottom-content">

        <h3>{pageContent.bottomTitle}</h3>

        <p>{pageContent.bottomDescription}</p>

      </div>

      <button
        type="button"
        onClick={scrollToInquiry}
        className="marketing-about-contact-btn"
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

      <section className="marketing-bottom-cta">

        <div className="marketing-container">

          <div className="marketing-bottom-content">

            <div>

              <span>
                <Sparkles size={16} />
                LEARN. GROW. ACHIEVE.
              </span>

              <h2>
                Ready to Build Your Digital Marketing Career?
              </h2>

              <p>
                Connect with our team and discover
                the right learning opportunity.
              </p>

            </div>

            <div className="marketing-bottom-buttons">

              <button
                type="button"
                className="marketing-primary-btn"
                onClick={scrollToInquiry}
              >
                Enquire Now
                <ArrowRight size={17} />
              </button>

              <a
                href="tel:+910000000000"
                className="marketing-call-btn"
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
