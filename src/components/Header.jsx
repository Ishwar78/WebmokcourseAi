
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink } from "react-router-dom";

import {
  Menu,
  X,
  ArrowRight,
  Calendar,
  CheckCircle2
} from "lucide-react";

import { submitGeneralInquiry } from "../lib/api";
import "./Header.css";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bookOpen, setBookOpen] = useState(false);
  const [bookSubmitted, setBookSubmitted] = useState(false);

  const [bookForm, setBookForm] = useState({
    name: "",
    mobile: "",
    email: "",
    subject: "",
    date: "",
    message: ""
  });

  useEffect(() => {
    if (!bookOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setBookOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [bookOpen]);

  const closeMenus = () => {
    setMobileOpen(false);
  };

  const openBookModal = () => {
    closeMenus();
    setBookSubmitted(false);
    setBookOpen(true);
  };

  const handleBookSubmit = async (e) => {
    e.preventDefault();

    try {
      await submitGeneralInquiry({
        source: "book-now",
        name: bookForm.name,
        mobile: bookForm.mobile,
        email: bookForm.email,
        subject: bookForm.subject,
        preferredDate: bookForm.date,
        message: bookForm.message,
      });

      setBookSubmitted(true);

      setBookForm({
        name: "",
        mobile: "",
        email: "",
        subject: "",
        date: "",
        message: ""
      });
    } catch (error) {
      alert(error.message || "Failed to submit booking. Please try again.");
    }
  };

  const handleFormChange = (field, value) => {
    setBookForm((prev) => ({
      ...prev,
      [field]: value
    }));

    if (bookSubmitted) {
      setBookSubmitted(false);
    }
  };

  return (
    <header className="site-header">

      <div className="header-inner">

        {/* WEBSITE LOGO */}

        <Link
          to="/"
          className="brand"
          onClick={closeMenus}
        >
          <img
            src="/Webmoklogo.png"
            alt="Website Logo"
            className="brand-logo"
          />
        </Link>


        {/* MOBILE BOOK NOW BUTTON */}

        <button
          type="button"
          className="mobile-book-btn"
          onClick={openBookModal}
        >
          Book Now
        </button>

        {/* MOBILE MENU BUTTON */}

        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <X size={25} />
          ) : (
            <Menu size={25} />
          )}
        </button>


        {/* MAIN NAVIGATION */}

        <nav
          className={`main-nav ${
            mobileOpen ? "nav-open" : ""
          }`}
        >

          {/* AI TOOLS - NORMAL LINK, NO DROPDOWN */}

          <NavLink
            to="/ai-tools"
            onClick={closeMenus}
          >
            AI Tools
          </NavLink>


          {/* OTHER NAVIGATION LINKS */}

         

          <NavLink
            to="/digital-marketing"
            onClick={closeMenus}
          >
           Digital Marketing
          </NavLink>

 <NavLink
            to="/web-development"
            onClick={closeMenus}
          >
            Web Development
          </NavLink>

<NavLink
            to="/graphic-designing"
            onClick={closeMenus}
          >
            Graphic Designing
          </NavLink>


          <NavLink
            to="/video-editing"
            onClick={closeMenus}
          >
            Video Editing 
          </NavLink>

           {/* <NavLink
            to="/blog"
            onClick={closeMenus}
          >
            Blog
          </NavLink>

          <NavLink
            to="/contact"
            onClick={closeMenus}
          >
            Contact
          </NavLink> */}

          


          {/* MOBILE ACTIONS */}

          <div className="mobile-actions">

            {/* <Link
              className="login-link"
              to="/login"
              onClick={closeMenus}
            >
              Login
            </Link> */}

            <button
              type="button"
              className="button button-primary"
              onClick={openBookModal}
            >
              Book Now
            </button>

          </div>

        </nav>


        {/* DESKTOP ACTION BUTTONS */}

        <div className="header-actions">

          <button
            type="button"
            className="button button-primary header-demo"
            onClick={openBookModal}
          >
            Book Now
          </button>

        </div>

      </div>


      {/* BOOK NOW POPUP */}

      {bookOpen &&
        createPortal(
          <div
            className="book-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="book-modal-title"
            onClick={() => setBookOpen(false)}
          >

          <div
            className="book-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="book-modal-header">

              <div>
                <h3 id="book-modal-title">
                  Book Now
                </h3>

                <p>
                  Schedule your demo or share your project details.
                </p>
              </div>

              <button
                type="button"
                className="book-modal-close"
                onClick={() => setBookOpen(false)}
                aria-label="Close booking form"
              >
                <X size={18} />
              </button>

            </div>


            {/* BOOKING FORM */}

            <form
              className="book-modal-form"
              onSubmit={handleBookSubmit}
            >

              <div className="book-modal-row">

                <label className="book-modal-field">
                  <span>Name</span>

                  <input
                    required
                    type="text"
                    placeholder="Enter your name"
                    value={bookForm.name}
                    onChange={(e) =>
                      handleFormChange("name", e.target.value)
                    }
                  />
                </label>


                <label className="book-modal-field">
                  <span>Mobile No</span>

                  <input
                    required
                    type="tel"
                    placeholder="Enter your mobile number"
                    value={bookForm.mobile}
                    onChange={(e) =>
                      handleFormChange("mobile", e.target.value)
                    }
                  />
                </label>

              </div>


              <div className="book-modal-row">

                <label className="book-modal-field">
                  <span>Email</span>

                  <input
                    required
                    type="email"
                    placeholder="name@company.com"
                    value={bookForm.email}
                    onChange={(e) =>
                      handleFormChange("email", e.target.value)
                    }
                  />
                </label>


                <label className="book-modal-field">
                  <span>Preferred Date</span>

                  <div className="book-modal-date">

                    <Calendar size={14} />

                    <input
                      type="date"
                      value={bookForm.date}
                      onChange={(e) =>
                        handleFormChange("date", e.target.value)
                      }
                    />

                  </div>
                </label>

              </div>


              <label className="book-modal-field">
                <span>Subject</span>

                <input
                  required
                  type="text"
                  placeholder="Product demo, team plan, custom video..."
                  value={bookForm.subject}
                  onChange={(e) =>
                    handleFormChange("subject", e.target.value)
                  }
                />
              </label>


              <label className="book-modal-field">
                <span>Message</span>

                <textarea
                  rows={3}
                  placeholder="Write your message..."
                  value={bookForm.message}
                  onChange={(e) =>
                    handleFormChange("message", e.target.value)
                  }
                />
              </label>


              {/* SUCCESS MESSAGE */}

              {bookSubmitted && (

                <div className="book-modal-status">

                  <CheckCircle2 size={14} />

                  Thank you! Your booking has been submitted.

                </div>

              )}


              {/* FORM FOOTER */}

              <div className="book-modal-footer">

                <Link
                  to="/book-now"
                  className="book-modal-page-link"
                  onClick={() => setBookOpen(false)}
                >
                  Open full page
                </Link>


                <button
                  className="book-modal-submit"
                  type="submit"
                >
                  Confirm Booking

                  <ArrowRight size={16} />

                </button>

              </div>

            </form>

          </div>

        </div>,
          document.body
        )}

    </header>
  );
}
