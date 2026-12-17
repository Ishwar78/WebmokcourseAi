import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  MessageSquare,
  BookOpen,
  ShieldCheck,
  ArrowRight,
  Clock3,
} from "lucide-react";
import "./AdminOverview.css";

const overviewCards = [
  {
    title: "Contacts",
    value: "Manage",
    description: "Review and respond to incoming contact form submissions.",
    to: "/admin/contacts",
    icon: Users,
    accent: "cyan",
  },
  {
    title: "Inquiries",
    value: "Track",
    description: "Follow up on course, demo, and project inquiries.",
    to: "/admin/inquiries",
    icon: MessageSquare,
    accent: "pink",
  },
  {
    title: "Blogs",
    value: "Publish",
    description: "Create, edit, and organize Seedance Studio blog articles.",
    to: "/admin/blogs",
    icon: BookOpen,
    accent: "emerald",
  },
];

export default function AdminOverview({ admin }) {
  return (
    <section className="admin-overview-page">
      <div className="admin-overview-banner">
        <div>
          <span className="admin-overview-kicker">
            <ShieldCheck size={14} /> ADMIN OVERVIEW
          </span>
          <h1>
            Welcome back, <span>{admin?.name || "Admin"}</span>
          </h1>
          <p>
            Manage your website contacts, inquiries, and blog content from one
            place.
          </p>
        </div>

        <div className="admin-overview-status">
          <Clock3 size={15} />
          <span>Authenticated Session Active</span>
        </div>
      </div>

      <div className="admin-overview-grid">
        {overviewCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              to={card.to}
              className={`admin-overview-card accent-${card.accent}`}
            >
              <div className="admin-overview-card-head">
                <span className="admin-overview-card-icon">
                  <Icon size={20} />
                </span>
                <ArrowRight size={17} className="admin-overview-card-arrow" />
              </div>

              <strong>{card.value}</strong>
              <h2>{card.title}</h2>
              <p>{card.description}</p>
            </Link>
          );
        })}
      </div>

      <div className="admin-overview-panel">
        <div className="admin-overview-panel-head">
          <LayoutDashboard size={18} />
          <h3>Quick Account Summary</h3>
        </div>

        <div className="admin-overview-meta-list">
          <div>
            <span>Admin Name</span>
            <strong>{admin?.name || "Webmok Admin"}</strong>
          </div>
          <div>
            <span>Email</span>
            <strong>{admin?.email || "—"}</strong>
          </div>
          <div>
            <span>Role</span>
            <strong>{admin?.role || "admin"}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

