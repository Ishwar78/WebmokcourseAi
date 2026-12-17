
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Sparkles,
  Volume2,
  VolumeX,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Palette,
  Zap,
  Target,
  Star,
  Plus,
  Minus,
  Phone,
  X
} from "lucide-react";

import "./Home.css";
import Mentors from "./Mentors";

import FeaturedBlogs from "./FeaturedBlogs.jsx";
import {
  getHeroVideo,
  getFaqs,
  getTestimonials,
  getScrollVideos,
  getContactDetails,
  getOfferedCourses,
  submitGeneralInquiry,
  resolveMediaUrl,
} from "../lib/api";

const DEFAULT_PHONE_HREF = "tel:+919876543210";
const DEFAULT_HERO_VIDEO = "/Feature_3_720p.mp4";

const offeredCourses = [
  {
    title: "Digital Marketing",
    description:
      "Master SEO, performance marketing, social media growth, Google Ads, and conversion strategy with hands-on live campaigns and real analytics.",
    video: "/digital-marketing.mp4",
    fallbackVideo: "/feature_1.mp4"
  },
  {
    title: "Web Development",
    description:
      "Build fast, responsive websites and full-stack web applications using HTML, CSS, JavaScript, React, and modern backend workflows.",
    video: "/web-development.mp4",
    fallbackVideo: "/Feature_2_720p.mp4"
  },
  {
    title: "AI Course",
    description:
      "Learn practical AI tools, prompt engineering, AI video and image generation, and automation workflows to supercharge creative and business productivity.",
    video: "/ai-course.mp4",
    fallbackVideo: "/Feature_3_720p.mp4"
  },
  {
    title: "Graphic Design",
    description:
      "Create standout brand identities, social media creatives, UI layouts, and print visuals using industry-standard design principles and tools.",
    video: "/graphic-design.mp4",
    fallbackVideo: "/usecase_4_720p.mp4"
  },
  {
    title: "Video Editing Course",
    description:
      "Edit cinematic reels, YouTube videos, commercial ads, and motion graphics with clean storytelling, color grading, and sound design.",
    video: "/video-editing.mp4",
    fallbackVideo: "/Feature_3_720p.mp4"
  }
];

const cards = [
  { video: "/feature_1.mp4" },
  { video: "/Feature_2_720p.mp4" },
  { video: "/Feature_3_720p.mp4" },
  { video: "/usecase_4_720p.mp4" }
];

const showcaseSlides = [
  {
    video: "/feature_1.mp4",
    title: "Longer Text-to-Video Generation",
    description:
      "Write a scene and Seedance 2.5 generates a complete 30-second clip at 24 fps and up to 4K resolution, with much better prompt adherence compared to previous version. Characters, lighting, and motion stay consistent from the first frame to the last, with no stitching required.",
    cta: "Try it Now",
    href: "/features"
  },
  {
    video: "/Feature_2_720p.mp4",
    title: "Reference-Led Visual Consistency",
    description:
      "Guide characters, products, and visual style across every shot. Direct camera movement and atmosphere while keeping key subjects recognizable from opening frame to finale.",
    cta: "Try it Now",
    href: "/features"
  },
  {
    video: "/Feature_3_720p.mp4",
    title: "Cinematic Motion & Creative Control",
    description:
      "Shape lighting, pacing, and transitions using natural-language prompts. Move effortlessly from a rough concept to a polished visual draft in seconds.",
    cta: "Try it Now",
    href: "/features"
  },
  {
    video: "/usecase_4_720p.mp4",
    title: "Built for Creators & Brand Teams",
    description:
      "Turn product ideas, storyboards, and campaign concepts into ready-to-share video drafts without complex timelines or heavy editing workflows.",
    cta: "Try it Now",
    href: "/features"
  }
];

/* WRITTEN CUSTOMER REVIEWS */

const testimonials = [
  {
    quote:
      "It gives our team a fast way to explore creative directions before production. The results help us communicate ideas clearly.",
    name: "Maya R.",
    role: "Creative Director"
  },
  {
    quote:
      "The image references make it easier to keep a visual idea consistent. We can test concepts without slowing down the team.",
    name: "Daniel K.",
    role: "Independent Filmmaker"
  },
  {
    quote:
      "A useful addition to our content workflow. We can move from a rough idea to a visual draft in just a few steps.",
    name: "Aarav S.",
    role: "Brand Strategist"
  }
];

