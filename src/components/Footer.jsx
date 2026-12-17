
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Instagram,
  Youtube,
  Linkedin,
  Sparkles,
  MoveUpRight
} from "lucide-react";

import "./Footer.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="site-footer">

      {/* Decorative background */}
      <div className="footer-glow footer-glow-one"></div>
      <div className="footer-glow footer-glow-two"></div>
      <div className="footer-grid-pattern"></div>

      {/* Main Footer */}
      <div className="footer-container">

        <div className="footer-top">

          {/* Brand Section */}
          <div className="footer-brand-col">

            <Link to="/" className="footer-brand">
              <img
                src="/Webmoklogo.png"
                alt="WebMok AI Tools"
                className="footer-logo"
              />
            </Link>

            <div className="footer-brand-tagline">
              <span className="footer-status-dot"></span>
              Creativity meets technology
            </div>

            <p className="footer-description">
              Transform your ideas into reality with powerful
              digital solutions, innovative AI tools and
              creative technology built for the future.
            </p>

            {/* Social Links */}
            <div className="social-links">

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <Instagram size={19} />
              </a>

              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <Youtube size={19} />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={19} />
              </a>

            </div>

          </div>

          {/* Explore */}
          <div className="footer-column">

            <h4>
              Explore
              <span className="footer-heading-line"></span>
            </h4>

            <Link to="/digital-marketing">
              <span>Digital Marketing</span>
              <ArrowUpRight size={14} />
            </Link>

            <Link to="/web-development">
              <span>Web Development</span>
              <ArrowUpRight size={14} />
            </Link>

            <Link to="/graphic-designing">
              <span>Graphic Designing</span>
              <ArrowUpRight size={14} />
            </Link>

            <Link to="/ai-tools">
              <span>AI Tools</span>
              <ArrowUpRight size={14} />
            </Link>

            <Link to="/video-editing">
              <span>Video Editing</span>
              <ArrowUpRight size={14} />
            </Link>

          </div>

          {/* AI Tools */}
          <div className="footer-column">

            <h4>
              AI Solutions
              <span className="footer-heading-line"></span>
            </h4>

            <Link to="/contact">
              <span>Contact</span>
              <ArrowUpRight size={14} />
            </Link>

            <Link to="/blog">
              <span>Blogs</span>
              <ArrowUpRight size={14} />
            </Link>

            <Link to="/privacy-policy">
              <span>Privacy Policy</span>
              <ArrowUpRight size={14} />
            </Link>

            <Link to="/terms-and-conditions">
              <span>Terms & Conditions</span>
              <ArrowUpRight size={14} />
            </Link>

           

          </div>

          {/* Contact Column */}
          <div className="footer-contact-col">

            <div className="footer-contact-label">
              <Sparkles size={15} />
              <span>LET'S CONNECT</span>
            </div>

            <h3>
              Have an idea?
              <span>Let's build it.</span>
            </h3>

            <p>
              Have a project in mind or need a creative solution?
              We'd love to hear from you.
            </p>

            <Link to="/contact" className="footer-contact-button">
              Get in touch
              <MoveUpRight size={17} />
            </Link>

          </div>

        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">

          <div className="footer-copyright">
            <span className="copyright-symbol">©</span>
            {currentYear} <strong>WebMok AI Tools.</strong>
            <span>All rights reserved.</span>
          </div>

          <div className="footer-legal-links">

            <Link to="/privacy-policy">
              Privacy Policy
            </Link>

            <Link to="/terms-and-conditions">
              Terms & Conditions
            </Link>

           

          </div>

          <button
            type="button"
            className="back-to-top"
            onClick={handleBackToTop}
          >
            Back to top
            <span>
              <ArrowUpRight size={16} />
            </span>
          </button>

        </div>


      </div>

    </footer>
  );
}
