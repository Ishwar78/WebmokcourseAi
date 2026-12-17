
import { useEffect, useState } from "react";
import {
  MessageSquare,
  Search,
  Mail,
  Phone,
  Trash2,
  Calendar,
  Building2,
  Wallet,
  Eye,
  Download,
  X,
  Save,
  User,
  ClipboardList,
  FileText,
  CheckCircle2,
  Clock,
} from "lucide-react";

import {
  getAdminGeneralInquiries,
  updateGeneralInquiryStatus,
  deleteGeneralInquiry,
} from "../../lib/api";

import "./AdminInquiries.css";

const SOURCE_TABS = [
  { key: "all", label: "All Inquiries" },
  { key: "book-now", label: "Book Now" },
  { key: "home-hero", label: "Home Hero Form" },
  { key: "home-popup", label: "Home Inquiry Popup" },
  { key: "contact-page", label: "Contact Page" },
];

const STATUS_OPTIONS = [
  "New",
  "Contacted",
  "Reviewed",
  "Rejected",
];

export default function AdminInquiries() {
  const [activeSource, setActiveSource] = useState("all");
  const [inquiries, setInquiries] = useState([]);
  const [counts, setCounts] = useState({});
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [editingReasons, setEditingReasons] = useState({});
  const [savingId, setSavingId] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  // LOAD INQUIRIES
  const loadInquiries = async (source) => {
    setLoading(true);

    try {
      const res = await getAdminGeneralInquiries(source);

      const data = res.inquiries || [];

      setInquiries(data);
      setCounts(res.counts || {});

      const reasons = {};

      data.forEach((item) => {
        reasons[item._id] = item.reason || "";
      });

      setEditingReasons(reasons);

      setSelectedInquiry((current) => {
        if (!current) return null;

        return (
          data.find((item) => item._id === current._id) || null
        );
      });

    } catch (error) {
      console.error("Load Inquiries Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInquiries(activeSource);
  }, [activeSource]);

  // SEARCH FILTER
  const filtered = inquiries.filter((item) => {
    const q = search.toLowerCase().trim();

    if (!q) return true;

    return [
      item.name,
      item.subject,
      item.email,
      item.mobile,
      item.message,
      item.sourceLabel,
      item.company,
      item.budget,
      item.preferredDate,
      item.status,
      item.reason,
    ]
      .filter(Boolean)
      .some((value) =>
        String(value).toLowerCase().includes(q)
      );
  });

  // DATE FORMAT
  const formatDate = (iso) => {
    if (!iso) return "N/A";

    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };

  const formatDateTime = (iso) => {
    if (!iso) return "N/A";

    return new Date(iso).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  // STATUS CLASS
  const getStatusClass = (status) => {
    return String(status || "New")
      .toLowerCase()
      .replace(/\s+/g, "-");
  };

  // UPDATE STATUS AND REASON
  const handleSaveInquiry = async (item, newStatus = null) => {
    const status = newStatus || item.status || "New";
    const reason =
      editingReasons[item._id] ?? item.reason ?? "";

    setSavingId(item._id);

    try {
      const updated = await updateGeneralInquiryStatus(
        item._id,
        status,
        reason
      );

      const updatedItem = {
        ...item,
        ...(updated || {}),
        status,
        reason,
      };

      setInquiries((prev) =>
        prev.map((row) =>
          row._id === item._id ? updatedItem : row
        )
      );

      setSelectedInquiry((prev) =>
        prev?._id === item._id ? updatedItem : prev
      );

      alert("Inquiry updated successfully!");

    } catch (error) {
      console.error("Update Inquiry Error:", error);
      alert(error.message || "Could not update inquiry");
    } finally {
      setSavingId(null);
    }
  };

  // DROPDOWN STATUS UPDATE
  const handleStatusChange = async (item, status) => {
    setUpdatingId(item._id);

    try {
      const reason =
        editingReasons[item._id] ?? item.reason ?? "";

      const updated = await updateGeneralInquiryStatus(
        item._id,
        status,
        reason
      );

      const updatedItem = {
        ...item,
        ...(updated || {}),
        status,
        reason,
      };

      setInquiries((prev) =>
        prev.map((row) =>
          row._id === item._id ? updatedItem : row
        )
      );

      setSelectedInquiry((prev) =>
        prev?._id === item._id ? updatedItem : prev
      );

    } catch (error) {
      alert(error.message || "Could not update status");
    } finally {
      setUpdatingId(null);
    }
  };

  // DELETE INQUIRY
  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to permanently delete this inquiry?"
      )
    ) {
      return;
    }

    try {
      await deleteGeneralInquiry(id);

      setInquiries((prev) =>
        prev.filter((row) => row._id !== id)
      );

      setSelectedInquiry((prev) =>
        prev?._id === id ? null : prev
      );

      setCounts((prev) => ({
        ...prev,
        all: Math.max(0, (prev.all || 0) - 1),
        ...(activeSource !== "all"
          ? {
              [activeSource]: Math.max(
                0,
                (prev[activeSource] || 0) - 1
              ),
            }
          : {}),
      }));

    } catch (error) {
      alert(error.message || "Could not delete inquiry");
    }
  };

  // CSV EXPORT
  const exportCSV = () => {
    if (!filtered.length) {
      alert("No inquiries available to export!");
      return;
    }

    const headers = [
      "Name",
      "Email",
      "Mobile",
      "Source",
      "Subject",
      "Message",
      "Preferred Date",
      "Company",
      "Budget",
      "Status",
      "Admin Reason",
      "Created Date",
    ];

    const escapeCSV = (value) => {
      const text = String(value ?? "");
      return `"${text.replace(/"/g, '""')}"`;
    };

    const rows = filtered.map((item) => [
      item.name,
      item.email,
      item.mobile,
      item.sourceLabel,
      item.subject,
      item.message,
      item.preferredDate,
      item.company,
      item.budget,
      item.status || "New",
      editingReasons[item._id] ?? item.reason ?? "",
      item.createdAt
        ? new Date(item.createdAt).toLocaleString()
        : "",
    ]);

    const csvContent = [
      headers,
      ...rows,
    ]
      .map((row) => row.map(escapeCSV).join(","))
      .join("\r\n");

    const blob = new Blob(
      ["\uFEFF" + csvContent],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download =
      `webmok-general-inquiries-${activeSource}-${new Date()
        .toISOString()
        .slice(0, 10)}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <section className="admin-inquiries-page">

      {/* HEADER */}
      <div className="admin-inquiries-header">

        <div className="admin-inquiries-header-content">

          <span className="admin-inquiries-kicker">
            <MessageSquare size={15} />
            INQUIRY MANAGEMENT
          </span>

          <h1>Course, Booking &amp; Contact Inquiries</h1>

          <p>
            Manage all website inquiries, track leads and
            organize student follow-ups from one dashboard.
          </p>

          <div className="admin-inquiries-header-stats">

            <span>
              <ClipboardList size={15} />
              Total: <strong>{counts.all ?? inquiries.length}</strong>
            </span>

            <span>
              <CheckCircle2 size={15} />
              Showing: <strong>{filtered.length}</strong>
            </span>

          </div>

        </div>

        <div className="admin-inquiries-header-actions">

          <label className="admin-inquiries-search">

            <Search size={17} />

            <input
              type="text"
              placeholder="Search name, email, mobile..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                type="button"
                className="admin-inquiries-clear"
                onClick={() => setSearch("")}
              >
                <X size={15} />
              </button>
            )}

          </label>

          <button
            type="button"
            className="admin-inquiries-export"
            onClick={exportCSV}
          >
            <Download size={16} />
            Export CSV
          </button>

        </div>

      </div>

      {/* SOURCE TABS */}
      <div
        className="admin-inq-tabs"
        role="tablist"
        aria-label="Filter inquiries by source"
      >

        {SOURCE_TABS.map((tab) => (

          <button
            key={tab.key}
            type="button"
            className={`admin-inq-tab-btn ${
              activeSource === tab.key ? "active" : ""
            }`}
            onClick={() => setActiveSource(tab.key)}
          >

            <span>{tab.label}</span>

            <strong className="admin-inq-tab-count">
              {counts[tab.key] ?? 0}
            </strong>

          </button>

        ))}

      </div>

      {/* LIST HEADING */}
      <div className="admin-inquiries-list-heading">

        <div>
          <h2>
            {SOURCE_TABS.find(
              (tab) => tab.key === activeSource
            )?.label}
          </h2>

          <p>
            View, manage and update submitted inquiries.
          </p>
        </div>

        <span className="admin-inquiries-result-count">
          {filtered.length} Records
        </span>

      </div>

      {/* INQUIRIES LIST */}
      <div className="admin-inquiries-grid">

        {loading ? (

          <div className="admin-inquiries-empty">
            <span className="admin-inquiries-loader"></span>
            <p>Loading inquiries...</p>
          </div>

        ) : filtered.length === 0 ? (

          <div className="admin-inquiries-empty">

            <div className="admin-inquiries-empty-icon">
              <MessageSquare size={30} />
            </div>

            <h3>No Inquiries Found</h3>

            <p>
              No inquiries available for this source or search.
            </p>

          </div>

        ) : (

          filtered.map((item) => (

            <article
              className="admin-inquiry-card"
              key={item._id}
            >

              {/* CARD HEADER */}
              <div className="admin-inquiry-top">

                <div className="admin-inquiry-user">

                  <span className="admin-inquiry-source-tag">
                    {item.sourceLabel || item.source || "Website Inquiry"}
                  </span>

                  <h3>{item.name || "Unknown User"}</h3>

                  {item.subject && (
                    <span className="admin-inquiry-subject">
                      {item.subject}
                    </span>
                  )}

                </div>

                <div className="admin-inquiry-actions">

                  <span
                    className={`admin-inquiry-status-badge ${getStatusClass(
                      item.status
                    )}`}
                  >
                    {item.status || "New"}
                  </span>

                  <button
                    type="button"
                    className="admin-inquiry-view"
                    onClick={() => setSelectedInquiry(item)}
                    title="View Inquiry"
                  >
                    <Eye size={15} />
                    View
                  </button>

                  <button
                    type="button"
                    className="admin-inquiry-delete"
                    onClick={() => handleDelete(item._id)}
                    title="Delete Inquiry"
                  >
                    <Trash2 size={15} />
                  </button>

                </div>

              </div>

              {/* MESSAGE */}
              {item.message && (
                <div className="admin-inquiry-message">
                  <MessageSquare size={15} />
                  <p>{item.message}</p>
                </div>
              )}

              {/* CONTACT DETAILS */}
              <div className="admin-inquiry-meta">

                {item.email && (
                  <span>
                    <Mail size={14} />
                    {item.email}
                  </span>
                )}

                {item.mobile && (
                  <span>
                    <Phone size={14} />
                    {item.mobile}
                  </span>
                )}

                {item.preferredDate && (
                  <span>
                    <Calendar size={14} />
                    Preferred: {item.preferredDate}
                  </span>
                )}

                {item.company && (
                  <span>
                    <Building2 size={14} />
                    {item.company}
                  </span>
                )}

                {item.budget && (
                  <span>
                    <Wallet size={14} />
                    {item.budget}
                  </span>
                )}

                <span>
                  <Clock size={14} />
                  {formatDate(item.createdAt)}
                </span>

              </div>

              {/* ADMIN MANAGEMENT */}
              <div className="admin-inquiry-management">

                <div className="admin-inquiry-status-control">

                  <label>
                    <ClipboardList size={14} />
                    Inquiry Status
                  </label>

                  <select
                    value={item.status || "New"}
                    disabled={updatingId === item._id}
                    onChange={(e) =>
                      handleStatusChange(item, e.target.value)
                    }
                  >

                    {STATUS_OPTIONS.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}

                  </select>

                </div>

                <div className="admin-inquiry-reason-control">

                  <label>
                    <FileText size={14} />
                    Admin Reason / Follow-up Note
                  </label>

                  <input
                    type="text"
                    placeholder="Enter reason or follow-up details..."
                    value={
                      editingReasons[item._id] ??
                      item.reason ??
                      ""
                    }
                    onChange={(e) =>
                      setEditingReasons((prev) => ({
                        ...prev,
                        [item._id]: e.target.value,
                      }))
                    }
                  />

                </div>

                <button
                  type="button"
                  className="admin-inquiry-save"
                  disabled={savingId === item._id}
                  onClick={() => handleSaveInquiry(item)}
                >
                  <Save size={15} />

                  {savingId === item._id
                    ? "Saving..."
                    : "Save"}

                </button>

              </div>

            </article>

          ))

        )}

      </div>

      {/* VIEW INQUIRY MODAL */}
      {selectedInquiry && (

        <div
          className="admin-inquiry-modal-overlay"
          onClick={() => setSelectedInquiry(null)}
        >

          <div
            className="admin-inquiry-modal"
            onClick={(e) => e.stopPropagation()}
          >

            {/* MODAL HEADER */}
            <div className="admin-inquiry-modal-header">

              <div>

                <span className="admin-inquiries-kicker">
                  <Eye size={14} />
                  INQUIRY DETAILS
                </span>

                <h2>Inquiry Information</h2>

                <p>
                  Complete submitted information and admin management.
                </p>

              </div>

              <button
                type="button"
                className="admin-inquiry-modal-close"
                onClick={() => setSelectedInquiry(null)}
              >
                <X size={21} />
              </button>

            </div>

            {/* MODAL BODY */}
            <div className="admin-inquiry-modal-body">

              {/* USER */}
              <div className="admin-inquiry-modal-user">

                <div className="admin-inquiry-avatar">
                  <User size={27} />
                </div>

                <div>
                  <h3>{selectedInquiry.name}</h3>

                  <span>
                    {selectedInquiry.sourceLabel || "Website Inquiry"}
                  </span>
                </div>

              </div>

              {/* DETAILS GRID */}
              <div className="admin-inquiry-detail-grid">

                <div className="admin-inquiry-detail-item">
                  <span>
                    <Mail size={15} />
                    Email Address
                  </span>
                  <strong>
                    {selectedInquiry.email || "Not provided"}
                  </strong>
                </div>

                <div className="admin-inquiry-detail-item">
                  <span>
                    <Phone size={15} />
                    Mobile Number
                  </span>
                  <strong>
                    {selectedInquiry.mobile || "Not provided"}
                  </strong>
                </div>

                <div className="admin-inquiry-detail-item">
                  <span>
                    <MessageSquare size={15} />
                    Subject
                  </span>
                  <strong>
                    {selectedInquiry.subject || "N/A"}
                  </strong>
                </div>

                <div className="admin-inquiry-detail-item">
                  <span>
                    <Building2 size={15} />
                    Company
                  </span>
                  <strong>
                    {selectedInquiry.company || "N/A"}
                  </strong>
                </div>

                <div className="admin-inquiry-detail-item">
                  <span>
                    <Calendar size={15} />
                    Preferred Date
                  </span>
                  <strong>
                    {selectedInquiry.preferredDate || "N/A"}
                  </strong>
                </div>

                <div className="admin-inquiry-detail-item">
                  <span>
                    <Wallet size={15} />
                    Budget
                  </span>
                  <strong>
                    {selectedInquiry.budget || "N/A"}
                  </strong>
                </div>

                <div className="admin-inquiry-detail-item">
                  <span>
                    <ClipboardList size={15} />
                    Source
                  </span>
                  <strong>
                    {selectedInquiry.sourceLabel ||
                      selectedInquiry.source ||
                      "N/A"}
                  </strong>
                </div>

                <div className="admin-inquiry-detail-item">
                  <span>
                    <Clock size={15} />
                    Submitted On
                  </span>
                  <strong>
                    {formatDateTime(selectedInquiry.createdAt)}
                  </strong>
                </div>

                <div className="admin-inquiry-detail-item">
                  <span>
                    <CheckCircle2 size={15} />
                    Current Status
                  </span>
                  <strong
                    className={`admin-inquiry-status-text ${getStatusClass(
                      selectedInquiry.status
                    )}`}
                  >
                    {selectedInquiry.status || "New"}
                  </strong>
                </div>

              </div>

              {/* MESSAGE */}
              <div className="admin-inquiry-detail-message">

                <h4>
                  <MessageSquare size={16} />
                  Customer Message
                </h4>

                <p>
                  {selectedInquiry.message || "No message provided."}
                </p>

              </div>

              {/* ADMIN REASON */}
              <div className="admin-inquiry-detail-message admin-inquiry-reason-message">

                <h4>
                  <FileText size={16} />
                  Admin Reason / Follow-up
                </h4>

                <p>
                  {selectedInquiry.reason ||
                    "No admin note added yet."}
                </p>

              </div>

              {/* UPDATE FORM */}
              <div className="admin-inquiry-modal-edit">

                <label>Update Inquiry Status</label>

                <select
                  value={selectedInquiry.status || "New"}
                  disabled={updatingId === selectedInquiry._id}
                  onChange={(e) =>
                    handleStatusChange(
                      selectedInquiry,
                      e.target.value
                    )
                  }
                >

                  {STATUS_OPTIONS.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}

                </select>

                <label>Admin Reason / Follow-up Note</label>

                <textarea
                  rows={4}
                  placeholder="Write follow-up notes, contact details, rejection reason..."
                  value={
                    editingReasons[selectedInquiry._id] ??
                    selectedInquiry.reason ??
                    ""
                  }
                  onChange={(e) =>
                    setEditingReasons((prev) => ({
                      ...prev,
                      [selectedInquiry._id]: e.target.value,
                    }))
                  }
                />

                <button
                  type="button"
                  className="admin-inquiry-save admin-inquiry-modal-save"
                  disabled={savingId === selectedInquiry._id}
                  onClick={() =>
                    handleSaveInquiry(selectedInquiry)
                  }
                >

                  <Save size={16} />

                  {savingId === selectedInquiry._id
                    ? "Saving..."
                    : "Save Changes"}

                </button>

              </div>

            </div>

          </div>

        </div>

      )}

    </section>
  );
}
