import { useEffect, useState } from "react";
import {
  Users,
  Search,
  Mail,
  Phone,
  Trash2,
  MapPin,
  MessageCircle,
  Save,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { getContactDetails, updateContactDetails } from "../../lib/api";
import "./AdminContacts.css";

const initialContacts = [
  {
    id: 1,
    name: "Rohan Sharma",
    email: "rohan@example.com",
    phone: "+91 98765 43210",
    interest: "AI video creation",
    message: "Looking for an enterprise plan for our creative agency.",
    date: "Today",
  },
  {
    id: 2,
    name: "Ananya Verma",
    email: "ananya@studio.in",
    phone: "+91 98111 22334",
    interest: "Partnership",
    message: "Interested in collaborating on AI video workshops.",
    date: "Yesterday",
  },
];

export default function AdminContacts() {
  const [contacts, setContacts] = useState(initialContacts);
  const [search, setSearch] = useState("");

  const [details, setDetails] = useState({
    phone: "+91 98765 43210",
    whatsapp: "919876543210",
    email: "hello@example.com",
    address: "Webmok, Rohtak, Haryana, India",
    mapLink: "https://www.google.com/maps",
  });
  const [savingDetails, setSavingDetails] = useState(false);
  const [detailsStatus, setDetailsStatus] = useState({
    type: "",
    message: "",
  });

  useEffect(() => {
    let active = true;
    getContactDetails()
      .then((data) => {
        if (active && data) {
          setDetails({
            phone: data.phone || "+91 98765 43210",
            whatsapp: data.whatsapp || "919876543210",
            email: data.email || "hello@example.com",
            address: data.address || "Webmok, Rohtak, Haryana, India",
            mapLink: data.mapLink || "https://www.google.com/maps",
          });
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleDetailsSave = async (e) => {
    e.preventDefault();
    setDetailsStatus({ type: "", message: "" });
    setSavingDetails(true);
    try {
      const res = await updateContactDetails(details);
      setDetailsStatus({
        type: "success",
        message: res.message || "Contact details updated successfully!",
      });
    } catch (error) {
      setDetailsStatus({
        type: "error",
        message: error.message || "Failed to update contact details",
      });
    } finally {
      setSavingDetails(false);
    }
  };

  const filtered = contacts.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.email.toLowerCase().includes(search.toLowerCase()) ||
      item.interest.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id) => {
    setContacts((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <section className="admin-contacts-page">
      {/* SITE CONTACT DETAILS EDITOR */}
      <form className="admin-contact-details-card" onSubmit={handleDetailsSave}>
        <div className="admin-cd-top">
          <div>
            <span className="admin-contacts-kicker">
              <Phone size={14} /> WEBSITE CONTACT DETAILS
            </span>
            <h2>Update Public Contact Information</h2>
            <p>
              Changes saved here automatically update the Contact page and Call
              Now links across the website.
            </p>
          </div>

          <button
            type="submit"
            className="admin-cd-save-btn"
            disabled={savingDetails}
          >
            <Save size={15} />
            {savingDetails ? "Saving..." : "Save Contact Details"}
          </button>
        </div>

        {detailsStatus.message && (
          <div className={`admin-cd-alert ${detailsStatus.type}`}>
            {detailsStatus.type === "success" ? (
              <CheckCircle2 size={15} />
            ) : (
              <AlertCircle size={15} />
            )}
            <span>{detailsStatus.message}</span>
          </div>
        )}

        <div className="admin-cd-grid">
          <label className="admin-cd-field">
            <span>
              <Phone size={12} /> Phone Number
            </span>
            <input
              required
              type="text"
              placeholder="+91 98765 43210"
              value={details.phone}
              onChange={(e) =>
                setDetails({ ...details, phone: e.target.value })
              }
            />
          </label>

          <label className="admin-cd-field">
            <span>
              <MessageCircle size={12} /> WhatsApp Number
            </span>
            <input
              type="text"
              placeholder="919876543210"
              value={details.whatsapp}
              onChange={(e) =>
                setDetails({ ...details, whatsapp: e.target.value })
              }
            />
          </label>

          <label className="admin-cd-field">
            <span>
              <Mail size={12} /> Email Address
            </span>
            <input
              required
              type="email"
              placeholder="hello@example.com"
              value={details.email}
              onChange={(e) =>
                setDetails({ ...details, email: e.target.value })
              }
            />
          </label>

          <label className="admin-cd-field">
            <span>
              <MapPin size={12} /> Office Address
            </span>
            <input
              required
              type="text"
              placeholder="Webmok, Rohtak, Haryana, India"
              value={details.address}
              onChange={(e) =>
                setDetails({ ...details, address: e.target.value })
              }
            />
          </label>

          <label className="admin-cd-field admin-cd-full">
            <span>Google Maps Link</span>
            <input
              type="url"
              placeholder="https://www.google.com/maps"
              value={details.mapLink}
              onChange={(e) =>
                setDetails({ ...details, mapLink: e.target.value })
              }
            />
          </label>
        </div>
      </form>

      {/* CONTACT SUBMISSIONS */}
      <div className="admin-contacts-header">
        <div>
          <span className="admin-contacts-kicker">
            <Users size={14} /> CONTACTS
          </span>
          <h1>Contact Submissions</h1>
          <p>View and manage messages sent from the Contact page.</p>
        </div>

        <label className="admin-contacts-search">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search contacts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
      </div>

      <div className="admin-contacts-list">
        {filtered.length === 0 ? (
          <div className="admin-contacts-empty">
            No contact submissions match your search.
          </div>
        ) : (
          filtered.map((item) => (
            <article className="admin-contact-card" key={item.id}>
              <div className="admin-contact-top">
                <div>
                  <h3>{item.name}</h3>
                  <span className="admin-contact-tag">{item.interest}</span>
                </div>
                <div className="admin-contact-actions">
                  <small>{item.date}</small>
                  <button
                    type="button"
                    className="admin-contact-delete"
                    onClick={() => handleDelete(item.id)}
                    aria-label="Delete contact"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              <p className="admin-contact-message">{item.message}</p>

              <div className="admin-contact-meta">
                <span>
                  <Mail size={14} /> {item.email}
                </span>
                <span>
                  <Phone size={14} /> {item.phone}
                </span>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