/* TIPS CAROUSEL DATA */

const tips = [
  {
    // icon: <Zap size={34} />,
    title: "Use region editing for fixes",
    description:
      "When one element is wrong, use region editing rather than regenerating the full clip. Full regeneration risks losing the elements that were already correct. Region editing targets the specific area and leaves everything else intact."
  },
  {
    // icon: <Palette size={34} />,
    title: "Mix your reference types",
    description:
      "Combine character images, a style video clip, and an audio file in one generation. Each reference type controls a different dimension of the output, and combining them gives you greater creative control."
  },
  {
    // icon: <Target size={34} />,
    title: "Structure your prompt in beats",
    description:
      "Break a 30-second prompt into three parts: scene setup, action or product reveal, and a closing frame. Structured scene architecture helps create more consistent results."
  },
  {
    // icon: <Sparkles size={34} />,
    title: "Keep characters consistent",
    description:
      "Use clear reference images and detailed character descriptions to maintain consistent appearance, clothing and visual identity throughout your generated videos."
  },
  {
    // icon: <Palette size={34} />,
    title: "Describe your visual style",
    description:
      "Mention lighting, camera angles, atmosphere and color tones in your prompt to get a more polished and cinematic output."
  }
];

/* FAQ DATA */

const faqs = [
  [
    "What is Seedance 2.5?",
    "Seedance Studio is an AI video creation experience that helps creators turn text prompts and image references into expressive video content."
  ],
  [
    "How is Seedance 2.5 different from Seedance 2.0?",
    "Seedance 2.5 focuses on improved prompt adherence, longer video generation and better consistency across scenes."
  ],
  [
    "What generation modes does Seedance 2.5 support?",
    "You can create videos using text prompts and image references. Available modes depend on the tools and features enabled in your account."
  ],
  [
    "How does Seedance 2.5 handle audio?",
    "Audio support depends on the selected generation workflow and available features. You can use supported audio references to guide your creative output."
  ],
  [
    "What aspect ratios does Seedance 2.5 support?",
    "Supported aspect ratios depend on the selected generation settings. Choose the format that best suits your intended platform."
  ],
  [
    "What resolution does Seedance 2.5 support on OpenArt?",
    "Available output resolutions depend on the platform, model settings and your account plan."
  ],
  [
    "Does Seedance 2.5 provide multiple input modes?",
    "Yes. Supported workflows can use text prompts and visual references to guide the generated video."
  ],
  [
    "Why won't my 4K video play?",
    "Some devices and browsers may not support every video codec. Try a supported browser, check your internet connection and verify that your device can play the selected format."
  ]
];

const getInitials = (name, fallbackTitle) => {
  const text = (name || fallbackTitle || "U").trim();
  const parts = text.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return text.slice(0, 2).toUpperCase();
};

