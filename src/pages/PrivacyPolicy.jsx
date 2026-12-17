
import React from "react";
import "./PrivacyPolicy.css";

const PrivacyPolicy = () => {
  const sections = [
    {
      title: "1. Introduction",
      content: `Welcome to Web Mok AI Courses. We respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, store, and protect your information when you visit our website, enroll in our courses, or use our services.`
    },
    {
      title: "2. Information We Collect",
      content: `We may collect the following information when you interact with our website or services:`,
      points: [
        "Full name and contact details.",
        "Mobile number and email address.",
        "Course preferences and enrollment details.",
        "Information submitted through inquiry and contact forms.",
        "Website usage information, browser details, and device information."
      ]
    },
    {
      title: "3. How We Use Your Information",
      content: `We use the information collected for legitimate business and educational purposes, including:`,
      points: [
        "To process course registrations and admissions.",
        "To contact you regarding course inquiries.",
        "To provide course details, updates, and learning information.",
        "To improve our website, courses, and user experience.",
        "To send important announcements and service-related notifications.",
        "To provide customer support and resolve queries."
      ]
    },
    {
      title: "4. Information Sharing",
      content: `Web Mok AI Courses does not sell or rent your personal information to third parties. We may share necessary information with trusted service providers who help us operate our website, manage communications, or provide educational services. Information may also be disclosed when required by applicable law or legal authorities.`
    },
    {
      title: "5. Cookies and Tracking Technologies",
      content: `Our website may use cookies and similar technologies to improve website functionality, understand visitor behavior, remember user preferences, and analyze website performance. You can control cookies through your browser settings. Disabling cookies may affect certain website features.`
    },
    {
      title: "6. Data Security",
      content: `We take reasonable technical and organizational measures to protect your personal information against unauthorized access, misuse, alteration, disclosure, or loss. However, no method of internet transmission or electronic storage is completely secure, and we cannot guarantee absolute security.`
    },
    {
      title: "7. Data Retention",
      content: `We retain personal information only for as long as necessary to fulfill the purposes described in this policy, provide our educational services, maintain business records, and comply with applicable legal obligations.`
    },
    {
      title: "8. Third-Party Links",
      content: `Our website may contain links to third-party websites or services. These websites operate independently and have their own privacy policies. We are not responsible for their content, privacy practices, or security. We recommend reviewing their policies before sharing personal information.`
    },
    {
      title: "9. Your Privacy Rights",
      content: `Depending on applicable laws, you may have the right to:`,
      points: [
        "Request access to your personal information.",
        "Request correction of inaccurate information.",
        "Request deletion of your personal information where legally permitted.",
        "Withdraw consent for optional communications.",
        "Raise concerns regarding how your information is processed."
      ]
    },
    {
      title: "10. Children's Privacy",
      content: `Our website and courses are not specifically directed toward children below the age of 18. Where applicable, personal information of minors should be provided with the involvement and consent of a parent or legal guardian.`
    },
    {
      title: "11. Changes to This Privacy Policy",
      content: `We may update this Privacy Policy from time to time to reflect changes in our services, website functionality, or applicable laws. Any updated version will be published on this page with a revised effective date.`
    },
    {
      title: "12. Contact Us",
      content: `If you have any questions, concerns, or requests regarding this Privacy Policy or the handling of your personal information, please contact us through our website's Contact Us page or using the contact details published on our website.`
    }
  ];

  return (
    <div className="privacy-page">

      {/* Hero Section */}
      <section className="privacy-hero">
        <div className="privacy-hero-overlay"></div>

        <div className="privacy-hero-content">
          <span className="privacy-eyebrow">
            YOUR PRIVACY MATTERS
          </span>

          <h1>
            Privacy <span>Policy</span>
          </h1>

          <p>
            Your trust matters to us. Learn how Web Mok AI Courses
            collects, uses, and protects your personal information.
          </p>

          <div className="privacy-breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <span>Privacy Policy</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="privacy-main">
        <div className="privacy-container">

          <div className="privacy-intro-card">
            <div className="privacy-intro-icon">
              <i className="fas fa-shield-alt"></i>
            </div>

            <div>
              <span className="privacy-small-label">
                WEB MOK AI COURSES
              </span>

              <h2>Your Privacy, Our Responsibility</h2>

              <p>
                We believe in transparency and responsible handling
                of your personal information. This policy explains
                our privacy practices when you use our educational
                platform and services.
              </p>

              <span className="privacy-updated">
                <i className="far fa-calendar-alt"></i>
                Effective Date: December 10, 2026
              </span>
            </div>
          </div>

          <div className="privacy-layout">

            {/* Sidebar */}
            <aside className="privacy-sidebar">
              <h3>On This Page</h3>

              <ul>
                {sections.map((section, index) => (
                  <li key={index}>
                    <a href={`#privacy-section-${index}`}>
                      {section.title.replace(/^\d+\.\s*/, "")}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="privacy-sidebar-help">
                <i className="fas fa-headset"></i>
                <h4>Need Help?</h4>
                <p>
                  Have questions about your privacy?
                  Contact our team.
                </p>
                <a href="/contact">Contact Us</a>
              </div>
            </aside>

            {/* Policy Sections */}
            <div className="privacy-content">

              {sections.map((section, index) => (
                <article
                  className="privacy-section"
                  id={`privacy-section-${index}`}
                  key={index}
                >
                  <h2>{section.title}</h2>

                  <p>{section.content}</p>

                  {section.points && (
                    <ul>
                      {section.points.map((point, pointIndex) => (
                        <li key={pointIndex}>
                          <i className="fas fa-check-circle"></i>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}

              <div className="privacy-bottom-note">
                <i className="fas fa-lock"></i>
                <div>
                  <h3>Your Trust Is Important To Us</h3>
                  <p>
                    Thank you for choosing Web Mok AI Courses.
                    We are committed to maintaining transparency
                    and respecting your privacy.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default PrivacyPolicy;
