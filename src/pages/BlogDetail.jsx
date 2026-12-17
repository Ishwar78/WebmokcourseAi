
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  BookOpen,
  Sparkles,
  Share2,
  Tag,
  ChevronRight,
  Bookmark,
  CheckCircle2,
} from "lucide-react";

import { getBlogs, getBlogBySlug, resolveMediaUrl } from "../lib/api";
import "./BlogDetail.css";

const stripHtml = (html) =>
  (html || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const sanitizeHtml = (html) =>
  (html || "").replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "");

const mapDbBlogToDetail = (b) => {
  const cleanHtml = sanitizeHtml(b.description || "");
  const plainText = stripHtml(cleanHtml);

  return {
    id: b._id,
    slug: b.slug,
    category: (b.category || "General").toUpperCase(),
    title: b.title,
    description: b.summary || plainText,
    date: b.date || "",
    readTime: b.readTime || "4 min read",
    image: b.coverImage ? resolveMediaUrl(b.coverImage) : "/googleads.png",
    intro: b.summary || plainText,
    htmlContent: cleanHtml,
    conclusion: b.seoDescription || "",
  };
};

/* =========================================
   SLUG GENERATOR
========================================= */

const slugify = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/* =========================================
   BLOG DATA
========================================= */

const blogDetails = [
  {
    id: 1,
    category: "CREATOR NOTES",
    title: "How to Structure a Video Prompt",
    description:
      "Start with the scene, describe the action and finish with the mood and camera direction. Learn how to turn a simple idea into a clear creative prompt.",
    date: "December 03, 2026",
    readTime: "5 min read",
    image: "/googleads.png",

    intro:
      "Creating an effective video prompt is the first step towards producing engaging and visually impressive AI-generated videos. A well-structured prompt helps communicate your creative vision clearly.",

    sections: [
      {
        heading: "1. Start With a Clear Scene Description",
        paragraphs: [
          "Begin by describing the environment, location and overall setting of your video. Think about where the action takes place and what the viewer should see in the opening moment.",
          "For example, instead of writing only a simple description, explain the environment, lighting, atmosphere and important visual elements.",
        ],
      },
      {
        heading: "2. Describe the Main Action",
        paragraphs: [
          "Explain what is happening in the scene. Describe the movement of the subject, objects and surrounding elements.",
          "Clear action descriptions make your creative direction easier to understand and help you build a more engaging visual sequence.",
        ],
      },
      {
        heading: "3. Include Camera Directions",
        paragraphs: [
          "Camera movements can completely change how a video feels. You can describe close-up shots, wide-angle views, tracking movements, zooms and cinematic camera angles.",
          "Choose camera directions that support the story instead of adding unnecessary movement.",
        ],
      },
      {
        heading: "4. Define the Mood and Lighting",
        paragraphs: [
          "Lighting and mood create the atmosphere of your video. You can describe warm sunlight, dramatic shadows, soft lighting, nighttime environments or cinematic color tones.",
          "A consistent visual mood helps your video look more professional and visually connected.",
        ],
      },
      {
        heading: "5. Keep Your Prompt Structured",
        paragraphs: [
          "Organise your prompt into scene, subject, action, camera movement and visual style. This approach makes it easier to review and improve your creative instructions.",
          "Experiment with different descriptions and compare the results to discover which direction works best for your project.",
        ],
      },
    ],

    conclusion:
      "A strong video prompt combines a clear scene, meaningful action, suitable camera directions and a consistent visual mood. Keep experimenting with your ideas and refine your prompts to create better visual stories.",
  },

  {
    id: 2,
    category: "INSPIRATION",
    title: "Build a Visual World",
    description:
      "Use recurring visual references to give your creative direction a recognisable look. Discover how consistent visual elements can shape your storytelling.",
    date: "December 02, 2026",
    readTime: "4 min read",
    image: "/performance.png",

    intro:
      "A memorable visual world makes creative content more recognisable. Consistent colors, lighting, environments and visual elements help build a unique identity for your storytelling.",

    sections: [
      {
        heading: "1. Define Your Visual Identity",
        paragraphs: [
          "Start by deciding what your creative world should look and feel like. Choose a visual direction that represents your idea and communicates the right atmosphere.",
          "Consider colors, textures, lighting and the overall design language.",
        ],
      },
      {
        heading: "2. Create Consistent Visual References",
        paragraphs: [
          "Use recurring visual references to maintain consistency across different scenes. These references can include characters, locations, objects and color palettes.",
          "Keeping these elements consistent makes your creative work feel more connected.",
        ],
      },
      {
        heading: "3. Focus on Lighting and Colors",
        paragraphs: [
          "Color and lighting play an important role in creating a recognisable visual environment.",
          "Select a consistent color palette and lighting approach that supports the mood of your story.",
        ],
      },
      {
        heading: "4. Connect Every Scene",
        paragraphs: [
          "Think about how each scene connects with the next. Maintain visual continuity through similar environments, characters and artistic direction.",
          "This makes the overall storytelling experience more engaging.",
        ],
      },
    ],

    conclusion:
      "Building a visual world requires consistency, creative planning and a clear artistic direction. Develop your visual references carefully and use them to create a recognisable storytelling experience.",
  },

  {
    id: 3,
    category: "AI VIDEO",
    title: "Explore New Possibilities with AI Video",
    description:
      "Discover how text prompts and image references can help you experiment with new visual ideas and creative directions.",
    date: "November 28, 2026",
    readTime: "6 min read",
    image: "/seotraining.png",

    intro:
      "AI video technology is opening new opportunities for creators, designers and businesses. It allows people to experiment with visual concepts and explore creative directions through text and image references.",

    sections: [
      {
        heading: "1. Understand AI Video Creation",
        paragraphs: [
          "AI video creation uses artificial intelligence to transform text descriptions and visual references into video content.",
          "It provides a new way to experiment with storytelling, product visuals and creative concepts.",
        ],
      },
      {
        heading: "2. Experiment With Text Prompts",
        paragraphs: [
          "Text prompts help explain the subject, scene, movement and visual style you want to create.",
          "Try different descriptions and refine your instructions to explore different creative results.",
        ],
      },
      {
        heading: "3. Use Image References",
        paragraphs: [
          "Image references can help establish the visual direction of your project.",
          "They can provide inspiration for colors, environments, composition and artistic styles.",
        ],
      },
      {
        heading: "4. Explore Different Creative Styles",
        paragraphs: [
          "Experiment with cinematic visuals, animated concepts, realistic scenes and artistic compositions.",
          "Testing different styles helps you discover new possibilities for your projects.",
        ],
      },
    ],

    conclusion:
      "AI video creation gives creators another way to explore ideas and develop visual concepts. Combine thoughtful prompts with creative experimentation to get more from this technology.",
  },

  {
    id: 4,
    category: "CREATOR NOTES",
    title: "A Better Workflow for Creative Projects",
    description:
      "Organise your ideas, define your visual direction and create a simple workflow that makes your creative process easier.",
    date: "November 24, 2026",
    readTime: "5 min read",
    image: "/socialmedia.png",

    intro:
      "A good creative workflow makes it easier to organise ideas, manage tasks and complete projects efficiently. Planning your work before starting can improve both productivity and creative consistency.",

    sections: [
      {
        heading: "1. Start With Project Planning",
        paragraphs: [
          "Define the purpose of your project and identify the results you want to achieve.",
          "Create a simple plan that outlines the important tasks, deliverables and deadlines.",
        ],
      },
      {
        heading: "2. Organise Your Creative Ideas",
        paragraphs: [
          "Collect references, inspiration, notes and visual examples in one organised place.",
          "This makes it easier to review your ideas and maintain a clear creative direction.",
        ],
      },
      {
        heading: "3. Break Work Into Smaller Tasks",
        paragraphs: [
          "Divide larger creative projects into manageable steps.",
          "Complete each stage systematically, from initial planning to production and final review.",
        ],
      },
      {
        heading: "4. Review and Improve",
        paragraphs: [
          "Review your work regularly and identify areas that can be improved.",
          "Small improvements during the creative process can help produce better final results.",
        ],
      },
    ],

    conclusion:
      "An organised workflow helps you spend more time creating and less time managing confusion. Plan your projects, organise your resources and maintain a consistent working process.",
  },

  {
    id: 5,
    category: "AI VIDEO",
    title: "From Simple Ideas to Cinematic Stories",
    description:
      "Learn how scene descriptions, camera directions and visual references can help you plan more expressive video concepts.",
    date: "November 20, 2026",
    readTime: "7 min read",
    image: "/emailmarketing.png",

    intro:
      "Every great visual story starts with an idea. Transforming that idea into a cinematic experience requires thoughtful scene planning, visual references and a clear understanding of storytelling.",

    sections: [
      {
        heading: "1. Develop Your Story Idea",
        paragraphs: [
          "Start with a simple concept and decide what you want your audience to experience.",
          "Identify the main subject, setting and emotion that should guide your story.",
        ],
      },
      {
        heading: "2. Plan Your Scenes",
        paragraphs: [
          "Divide your story into individual scenes. Each scene should contribute something meaningful to the overall narrative.",
          "Think about how the opening, middle and ending connect with each other.",
        ],
      },
      {
        heading: "3. Choose Cinematic Camera Angles",
        paragraphs: [
          "Different camera angles create different visual experiences. Wide shots establish environments, while close-ups highlight important details.",
          "Choose camera movements that support the emotion and purpose of each scene.",
        ],
      },
      {
        heading: "4. Maintain Visual Continuity",
        paragraphs: [
          "Keep characters, environments, colors and visual elements consistent throughout the story.",
          "Visual continuity makes your cinematic concept feel more complete.",
        ],
      },
    ],

    conclusion:
      "Cinematic storytelling combines creative thinking with careful visual planning. Start with a clear idea, organise your scenes and use visual references to build a stronger story.",
  },

  {
    id: 6,
    category: "INSPIRATION",
    title: "Find Inspiration for Your Next Creation",
    description:
      "Explore different creative approaches and discover new ways to experiment with visual storytelling.",
    date: "November 16, 2026",
    readTime: "4 min read",
    image: "/contentmarketing.png",

    intro:
      "Creative inspiration can come from everyday experiences, photography, films, nature and different forms of art. Exploring new perspectives can help you develop original ideas.",

    sections: [
      {
        heading: "1. Explore Different Creative Sources",
        paragraphs: [
          "Look beyond your usual sources of inspiration. Explore photography, architecture, films, illustrations and everyday environments.",
          "Different perspectives can help you discover interesting creative directions.",
        ],
      },
      {
        heading: "2. Build an Inspiration Collection",
        paragraphs: [
          "Save useful references, color combinations, layouts and visual ideas.",
          "An organised inspiration collection can become a valuable resource when starting a new project.",
        ],
      },
      {
        heading: "3. Experiment With New Approaches",
        paragraphs: [
          "Try different creative styles, compositions and storytelling methods.",
          "Experimentation helps you discover techniques that you might not have considered before.",
        ],
      },
      {
        heading: "4. Turn Inspiration Into Action",
        paragraphs: [
          "Choose one idea and develop it into a small creative project.",
          "Testing your ideas in practice helps turn inspiration into meaningful creative work.",
        ],
      },
    ],

    conclusion:
      "Inspiration becomes valuable when you put it into practice. Keep exploring, collecting ideas and experimenting with new creative approaches.",
  },
];

