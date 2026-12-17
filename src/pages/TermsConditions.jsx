
import React from "react";
import "./TermsConditions.css";

const TermsConditions = () => {
  const sections = [
    {
      title: "1. Introduction",
      content: `Welcome to Web Mok AI Courses. These Terms and Conditions govern your access to and use of our website, educational courses, training programs, and related services. By accessing our website or enrolling in any course, you agree to comply with these terms. If you do not agree with these terms, please do not use our services.`
    },
    {
      title: "2. Eligibility and Registration",
      content: `To register for our courses and use our educational services, you agree to provide accurate and complete information. You are responsible for maintaining the accuracy of the information submitted during registration.`,
      points: [
        "You must provide correct personal and contact information.",
        "You must use your own valid contact details during registration.",
        "You must not provide misleading or false information.",
        "Parents or legal guardians should be involved where enrollment involves minors.",
        "We reserve the right to verify registration details where reasonably necessary."
      ]
    },
    {
      title: "3. Course Enrollment",
      content: `Enrollment in any course is subject to availability, registration requirements, and applicable fees. Submitting an inquiry or registration form does not automatically guarantee admission. Enrollment will be considered confirmed only after the applicable registration and payment requirements have been completed and confirmed by our team.`
    },
    {
      title: "4. Course Fees and Payments",
      content: `Course fees and payment details will be communicated before enrollment. Students are responsible for completing payments according to the agreed payment schedule.`,
      points: [
        "All applicable course fees must be paid as communicated during admission.",
        "Any installment arrangement must be confirmed by our team.",
        "Students should retain payment receipts or transaction confirmations.",
        "Additional charges, if applicable, will be communicated before they are incurred.",
        "Failure to complete agreed payments may result in restricted course access."
      ]
    },
    {
      title: "5. Cancellation and Refund Policy",
      content: `Course cancellation and refund requests will be handled according to the refund terms communicated to students at the time of enrollment. Before making a payment, students should confirm the applicable cancellation conditions, refund eligibility, and any administrative deductions with our team. No specific refund eligibility or timeline should be assumed unless confirmed in the applicable course agreement or written refund policy.`
    },
    {
      title: "6. Course Access and Learning Materials",
      content: `Course materials, lessons, videos, assignments, and other learning resources are provided for educational purposes. Access to these materials may depend on the selected course, enrollment period, and applicable course conditions.`,
      points: [
        "Course access is intended for the enrolled student only.",
        "Students must not share login credentials with unauthorized individuals.",
        "Course videos and learning materials must not be copied, redistributed, or commercially reused without permission.",
        "We may update course content to improve learning quality and relevance.",
        "Access periods and learning schedules will be communicated wherever applicable."
      ]
    },
    {
      title: "7. Student Responsibilities",
      content: `Students are expected to maintain professional conduct and participate responsibly in all learning activities.`,
      points: [
        "Attend classes and sessions according to the communicated schedule.",
        "Complete assignments and learning activities honestly.",
        "Respect instructors, staff members, and fellow students.",
        "Avoid abusive, threatening, or inappropriate behavior.",
        "Do not disrupt classes, training sessions, or online learning activities.",
        "Follow the instructions and guidelines provided by instructors."
      ]
    },
    {
      title: "8. Certificates and Course Completion",
      content: `Certificates, if offered for a particular course, may be issued after meeting the applicable course completion requirements. These requirements may include attendance, assignments, assessments, projects, or other learning activities. Enrollment alone does not guarantee the issuance of a certificate.`
    },
    {
      title: "9. Intellectual Property Rights",
      content: `All original website content, course materials, videos, graphics, logos, designs, text, and educational resources available through Web Mok AI Courses are protected by applicable intellectual property laws.`,
      points: [
        "You may use learning materials only for personal educational purposes.",
        "You must not reproduce or distribute our copyrighted content without written permission.",
        "You must not sell, publish, or commercially exploit our course materials.",
        "Our logos, branding, and website content must not be used without authorization."
      ]
    },
    {
      title: "10. Website Usage and Prohibited Activities",
      content: `You agree to use our website only for lawful purposes. You must not:`,
      points: [
        "Attempt unauthorized access to our website or systems.",
        "Upload harmful files, malicious software, or harmful content.",
        "Use our website for fraudulent or illegal activities.",
        "Interfere with website functionality or security.",
        "Copy or misuse website content without permission.",
        "Submit false inquiries or impersonate another person."
      ]
    },
    {
      title: "11. Third-Party Services and Links",
      content: `Our website may contain links to external websites, tools, or third-party services. These services are operated independently and may have their own terms and privacy policies. We are not responsible for the availability, content, or practices of external services.`
    },
    {
      title: "12. Limitation of Liability",
      content: `We make reasonable efforts to provide useful educational content and maintain website availability. However, we do not guarantee uninterrupted access, error-free website functionality, or specific educational, employment, business, or financial outcomes. To the extent permitted by applicable law, Web Mok AI Courses shall not be responsible for indirect losses arising from the use of our website or services. Nothing in these terms excludes liability that cannot legally be excluded.`
    },
    {
      title: "13. Suspension or Termination",
      content: `We reserve the right to restrict or suspend access to our website, courses, or services where there is a reasonable basis to believe that a user has violated these terms, engaged in fraudulent activity, or misused our educational resources. Any action will be subject to applicable law and relevant enrollment agreements.`
    },
    {
      title: "14. Changes to Terms and Conditions",
      content: `We may revise these Terms and Conditions from time to time to reflect changes in our courses, services, website functionality, or applicable legal requirements. Updated terms will be published on this page with a revised effective date. Continued use of our website after publication of changes will be subject to applicable updated terms.`
    },
    {
      title: "15. Governing Law and Jurisdiction",
      content: `These Terms and Conditions shall be governed by the applicable laws of India. Any disputes arising in connection with these terms shall be subject to the jurisdiction of the competent courts, subject to applicable law. The specific jurisdiction should be confirmed based on the registered business location.`
    },
    {
      title: "16. Contact Information",
      content: `If you have any questions regarding these Terms and Conditions, course enrollment, payments, or our educational services, please contact the Web Mok AI Courses team through the Contact Us page on our website.`
    }
  ];

  return (
    <div className="terms-page">

      {/* HERO SECTION */}
      <section className="terms-hero">
        <div className="terms-hero-shape terms-shape-one"></div>
        <div className="terms-hero-shape terms-shape-two"></div>

        <div className="terms-hero-content">

          <span className="terms-eyebrow">
            <i className="fas fa-file-contract"></i>
            TRANSPARENCY & TRUST
          </span>

          <h1>
            Terms & <span>Conditions</span>
          </h1>

          <p>
            Please read our terms carefully to understand the
            guidelines and conditions for using Web Mok AI Courses
            and our educational services.
          </p>

          <div className="terms-breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <span>Terms & Conditions</span>
          </div>

        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="terms-main">
        <div className="terms-container">

          {/* INTRO CARD */}
          <div className="terms-intro-card">

            <div className="terms-intro-icon">
              <i className="fas fa-handshake"></i>
            </div>

            <div className="terms-intro-content">

              <span className="terms-small-label">
                WEB MOK AI COURSES
              </span>

              <h2>Our Terms of Service</h2>

              <p>
                These terms explain the rules, responsibilities,
                and conditions that apply when you access our
                website, enroll in our courses, or use our services.
                We encourage every student and visitor to review
                them carefully.
              </p>

              <span className="terms-updated">
                <i className="far fa-calendar-alt"></i>
                Effective Date: December 10, 2026
              </span>

            </div>
          </div>

          {/* CONTENT LAYOUT */}
          <div className="terms-layout">

            {/* SIDEBAR */}
            <aside className="terms-sidebar">

              <h3>On This Page</h3>

              <ul>
                {sections.map((section, index) => (
                  <li key={index}>
                    <a href={`#terms-section-${index}`}>
                      {section.title.replace(/^\d+\.\s*/, "")}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="terms-sidebar-help">
                <i className="fas fa-headset"></i>

                <h4>Need Assistance?</h4>

                <p>
                  Have questions about our courses or terms?
                  Our team is here to help.
                </p>

                <a href="/contact">
                  Contact Us
                  <i className="fas fa-arrow-right"></i>
                </a>
              </div>

            </aside>

            {/* TERMS CONTENT */}
            <div className="terms-content">

              {sections.map((section, index) => (
                <article
                  className="terms-section"
                  id={`terms-section-${index}`}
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

              {/* BOTTOM NOTE */}
              <div className="terms-bottom-note">

                <div className="terms-bottom-icon">
                  <i className="fas fa-graduation-cap"></i>
                </div>

                <div>
                  <h3>Let's Learn and Grow Together!</h3>

                  <p>
                    Thank you for choosing Web Mok AI Courses.
                    We look forward to supporting your learning
                    journey with quality education and professional
                    training.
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

export default TermsConditions;
