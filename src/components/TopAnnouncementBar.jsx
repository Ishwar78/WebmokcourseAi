import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { getAnnouncements } from "../lib/api";
import "./TopAnnouncementBar.css";

const DEFAULT_ANNOUNCEMENTS = [
  "New Batches Open: AI Tools, Digital Marketing, Web Development, Graphic Designing & Video Editing — Book Your Free Demo Today!",
];

export default function TopAnnouncementBar() {
  const [items, setItems] = useState(DEFAULT_ANNOUNCEMENTS);

  useEffect(() => {
    let active = true;
    getAnnouncements()
      .then((list) => {
        if (active && Array.isArray(list) && list.length > 0) {
          setItems(list.map((item) => item.text).filter(Boolean));
        }
      })
      .catch(() => {
        // Fallback to default announcement
      });
    return () => {
      active = false;
    };
  }, []);

  if (!items || items.length === 0) return null;

  const repeated = [...items, ...items, ...items];

  return (
    <div className="top-announcement-bar" role="region" aria-label="Announcements">
      <div className="top-announcement-track">
        {repeated.map((text, idx) => (
          <span className="top-announcement-item" key={idx}>
            <Sparkles size={13} />
            <span>{text}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

