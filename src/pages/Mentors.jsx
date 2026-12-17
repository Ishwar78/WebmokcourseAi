
import React, { useEffect, useState } from "react";
import { getMentors, resolveMediaUrl } from "../lib/api";
import "./Mentors.css";

const defaultMentorsData = [
  {
    name: "Deepak Suhag",
    role: "DIGITAL AFFILIATE MARKETING HEAD",
    image: "/images/Deepak-Sir.png",
    description:
      "Passionate about digital growth, branding, and helping businesses scale online.",
    videos: "50+",
    views: "5M+",
  },
  {
    name: "Rahish Sangwan",
    role: "FOUNDER AND CEO",
    image: "/images/Rahish Sir.png",
    description:
      "Focused on speaking confidence, interviews, and practical communication.",
    videos: "100+",
    views: "10M+",
  },
  {
    name: "Simran Narang",
    role: "SENIOR AI MENTOR",
    image: "/images/simran mam.jpeg",
    description:
      "Helping learners master modern technology, AI tools, and professional skills.",
    videos: "75+",
    views: "8M+",
  },
];

export default function Mentors() {
  const [mentorsData, setMentorsData] = useState(defaultMentorsData);
  const [activeIndex, setActiveIndex] = useState(1);

  useEffect(() => {
    let active = true;
    getMentors()
      .then((list) => {
        if (active && Array.isArray(list) && list.length > 0) {
          setMentorsData(
            list.map((m) => ({
              ...m,
              image: m.image ? resolveMediaUrl(m.image) : "/images/Rahish Sir.png",
            }))
          );
          setActiveIndex(list.length > 1 ? 1 : 0);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const previousMentor = () => {
    if (mentorsData.length === 0) return;
    setActiveIndex((prev) =>
      (prev - 1 + mentorsData.length) % mentorsData.length
    );
  };

  const nextMentor = () => {
    if (mentorsData.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % mentorsData.length);
  };

  const getPosition = (index) => {
    if (index === activeIndex) return "active";

    if (
      mentorsData.length > 1 &&
      index ===
        (activeIndex - 1 + mentorsData.length) % mentorsData.length
    ) {
      return "left";
    }

    return "right";
  };

  
  return (
    <main className="mentors-page">

      <section className="mentors-hero">

        <div className="mentors-heading">
          {/* <span className="mentors-eyebrow">
            LEARN FROM THE BEST
          </span> */}

          <h1>
            Meet Our <span>Expert Mentors</span>
          </h1>

          {/* <p>
            Learn from experienced professionals who inspire,
            guide and help you build your future.
          </p> */}
        </div>

        <div className="mentors-carousel">

          <button
            className="mentor-arrow mentor-prev"
            onClick={previousMentor}
            aria-label="Previous mentor"
          >
            &#10094;
          </button>

          <div className="mentors-stage">

            {mentorsData.map((mentor, index) => (
              <article
                key={mentor._id || index}
                className={`mentor-card ${getPosition(index)}`}
                onClick={() => setActiveIndex(index)}
              >

                <div className="mentor-role">
                  {mentor.role}
                </div>

                <div className="mentor-image-wrapper">
                  <img
                    src={mentor.image}
                    alt={mentor.name}
                    className="mentor-image"
                  />
                </div>

                <div className="mentor-information">

                  <h2>{mentor.name}</h2>

                  <p>{mentor.description}</p>

                </div>

                <div className="mentor-stats">

                  <div className="mentor-stat">
                    <span className="mentor-stat-icon">▷</span>
                    <strong>{mentor.videos}</strong>
                    <small>VIDEOS</small>
                  </div>

                  <div className="mentor-stat-divider"></div>

                  <div className="mentor-stat">
                    <span className="mentor-stat-icon">◎</span>
                    <strong>{mentor.views}</strong>
                    <small>VIEWS</small>
                  </div>

                </div>

              </article>
            ))}

          </div>

          <button
            className="mentor-arrow mentor-next"
            onClick={nextMentor}
            aria-label="Next mentor"
          >
            &#10095;
          </button>

        </div>

        <div className="mentor-pagination">
          {mentorsData.map((_, index) => (
            <button
              key={index}
              className={activeIndex === index ? "active" : ""}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show mentor ${index + 1}`}
            />
          ))}
        </div>

      </section>

    </main>
  );
}