/* =========================================
   BLOG DETAIL PAGE
========================================= */

export default function BlogDetail() {
  const { slug } = useParams();

  const [post, setPost] = useState(null);
  const [dbAll, setDbAll] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setPost(null);

    getBlogBySlug(slug)
      .then((blog) => {
        if (active && blog) {
          setPost(mapDbBlogToDetail(blog));
        }
      })
      .catch(() => {
        if (active) setPost(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    getBlogs()
      .then((list) => {
        if (active && Array.isArray(list)) {
          setDbAll(list.map(mapDbBlogToDetail));
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading && !post) {
    return (
      <main className="blog-detail-page">
        <div className="bd-not-found">
          <Sparkles size={45} />
          <h1>Loading Article...</h1>
          <p>Fetching the latest blog content.</p>
        </div>
      </main>
    );
  }

  if (!post) {
    return (
      <main className="blog-detail-page">
        <div className="bd-not-found">
          <Sparkles size={45} />

          <h1>Blog Not Found</h1>

          <p>
            Sorry, the article you are looking for
            does not exist or may have been moved.
          </p>

          <Link to="/blog" className="bd-primary-btn">
            <ArrowLeft size={17} />
            Back to Blogs
          </Link>
        </div>
      </main>
    );
  }

  /* =========================================
     RELATED BLOGS
  ========================================= */

  const combinedDetails = dbAll;

  const relatedPosts = combinedDetails
    .filter(
      (item) =>
        item.id !== post.id &&
        item.category === post.category
    )
    .slice(0, 4);

  const fallbackRelated = [
    ...relatedPosts,
    ...combinedDetails.filter(
      (item) =>
        item.id !== post.id &&
        !relatedPosts.some((related) => related.id === item.id)
    ),
  ].slice(0, 4);

  /* =========================================
     SHARE BLOG
  ========================================= */

  const handleShare = async () => {
    const shareData = {
      title: post.title,
      text: post.description,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
        alert("Blog link copied successfully!");
      } else {
        window.prompt("Copy this blog link:", window.location.href);
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("Share failed:", error);
      }
    }
  };

  /* =========================================
     PAGE
  ========================================= */

  return (
    <main className="blog-detail-page">

      {/* HERO */}

      <section className="bd-hero">
        <div className="bd-container">

          <div className="bd-breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <Link to="/blog">Journal</Link>
            <ChevronRight size={14} />
            <span>{post.category}</span>
          </div>

          <div className="bd-hero-content">

            <div className="bd-hero-topline">

              <span className="bd-category">
                <Sparkles size={14} />
                {post.category}
              </span>

              <span className="bd-featured-label">
                <span className="bd-live-dot" />
                WEB MOK JOURNAL
              </span>

            </div>

            <h1>{post.title}</h1>

            <p>{post.description}</p>

            <div className="bd-meta">

              <span>
                <CalendarDays size={16} />
                {post.date}
              </span>

              <span>
                <Clock3 size={16} />
                {post.readTime}
              </span>

              <span>
                <BookOpen size={16} />
                Creative Insights
              </span>

            </div>

            <div className="bd-hero-actions">

              <button
                type="button"
                className="bd-share-btn"
                onClick={handleShare}
              >
                <Share2 size={16} />
                Share Article
              </button>

              <Link to="/blog" className="bd-back-hero">
                <ArrowLeft size={16} />
                All Articles
              </Link>

            </div>

          </div>

        </div>
      </section>

      {/* FEATURED IMAGE */}

      <section className="bd-image-section">
        <div className="bd-container">

          <div className="bd-main-image">

            <img
              src={post.image}
              alt={post.title}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />

            <div className="bd-image-overlay">

              <span className="bd-image-tag">
                <Sparkles size={15} />
                WEB MOK JOURNAL
              </span>

              <div className="bd-image-bottom">
                <span>INSIGHTS · IDEAS · INSPIRATION</span>

                <span className="bd-image-readtime">
                  <Clock3 size={14} />
                  {post.readTime}
                </span>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ARTICLE AND SIDEBAR */}

      <section className="bd-article-section">

        <div className="bd-container">

          <div className="bd-article-layout">

            {/* MAIN ARTICLE */}

            <article className="bd-article">

              <div className="bd-article-topline">
                <span>
                  <BookOpen size={15} />
                  ARTICLE
                </span>

                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Share article"
                >
                  <Share2 size={15} />
                  Share
                </button>
              </div>

              {/* INTRODUCTION */}

              <div className="bd-article-intro">

                <span className="bd-intro-label">
                  <Sparkles size={15} />
                  INTRODUCTION
                </span>

                <p>{post.intro}</p>

              </div>

              {/* ARTICLE SECTIONS */}

              <div className="bd-article-body">

                {post.htmlContent ? (
                  <div
                    className="bd-article-block bd-rich-content"
                    dangerouslySetInnerHTML={{ __html: post.htmlContent }}
                  />
                ) : (
                  (post.sections || []).map((section, index) => (
                    <section
                      className="bd-article-block"
                      key={section.heading}
                    >
                      <div className="bd-section-number">
                        {String(index + 1).padStart(2, "0")}
                      </div>

                      <h2>{section.heading}</h2>

                      {section.paragraphs.map((paragraph, pIndex) => (
                        <p key={pIndex}>{paragraph}</p>
                      ))}
                    </section>
                  ))
                )}

                {/* CONCLUSION */}

                {post.conclusion && (
                  <div className="bd-conclusion">

                    <span>
                      <CheckCircle2 size={16} />
                      FINAL THOUGHTS
                    </span>

                    <h2>Conclusion</h2>

                    <p>{post.conclusion}</p>

                  </div>
                )}

              </div>

              {/* ARTICLE FOOTER */}

              <div className="bd-article-footer">

                <div>
                  <span>Published in</span>
                  <strong>{post.category}</strong>
                </div>

                <button
                  type="button"
                  onClick={handleShare}
                >
                  <Share2 size={15} />
                  Share Article
                </button>

              </div>

              <Link
                to="/blog"
                className="bd-back-link"
              >
                <ArrowLeft size={17} />
                Back to All Articles
              </Link>

            </article>

            {/* RIGHT SIDEBAR */}

            <aside className="bd-sidebar">

              {/* RELATED ARTICLES */}

              <div className="bd-related-list-card">

                <div className="bd-related-list-heading">

                  <div>
                    <span>KEEP EXPLORING</span>
                    <h3>Related <strong>Reads</strong></h3>
                  </div>

                  <BookOpen size={21} />

                </div>

                <p className="bd-related-list-description">
                  More ideas and insights selected for your reading.
                </p>

                <div className="bd-related-list">

                  {fallbackRelated.map((item, index) => (

                    <Link
                      to={`/blog/${item.slug || slugify(item.title)}`}
                      className="bd-related-list-item"
                      key={item.id}
                    >

                      <div className="bd-related-list-image">

                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />

                        <span>
                          {String(index + 1).padStart(2, "0")}
                        </span>

                      </div>

                      <div className="bd-related-list-content">

                        <span className="bd-related-list-category">
                          {item.category}
                        </span>

                        <h4>{item.title}</h4>

                        <div className="bd-related-list-meta">
                          <Clock3 size={12} />
                          {item.readTime}
                        </div>

                      </div>

                      <div className="bd-related-list-arrow">
                        <ArrowRight size={15} />
                      </div>

                    </Link>

                  ))}

                </div>

                <Link
                  to="/blog"
                  className="bd-all-blogs-btn"
                >
                  Explore All Articles
                  <ArrowRight size={16} />
                </Link>

              </div>

              {/* JOURNAL CTA */}

              <div className="bd-sidebar-note">

                <div className="bd-sidebar-note-icon">
                  <Sparkles size={21} />
                </div>

                <span>WEB MOK JOURNAL</span>

                <h3>
                  Ideas That Inspire. Knowledge That Grows.
                </h3>

                <p>
                  Discover fresh perspectives, creative ideas
                  and practical insights to take your skills further.
                </p>

                <Link to="/blog">
                  Discover More
                  <ArrowRight size={15} />
                </Link>

              </div>

            </aside>

          </div>

        </div>

      </section>

      {/* BOTTOM CTA */}

      <section className="bd-bottom-cta">

        <div className="bd-container">

          <div className="bd-bottom-inner">

            <div>

              <span>
                <Sparkles size={15} />
                CREATE SOMETHING NEW
              </span>

              <h2>
                Have a Creative Idea in Mind?
              </h2>

              <p>
                Let's discuss your next creative project
                and bring your ideas to life.
              </p>

            </div>

            <Link
              to="/contact"
              className="bd-primary-btn"
            >
              Get in Touch
              <ArrowRight size={17} />
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}