export default function Home() {
  const [openFaq, setOpenFaq] = useState(-1);

  const [activeSlide, setActiveSlide] = useState(0);

  const [showcasePaused, setShowcasePaused] = useState(false);

  const [showcaseMuted, setShowcaseMuted] = useState(true);

  const [activeTip, setActiveTip] = useState(1);

  const [inquiry, setInquiry] = useState({
    name: "",
    mobile: "",
    email: "",
    interest: "",
    message: ""
  });

  const [isMuted, setIsMuted] = useState(true);

  const [courseMuted, setCourseMuted] = useState(() =>
    offeredCourses.map(() => true)
  );

  const [submitted, setSubmitted] = useState(false);

  const [popupOpen, setPopupOpen] = useState(false);

  const [popupSubmitted, setPopupSubmitted] = useState(false);

  const [popupForm, setPopupForm] = useState({
    name: "",
    mobile: "",
    email: "",
    subject: "",
    message: ""
  });

  const [heroVideoSrc, setHeroVideoSrc] = useState(DEFAULT_HERO_VIDEO);
  const [faqItems, setFaqItems] = useState(faqs);
  const [showcaseItems, setShowcaseItems] = useState(showcaseSlides);
  const [writtenItems, setWrittenItems] = useState(tips);
  const [scrollCards, setScrollCards] = useState(cards);
  const [offeredCourseList, setOfferedCourseList] = useState(offeredCourses);
  const [phoneHref, setPhoneHref] = useState(DEFAULT_PHONE_HREF);

  const videoRef = useRef(null);
  const courseRowRefs = useRef([]);
  const courseVideoRefs = useRef([]);

  useEffect(() => {
    let active = true;
    getHeroVideo()
      .then((video) => {
        if (active && video?.url) {
          setHeroVideoSrc(resolveMediaUrl(video.url));
        }
      })
      .catch(() => {
        // Fallback to default local hero video
      });

    getFaqs()
      .then((list) => {
        if (active && Array.isArray(list) && list.length > 0) {
          setFaqItems(list.map((item) => [item.question, item.answer]));
        }
      })
      .catch(() => {
        // Fallback to default FAQs
      });

    getTestimonials()
      .then(({ videoTestimonials, writtenTestimonials }) => {
        if (!active) return;
        if (Array.isArray(videoTestimonials) && videoTestimonials.length > 0) {
          setShowcaseItems(
            videoTestimonials.map((v) => ({
              video: resolveMediaUrl(v.videoUrl),
              title: v.title,
              description: v.description,
            }))
          );
          setActiveSlide(0);
        }
        if (
          Array.isArray(writtenTestimonials) &&
          writtenTestimonials.length > 0
        ) {
          setWrittenItems(
            writtenTestimonials.map((w) => ({
              name: w.name,
              title: w.title,
              description: w.description,
            }))
          );
          setActiveTip(0);
        }
      })
      .catch(() => {
        // Fallback to default testimonials
      });

    getScrollVideos()
      .then((list) => {
        if (active && Array.isArray(list) && list.length > 0) {
          setScrollCards(
            list.map((v) => ({
              video: resolveMediaUrl(v.videoUrl),
            }))
          );
        }
      })
      .catch(() => {
        // Fallback to default scroll cards
      });

    getContactDetails()
      .then((details) => {
        if (active && details?.phoneLink) {
          setPhoneHref(`tel:${details.phoneLink}`);
        }
      })
      .catch(() => {});

    getOfferedCourses()
      .then((list) => {
        if (active && Array.isArray(list) && list.length > 0) {
          setOfferedCourseList(
            list.map((c) => ({
              title: c.title,
              description: c.description,
              video: resolveMediaUrl(c.videoUrl),
              fallbackVideo: "/Feature_3_720p.mp4",
            }))
          );
          setCourseMuted(list.map(() => true));
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const rows = courseRowRefs.current.slice(0, offeredCourseList.length);
    if (!rows.length || typeof IntersectionObserver === "undefined") return;

    const ratios = new Array(offeredCourseList.length).fill(0);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.dataset.courseIndex);
          if (!Number.isNaN(idx)) {
            ratios[idx] = entry.isIntersecting ? entry.intersectionRatio : 0;
          }
        });

        let bestIdx = -1;
        let bestRatio = 0.35;
        for (let i = 0; i < ratios.length; i += 1) {
          if (ratios[i] > bestRatio) {
            bestRatio = ratios[i];
            bestIdx = i;
          }
        }

        courseVideoRefs.current.forEach((vid, i) => {
          if (!vid) return;
          if (i === bestIdx) {
            vid.play().catch(() => {});
          } else {
            vid.pause();
          }
        });
      },
      {
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    rows.forEach((row) => {
      if (row) observer.observe(row);
    });

    return () => {
      observer.disconnect();
    };
  }, [offeredCourseList]);

  useEffect(() => {
    if (!popupOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setPopupOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [popupOpen]);

  const openInquiryPopup = () => {
    setPopupSubmitted(false);
    setPopupOpen(true);
  };

  const handlePopupSubmit = async (e) => {
    e.preventDefault();
    try {
      await submitGeneralInquiry({
        source: "home-popup",
        name: popupForm.name,
        mobile: popupForm.mobile,
        email: popupForm.email,
        subject: popupForm.subject,
        message: popupForm.message,
      });
      setPopupSubmitted(true);
      setPopupForm({ name: "", mobile: "", email: "", subject: "", message: "" });
    } catch (error) {
      alert(error.message || "Failed to submit inquiry. Please try again.");
    }
  };

  /* SHOWCASE AUTO SLIDER */

  useEffect(() => {
    if (showcasePaused || showcaseItems.length <= 1) return;

    const timer = setInterval(() => {
      setActiveSlide(
        (prev) => (prev + 1) % showcaseItems.length
      );
    }, 5000);

    return () => clearInterval(timer);
  }, [showcasePaused, showcaseItems.length]);

  /* HERO VIDEO MUTE */

  const toggleMute = () => {
    setIsMuted((prev) => {
      const next = !prev;

      if (videoRef.current) {
        videoRef.current.muted = next;
      }

      return next;
    });
  };

  /* INQUIRY FORM */

  const handleInquirySubmit = async (e) => {
    e.preventDefault();

    try {
      await submitGeneralInquiry({
        source: "home-hero",
        name: inquiry.name,
        mobile: inquiry.mobile,
        email: inquiry.email,
        subject: inquiry.interest,
        message: inquiry.message,
      });

      setSubmitted(true);

      setInquiry({
        name: "",
        mobile: "",
        email: "",
        interest: "",
        message: ""
      });
    } catch (error) {
      alert(error.message || "Failed to submit inquiry. Please try again.");
    }
  };

  /* TIPS CAROUSEL NAVIGATION */

  const handlePrevTip = () => {
    setActiveTip(
      (prev) => (prev - 1 + writtenItems.length) % writtenItems.length
    );
  };

  const handleNextTip = () => {
    setActiveTip(
      (prev) => (prev + 1) % writtenItems.length
    );
  };

  return (
    <div className="home-page">

      {/* =====================================
          HERO SECTION - EXISTING DESIGN
      ====================================== */}

      <section className="home-hero">

        <div className="hero-layout">

          <form
            className="hero-generator-panel"
            onSubmit={handleInquirySubmit}
          >

            <div className="model-card">

              <div className="inquiry-badge" aria-hidden="true">
                <Sparkles size={18} />
              </div>

              <div className="model-meta">
                <strong className="model-name">
                  Let&apos;s create something
                </strong>

                <span className="model-label">
                  {/* Tell us what you&apos;re looking to make. */}
                </span>
              </div>

            </div>

            <div className="inquiry-fields">

              <label className="inquiry-field">
                <span>Your name</span>

                <input
                  required
                  type="text"
                  placeholder="Enter your name"
                  value={inquiry.name}
                  onChange={(e) => {
                    setInquiry({
                      ...inquiry,
                      name: e.target.value
                    });

                    if (submitted) setSubmitted(false);
                  }}
                />
              </label>

              <label className="inquiry-field">
                <span>Mobile No</span>

                <input
                  required
                  type="tel"
                  placeholder="Enter your mobile number"
                  value={inquiry.mobile}
                  onChange={(e) => {
                    setInquiry({
                      ...inquiry,
                      mobile: e.target.value
                    });

                    if (submitted) setSubmitted(false);
                  }}
                />
              </label>

              <label className="inquiry-field">
                <span> Email</span>

                <input
                  required
                  type="email"
                  placeholder="name@company.com"
                  value={inquiry.email}
                  onChange={(e) => {
                    setInquiry({
                      ...inquiry,
                      email: e.target.value
                    });

                    if (submitted) setSubmitted(false);
                  }}
                />
              </label>

              <label className="inquiry-field">
                <span>What are you interested in?</span>

                <select
                  required
                  value={inquiry.interest}
                  onChange={(e) => {
                    setInquiry({
                      ...inquiry,
                      interest: e.target.value
                    });

                    if (submitted) setSubmitted(false);
                  }}
                >
                  <option value="" disabled>
                    Select an option
                  </option>

                  <option value="AI Course">
                    AI Course
                  </option>

                  <option value="Digital Marketing ">
                    Digital Marketing
                  </option>

                  <option value="Web Development">
                    Web Development
                  </option>

                  <option value="Graphic Designing">
                    Graphic Designing
                  </option>

                  <option value="Video Editing">
                    Video Editing
                  </option>
                  
                </select>
              </label>

              <label className="inquiry-field inquiry-field-grow">
                <span>Tell us a little more</span>

                <textarea
                  rows={3}
                  placeholder="Share your project or question..."
                  value={inquiry.message}
                  onChange={(e) => {
                    setInquiry({
                      ...inquiry,
                      message: e.target.value
                    });

                    if (submitted) setSubmitted(false);
                  }}
                />
              </label>

            </div>

            {submitted && (
              <div className="generator-status">
                <CheckCircle2 size={14} />
                Thank you! Your inquiry has been submitted.
              </div>
            )}

            <button className="generate-btn" type="submit">
              Send Inquiry <ArrowRight size={16} />
            </button>

          </form>

          <div className="hero-video-panel">

            <div className="hero-video-frame">

              <video
                ref={videoRef}
                key={heroVideoSrc}
                src={heroVideoSrc}
                autoPlay
                muted={isMuted}
                loop
                playsInline
              />

              <button
                type="button"
                className="video-mute-btn"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute video" : "Mute video"}
              >
                {isMuted ? (
                  <VolumeX size={17} />
                ) : (
                  <Volume2 size={17} />
                )}
              </button>

            </div>

          </div>

        </div>

      

      </section>


      {/* =====================================
          EXPLORE VIDEOS - EXISTING DESIGN
      ====================================== */}

      <section className="course-section" id="course-videos">

        <div className="section-heading section-heading-centered">

          <div>
            <span className="section-kicker">
              EXPLORE WHAT'S POSSIBLE
            </span>

            <h2>
              One idea. <span>Endless directions.</span>
            </h2>
          </div>

          <p>
            Explore a few ways creators are using AI video
            to bring their imagination to the screen.
          </p>

        </div>

        <div className="course-marquee">

          <div className="course-track">

            {[...scrollCards, ...scrollCards].map((card, index) => (
              <article className="course-card" key={index}>

                <div className="course-video">
                  <video
                    src={card.video}
                    muted
                    autoPlay
                    loop
                    playsInline
                  />
                </div>

              </article>
            ))}

          </div>

        </div>

        <div className="cta-action-row">
          <a className="cta-call-btn" href={phoneHref}>
            <Phone size={16} /> Call Now
          </a>
          <button
            type="button"
            className="cta-inquiry-btn"
            onClick={openInquiryPopup}
          >
            Inquiry Now <ArrowRight size={16} />
          </button>
        </div>

      </section>


      {/* =====================================
          OFFERED COURSES SECTION
      ====================================== */}

      <section className="offered-courses-section" id="offered-courses">

        <div className="section-heading section-heading-centered">
          <div>
            <span className="section-kicker">OFFERED COURSES</span>
            <h2>
              Learn skills that <span>shape your career.</span>
            </h2>
          </div>

          <p>
            Explore industry-focused programs with practical projects,
            mentorship, and real-world workflows.
          </p>
        </div>

        <div className="offered-courses-list">
          {offeredCourseList.map((course, index) => {
            const isReversed = index % 2 === 1;
            const muted = courseMuted[index];

            return (
              <article
                key={course.title}
                ref={(el) => {
                  courseRowRefs.current[index] = el;
                }}
                data-course-index={index}
                className={`offered-course-row ${
                  isReversed ? "offered-course-row-reverse" : ""
                }`}
              >
                <div className="offered-course-media">
                  <video
                    ref={(el) => {
                      courseVideoRefs.current[index] = el;
                    }}
                    src={course.video}
                    muted={muted}
                    loop
                    playsInline
                    preload="metadata"
                    onError={(e) => {
                      if (e.currentTarget.dataset.fallbackApplied) return;
                      e.currentTarget.dataset.fallbackApplied = "true";
                      e.currentTarget.src = course.fallbackVideo;
                    }}
                  />
                  <button
                    type="button"
                    className="video-mute-btn"
                    onClick={() =>
                      setCourseMuted((prev) =>
                        prev.map((m, i) => (i === index ? !m : m))
                      )
                    }
                    aria-label={muted ? "Unmute video" : "Mute video"}
                  >
                    {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
                  </button>
                </div>

                <div className="offered-course-content">
                  <h3>{course.title}</h3>
                  <p>{course.description}</p>
                  <div className="cta-action-row cta-action-row-left">
                    <a className="cta-call-btn" href={phoneHref}>
                      <Phone size={16} /> Call Now
                    </a>
                    <button
                      type="button"
                      className="cta-inquiry-btn"
                      onClick={openInquiryPopup}
                    >
                      Inquiry Now <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

      </section>


      {/* =====================================
          SHOWCASE SECTION - EXISTING DESIGN
      ====================================== */}

      <section
        className="feature-story"
        id="showcase"
        onMouseEnter={() => setShowcasePaused(true)}
        onMouseLeave={() => setShowcasePaused(false)}
      >

        <div className="section-heading section-heading-centered">
          <div>
            <span className="section-kicker">CREATOR STORIES</span>
            <h2>
              Video <span>Testimonial</span>
            </h2>
          </div>

          <p>
            Hear directly from creators, teams, and students transforming
            their ideas into reality.
          </p>
        </div>

        <div className="showcase-viewport">

          <div
            className="showcase-track"
            style={{
              transform: `translateX(-${activeSlide * 100}%)`
            }}
          >

            {showcaseItems.map((slide, index) => (
              <div className="showcase-slide" key={index}>

                <div className="showcase-video-wrap">

                  <video
                    src={slide.video}
                    autoPlay
                    muted={showcaseMuted}
                    loop
                    playsInline
                  />

                  <button
                    type="button"
                    className="video-mute-btn"
                    onClick={() =>
                      setShowcaseMuted((prev) => !prev)
                    }
                    aria-label={
                      showcaseMuted ? "Unmute video" : "Mute video"
                    }
                  >
                    {showcaseMuted ? (
                      <VolumeX size={17} />
                    ) : (
                      <Volume2 size={17} />
                    )}
                  </button>

                </div>

                <div className="showcase-content">

                  <h2>{slide.title}</h2>

                  <p>{slide.description}</p>

                  <div className="cta-action-row cta-action-row-left">
                    <a className="cta-call-btn" href={phoneHref}>
                      <Phone size={16} /> Call Now
                    </a>
                    <button
                      type="button"
                      className="cta-inquiry-btn"
                      onClick={openInquiryPopup}
                    >
                      Inquiry Now <ArrowRight size={16} />
                    </button>
                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

        <div className="showcase-dots" aria-label="Showcase slides">

          {showcaseItems.map((_, index) => (
            <button
              key={index}
              type="button"
              className={`showcase-dot ${
                activeSlide === index ? "active" : ""
              }`}
              onClick={() => setActiveSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}

        </div>

      </section>




<Mentors />






      {/* =====================================
          TIPS FOR BEST RESULTS - NEW SECTION
      ====================================== */}

      <section className="tips-section" id="tips">

        <div className="tips-heading">

          <span className="section-kicker">
           
          </span>

          <h2> Testimonials</h2>

          <p>
            Follow these simple tips to get more creative
            and consistent results with AI video generation.
          </p>

        </div>

        <div className="tips-carousel">

          <button
            className="tips-arrow tips-arrow-left"
            type="button"
            onClick={handlePrevTip}
            aria-label="Previous tip"
          >
            <ChevronLeft size={25} />
          </button>

          <div className="tips-cards">

            {[-1, 0, 1].map((offset) => {

              const index =
                (activeTip + offset + writtenItems.length) % writtenItems.length;

              const tip = writtenItems[index];

              return (
                <article
                  key={`${index}-${tip.title}`}
                  className={`tip-card ${
                    offset === 0
                      ? "tip-card-active"
                      : offset === -1
                      ? "tip-card-left"
                      : "tip-card-right"
                  }`}
                >
                  <div className="tip-card-header">
                    <div className="tip-avatar">
                      {getInitials(tip.name, tip.title)}
                    </div>
                    <div className="tip-user-meta">
                      <h3>{tip.name || tip.title}</h3>
                      {tip.name && (
                        <span className="tip-role">{tip.title}</span>
                      )}
                    </div>
                  </div>

                  <div className="tip-stars" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star
                        key={star}
                        size={16}
                        fill="#fbbf24"
                        color="#fbbf24"
                      />
                    ))}
                  </div>

                  <div className="tip-divider" />

                  <div className="tip-quote-row">
                    <span className="tip-quote-mark" aria-hidden="true">
                      “
                    </span>
                    <p>{tip.description}”</p>
                  </div>
                </article>
              );

            })}

          </div>

          <button
            className="tips-arrow tips-arrow-right"
            type="button"
            onClick={handleNextTip}
            aria-label="Next tip"
          >
            <ChevronRight size={25} />
          </button>

        </div>

        <div className="tips-pagination">

          {writtenItems.map((_, index) => (
            <button
              key={index}
              type="button"
              className={`tips-dot ${
                activeTip === index ? "active" : ""
              }`}
              onClick={() => setActiveTip(index)}
              aria-label={`Show tip ${index + 1}`}
            />
          ))}

        </div>

      </section>


      


      {/* =====================================
          FREQUENTLY ASKED QUESTIONS - NEW
      ====================================== */}

      <section className="faq-section" id="faq">

        <div className="faq-heading">

          <span className="section-kicker">
            GOT QUESTIONS?
          </span>

          <h2>
            Frequently Asked <span>Questions</span>
          </h2>

          <p>
            Find answers to common questions about Seedance
            Studio and start creating with confidence.
          </p>

        </div>

        <div className="faq-grid">

          {faqItems.map(([question, answer], index) => (

            <article
              className={`faq-item ${
                openFaq === index ? "faq-open" : ""
              }`}
              key={question}
            >

              <button
                type="button"
                className="faq-question"
                onClick={() =>
                  setOpenFaq(
                    openFaq === index ? -1 : index
                  )
                }
                aria-expanded={openFaq === index}
              >

                <span className="faq-plus">
                  {openFaq === index ? (
                    <Minus size={19} />
                  ) : (
                    <Plus size={19} />
                  )}
                </span>

                <span className="faq-question-text">
                  {question}
                </span>

              </button>

              <div
                className={`faq-answer ${
                  openFaq === index ? "faq-answer-visible" : ""
                }`}
              >
                <p>{answer}</p>
              </div>

            </article>

          ))}

        </div>

      </section>
<FeaturedBlogs />
      {popupOpen && (
        <div
          className="inquiry-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-modal-title"
          onClick={() => setPopupOpen(false)}
        >
          <div
            className="inquiry-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="inquiry-modal-header">
              <div>
                <h3 id="inquiry-modal-title">Inquiry Now</h3>
                <p>Share your details and our team will reach out shortly.</p>
              </div>
              <button
                type="button"
                className="inquiry-modal-close"
                onClick={() => setPopupOpen(false)}
                aria-label="Close inquiry form"
              >
                <X size={18} />
              </button>
            </div>

            <form className="inquiry-modal-form" onSubmit={handlePopupSubmit}>
              <label className="inquiry-field">
                <span>Name</span>
                <input
                  required
                  type="text"
                  placeholder="Enter your name"
                  value={popupForm.name}
                  onChange={(e) => {
                    setPopupForm({ ...popupForm, name: e.target.value });
                    if (popupSubmitted) setPopupSubmitted(false);
                  }}
                />
              </label>

              <label className="inquiry-field">
                <span>Mobile No</span>
                <input
                  required
                  type="tel"
                  placeholder="Enter your mobile number"
                  value={popupForm.mobile}
                  onChange={(e) => {
                    setPopupForm({ ...popupForm, mobile: e.target.value });
                    if (popupSubmitted) setPopupSubmitted(false);
                  }}
                />
              </label>

              <label className="inquiry-field">
                <span>Email</span>
                <input
                  required
                  type="email"
                  placeholder="name@company.com"
                  value={popupForm.email}
                  onChange={(e) => {
                    setPopupForm({ ...popupForm, email: e.target.value });
                    if (popupSubmitted) setPopupSubmitted(false);
                  }}
                />
              </label>

              <label className="inquiry-field">
                <span>Subject</span>
                <input
                  required
                  type="text"
                  placeholder="What is your inquiry about?"
                  value={popupForm.subject}
                  onChange={(e) => {
                    setPopupForm({ ...popupForm, subject: e.target.value });
                    if (popupSubmitted) setPopupSubmitted(false);
                  }}
                />
              </label>

              <label className="inquiry-field">
                <span>Message</span>
                <textarea
                  rows={3}
                  placeholder="Write your message..."
                  value={popupForm.message}
                  onChange={(e) => {
                    setPopupForm({ ...popupForm, message: e.target.value });
                    if (popupSubmitted) setPopupSubmitted(false);
                  }}
                />
              </label>

              {popupSubmitted && (
                <div className="generator-status">
                  <CheckCircle2 size={14} /> Thank you! Your inquiry has been submitted.
                </div>
              )}

              <button className="generate-btn" type="submit">
                Submit Inquiry <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
