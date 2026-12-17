import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { getBlogs, resolveMediaUrl } from "../lib/api";
import "./FeaturedBlogs.css";

const stripHtml = (html) =>
  (html || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export default function FeaturedBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getBlogs()
      .then((list) => {
        if (!active || !Array.isArray(list)) return;
        setBlogs(
          list.map((b) => ({
            id: b._id,
            category: b.category || "General",
            title: b.title,
            description: b.summary || stripHtml(b.description),
            image: b.coverImage
              ? resolveMediaUrl(b.coverImage)
              : "/googleads.png",
            featured: Boolean(b.featured),
            link: `/blog/${b.slug}`,
          }))
        );
      })
      .catch(() => {
        if (active) setBlogs([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading || blogs.length === 0) {
    return null;
  }

  const featuredPost = blogs.find((post) => post.featured) || blogs[0];
  const otherPosts = blogs
    .filter((post) => post.id !== featuredPost.id)
    .slice(0, 3);

  return (
    <section className="featured-blogs-section" id="featured-blogs">
      <div className="featured-blogs-container">
        {/* LEFT FEATURED BLOG */}

        <div className="featured-blog-main">
          <div className="featured-blog-intro">
            <span className="featured-blog-kicker">
              TECH &amp; DIGITAL INSIGHTS
            </span>

            <h2>Tech Perspectives: Featured Blogs</h2>
          </div>

          <article className="featured-blog-large">
            <Link
              to={featuredPost.link}
              className="featured-blog-large-image"
              aria-label={featuredPost.title}
            >
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                loading="lazy"
              />

              <span className="featured-blog-category">
                {featuredPost.category}
              </span>
            </Link>

            <div className="featured-blog-large-content">
              <h3>{featuredPost.title}</h3>

              <p>{featuredPost.description}</p>

              <Link to={featuredPost.link} className="featured-blog-link">
                DISCOVER MORE
                <ArrowRight size={17} />
              </Link>
            </div>
          </article>
        </div>

        {/* RIGHT SIDE BLOG LIST */}

        <div className="featured-blog-list">
          {otherPosts.map((post) => (
            <article className="featured-blog-horizontal" key={post.id}>
              <Link
                to={post.link}
                className="featured-blog-thumbnail"
                aria-label={post.title}
              >
                <img src={post.image} alt={post.title} loading="lazy" />

                <span className="featured-blog-category">
                  {post.category}
                </span>
              </Link>

              <div className="featured-blog-horizontal-content">
                <h3>{post.title}</h3>

                <p>{post.description}</p>

                <Link to={post.link} className="featured-blog-link">
                  DISCOVER MORE
                  <ArrowRight size={17} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
