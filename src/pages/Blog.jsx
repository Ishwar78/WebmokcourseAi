
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Search,
  Sparkles,
  Clock3,
  CalendarDays,
  BookOpen,
  TrendingUp,
  ChevronRight
} from "lucide-react";

import { getBlogs, resolveMediaUrl } from "../lib/api";
import "./Blog.css";

/* =========================================
   SLUG GENERATOR
   BLOG TITLE TO URL
========================================= */

const slugify = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");


const stripHtml = (html) =>
  (html || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();


/* =========================================
   IMAGE COMPONENT
========================================= */

function BlogImage({ src, alt, className = "" }) {
  return (
    <div className={`blog-image-wrapper ${className}`}>

      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={(e) => {
          e.currentTarget.style.visibility = "hidden";
        }}
      />

    </div>
  );
}


/* =========================================
   BLOG COMPONENT
========================================= */

export default function Blog() {
  const navigate = useNavigate();

  const [activeCategory, setActiveCategory] = useState("ALL");

  const [searchQuery, setSearchQuery] = useState("");

  const [dbBlogs, setDbBlogs] = useState([]);

  useEffect(() => {
    let active = true;
    getBlogs()
      .then((list) => {
        if (!active || !Array.isArray(list)) return;
        setDbBlogs(
          list.map((b) => ({
            id: b._id,
            slug: b.slug,
            category: (b.category || "General").toUpperCase(),
            title: b.title,
            description: b.summary || stripHtml(b.description),
            date: b.date || "",
            readTime: b.readTime || "4 min read",
            image: b.coverImage ? resolveMediaUrl(b.coverImage) : "/googleads.png",
            featured: Boolean(b.featured),
          }))
        );
      })
      .catch(() => {
        // Fallback to static blogPosts
      });
    return () => {
      active = false;
    };
  }, []);

  const allPosts = dbBlogs;

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(allPosts.map((post) => post.category).filter(Boolean))
    );
    return ["ALL", ...unique];
  }, [allPosts]);


  /* =========================================
     FILTER BLOGS
  ========================================= */

  const filteredPosts = useMemo(() => {

    return allPosts.filter((post) => {

      const matchesCategory =
        activeCategory === "ALL" ||
        post.category === activeCategory;

      const searchText = searchQuery.toLowerCase().trim();

      const matchesSearch =
        post.title.toLowerCase().includes(searchText) ||
        post.description.toLowerCase().includes(searchText) ||
        post.category.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;

    });

  }, [activeCategory, searchQuery, allPosts]);


  /* =========================================
     FEATURED BLOG
  ========================================= */

  const featuredPost =
    allPosts.find((post) => post.featured) || allPosts[0] || null;


  /* =========================================
     REGULAR BLOG POSTS
  ========================================= */

  const regularPosts = filteredPosts;


  /* =========================================
     BLOG DETAIL URL
  ========================================= */

  const getBlogUrl = (post) => {
    return `/blog/${post.slug || slugify(post.title)}`;
  };


  return (

    <main className="blog-page">

      {/* =====================================
          BACKGROUND EFFECTS
      ====================================== */}

      <div className="blog-bg-glow blog-glow-one"></div>

      <div className="blog-bg-glow blog-glow-two"></div>

      <div className="blog-bg-grid"></div>


      {/* =====================================
          HERO SECTION
      ====================================== */}

      <section className="blog-hero">

        <div className="blog-hero-content">

          <div className="blog-eyebrow">

            <span className="blog-eyebrow-icon">
              <Sparkles size={16} />
            </span>

            SEEDANCE STUDIO JOURNAL

          </div>


          <h1>
            Ideas, Stories &
            <span> Creative Inspiration.</span>
          </h1>


          <p>
            Explore practical tips, creative ideas, product
            updates and perspectives from people working
            at the edge of AI video.
          </p>


          {/* HERO STATS */}

          <div className="blog-hero-stats">

            <div>
              <BookOpen size={18} />
              <span>Creative Insights</span>
            </div>

            <div>
              <TrendingUp size={18} />
              <span>Latest Ideas</span>
            </div>

            <div>
              <Sparkles size={18} />
              <span>AI Inspiration</span>
            </div>

          </div>

        </div>


        {/* HERO IMAGE */}

        <div className="blog-hero-image">

          <BlogImage
            src="/blog-images/blog-hero.jpg"
            alt="Creative AI video production workspace"
          />

          <div className="blog-hero-image-overlay">

            <span>CREATE SOMETHING NEW</span>

            <h3>Ideas Into Reality</h3>

          </div>

        </div>

      </section>


      {/* =====================================
          FEATURED ARTICLE
      ====================================== */}

      <section className="blog-featured-section">

        <div className="blog-section-heading">

          <div>

            <span className="blog-section-kicker">
              EDITOR'S PICK
            </span>

            <h2>
              Featured <span>Story</span>
            </h2>

          </div>

          <p>
            A little inspiration to help you create something
            extraordinary.
          </p>

        </div>


        {featuredPost && (

          <article
            className="blog-featured-card"
            onClick={() => navigate(getBlogUrl(featuredPost))}
            style={{ cursor: "pointer" }}
          >

            {/* FEATURED IMAGE */}

            <div className="featured-visual">

              <BlogImage
                src={featuredPost.image}
                alt={featuredPost.title}
              />

              <span className="featured-image-badge">
                FEATURED STORY
              </span>

            </div>


            {/* FEATURED CONTENT */}

            <div className="featured-content">

              <div className="blog-post-meta">

                <span className="blog-category">
                  {featuredPost.category}
                </span>

                <span className="blog-meta-item">
                  <Clock3 size={14} />
                  {featuredPost.readTime}
                </span>

              </div>


              <h3>{featuredPost.title}</h3>

              <p>{featuredPost.description}</p>


              <div className="featured-bottom">

                <span className="blog-date">
                  <CalendarDays size={14} />
                  {featuredPost.date}
                </span>


                {/* OPEN FEATURED BLOG DETAIL */}

                <Link
                  to={getBlogUrl(featuredPost)}
                  className="blog-read-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  Read Full Story
                  <ArrowRight size={17} />
                </Link>

              </div>

            </div>

          </article>

        )}

      </section>


      {/* =====================================
          ALL BLOG ARTICLES
      ====================================== */}

      <section className="blog-list-section">

        <div className="blog-section-heading blog-list-heading">

          <div>

            <span className="blog-section-kicker">
              EXPLORE OUR JOURNAL
            </span>

            <h2>
              Latest <span>Articles</span>
            </h2>

          </div>

          <p>
            Ideas, tutorials and creative insights to keep
            your imagination moving.
          </p>

        </div>


        {/* =====================================
            SEARCH AND FILTER
        ====================================== */}

        <div className="blog-toolbar">

          {/* CATEGORY FILTER */}

          <div className="blog-category-filters">

            {categories.map((category) => (

              <button
                key={category}
                type="button"
                className={`blog-filter-btn ${
                  activeCategory === category ? "active" : ""
                }`}
                onClick={() => setActiveCategory(category)}
              >

                {category}

              </button>

            ))}

          </div>


          {/* SEARCH */}

          <div className="blog-search">

            <Search size={18} />

            <input
              type="search"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

          </div>

        </div>


        {/* =====================================
            BLOG GRID
        ====================================== */}

        <div className="blog-grid">

          {regularPosts.map((post, index) => (

            <article
              className="blog-card"
              key={post.id}
              onClick={() => navigate(getBlogUrl(post))}
              style={{
                animationDelay: `${index * 0.08}s`,
                cursor: "pointer",
              }}
            >

              {/* BLOG IMAGE */}

              <div className="blog-card-visual">

                <BlogImage
                  src={post.image}
                  alt={post.title}
                />

                <span className="blog-card-image-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

              </div>


              {/* CARD CONTENT */}

              <div className="blog-card-content">

                <div className="blog-post-meta">

                  <span className="blog-category">
                    {post.category}
                  </span>

                  <span className="blog-meta-item">
                    <Clock3 size={13} />
                    {post.readTime}
                  </span>

                </div>


                <h3>{post.title}</h3>

                <p>{post.description}</p>


                {/* CARD FOOTER */}

                <div className="blog-card-footer">

                  <span className="blog-date">
                    <CalendarDays size={13} />
                    {post.date}
                  </span>


                  {/* OPEN INDIVIDUAL BLOG DETAIL */}

                  <Link
                    to={getBlogUrl(post)}
                    className="blog-card-read"
                    aria-label={`Read ${post.title}`}
                    title={`Read ${post.title}`}
                    onClick={(e) => e.stopPropagation()}
                  >

                    <ArrowRight size={19} />

                  </Link>

                </div>

              </div>

            </article>

          ))}

        </div>


        {/* =====================================
            EMPTY SEARCH RESULT
        ====================================== */}

        {regularPosts.length === 0 && (

          <div className="blog-empty-state">

            <Search size={30} />

            <h3>No articles found</h3>

            <p>
              Try another search term or select a different category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("ALL");
              }}
            >
              Clear Filters
            </button>

          </div>

        )}

      </section>


      {/* =====================================
          BLOG BOTTOM CTA
      ====================================== */}

      <section className="blog-cta-section">

        <div className="blog-cta-inner">

          <div className="blog-cta-image">

            <BlogImage
              src="/blog-images/creative-cta.jpg"
              alt="Creative video production"
            />

          </div>


          <div className="blog-cta-content">

            <span>
              YOUR NEXT CREATIVE IDEA STARTS HERE
            </span>

            <h2>
              Ready to create something amazing?
            </h2>

            <p>
              Explore new creative possibilities and bring
              your imagination to life with Seedance Studio.
            </p>

          </div>


          <Link
            to="/contact"
            className="blog-cta-button"
          >

            Get in Touch

            <ChevronRight size={19} />

          </Link>

        </div>

      </section>

    </main>

  );

}
