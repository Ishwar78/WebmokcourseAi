
import { useEffect, useState } from "react";
import {
  Layers,
  Search,
  Mail,
  Phone,
  Trash2,
  Building2,
  Calendar,
  Eye,
  Download,
  X,
  Save,
  User,
  MessageSquare,
  ClipboardList,
  CheckCircle2,
  Clock,
  FileText,
} from "lucide-react";

import {
  getAdminPageInquiries,
  updatePageInquiryStatus,
  deletePageInquiry,
} from "../../lib/api";

import "./AdminPageInquiries.css";

const PAGE_FILTERS = [
  { key: "ai-tools", label: "AI Tools" },
  { key: "digital-marketing", label: "Digital Marketing" },
  { key: "web-development", label: "Web Development" },
  { key: "graphic-designing", label: "Graphic Designing" },
  { key: "video-editing", label: "Video Editing" },
];

const STATUS_OPTIONS = [
  "New",
  "Contacted",
  "Reviewed",
  "Rejected",
];

export default function AdminPageInquiries() {
  const [activePage, setActivePage] = useState("ai-tools");
  const [inquiries, setInquiries] = useState([]);
  const [counts, setCounts] = useState({});
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [editingReasons, setEditingReasons] = useState({});
  const [savingId, setSavingId] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  // Load inquiries
  const loadInquiries = async (pageKey) => {
    setLoading(true);

    try {
      const res = await getAdminPageInquiries(pageKey);

      setInquiries(res.inquiries || []);
      setCounts(res.counts || {});

      const reasons = {};

      (res.inquiries || []).forEach((item) => {
        reasons[item._id] = item.reason || "";
      });

      setEditingReasons(reasons);

      // Update selected modal if it is open
      setSelectedInquiry((current) => {
        if (!current) return null;

        return (
          (res.inquiries || []).find(
            (item) => item._id === current._id
          ) || null
        );
      });

    } catch (error) {
      console.error("Load Page Inquiries Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInquiries(activePage);
  }, [activePage]);

  // Search
  const filtered = inquiries.filter((item) => {
    const q = search.toLowerCase().trim();

    if (!q) return true;

    return [
      item.name,
      item.email,
      item.phone,
      item.interest,
      item.message,
      item.company,
      item.pageLabel,
      item.status,
      item.reason,
    ]
      .filter(Boolean)
      .some((val) => String(val).toLowerCase().includes(q));
  });

  // Date formatting
  const formatDate = (iso) => {
    if (!iso) return "N/A";

    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };

  // Status class
  const getStatusClass = (status) => {
    return String(status || "New")
      .toLowerCase()
      .replace(/\s+/g, "-");
  };

  // Save status and reason
  const handleSaveInquiry = async (item, newStatus = null) => {
    const status = newStatus || item.status || "New";
    const reason = editingReasons[item._id] ?? item.reason ?? "";

    setSavingId(item._id);

    try {
      const updated = await updatePageInquiryStatus(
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

  // Update dropdown status
  const handleStatusChange = async (item, status) => {
    setUpdatingId(item._id);

    try {
      const reason = editingReasons[item._id] ?? item.reason ?? "";

      const updated = await updatePageInquiryStatus(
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

  // Delete inquiry
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this inquiry?")) {
      return;
    }

    try {
      await deletePageInquiry(id);

      setInquiries((prev) =>
        prev.filter((row) => row._id !== id)
      );

      setSelectedInquiry((prev) =>
        prev?._id === id ? null : prev
      );

      setCounts((prev) => ({
        ...prev,
        all: Math.max(0, (prev.all || 0) - 1),
        ...(activePage !== "all"
          ? {
              [activePage]: Math.max(
                0,
                (prev[activePage] || 0) - 1
              ),
            }
          : {}),
      }));

    } catch (error) {
      alert(error.message || "Could not delete inquiry");
    }
  };

  // CSV Export
  const exportCSV = () => {
    if (!filtered.length) {
      alert("No inquiries available to export!");
      return;
    }

    const headers = [
      "Name",
      "Email",
      "Phone",
      "Page",
      "Interest",
      "Company",
      "Message",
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
      item.phone,
      item.pageLabel,
      item.interest,
      item.company,
      item.message,
      item.status,
      editingReasons[item._id] ?? item.reason,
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

    // UTF-8 BOM for Excel
    const blob = new Blob(
      ["\uFEFF" + csvContent],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = `webmok-inquiries-${activePage}-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <section className="admin-page-inquiries">

      {/* HEADER */}
      <div className="admin-pi-header">

        <div className="admin-pi-header-content">

          <span className="admin-pi-kicker">
            <Layers size={15} />
            NAVBAR PAGE INQUIRIES
          </span>

          <h1>Course &amp; Service Page Inquiries</h1>

          <p>
            Manage your course inquiries, track student
            responses and organize your leads.
          </p>

          <div className="admin-pi-header-stats">

            <span>
              <ClipboardList size={15} />
              Total Inquiries: <strong>{counts.all ?? inquiries.length}</strong>
            </span>

            <span>
              <CheckCircle2 size={15} />
              Showing: <strong>{filtered.length}</strong>
            </span>

          </div>

        </div>

        <div className="admin-pi-header-actions">

          <label className="admin-pi-search">
            <Search size={17} />

            <input
              type="text"
              placeholder="Search name, email, course..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="admin-pi-clear-search"
              >
                <X size={15} />
              </button>
            )}
          </label>

          <button
            type="button"
            className="admin-pi-export-btn"
            onClick={exportCSV}
          >
            <Download size={16} />
            Export CSV
          </button>

        </div>

      </div>

      {/* PAGE FILTERS */}
      <div className="admin-pi-filters">

        {PAGE_FILTERS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`admin-pi-filter-btn ${
              activePage === tab.key ? "active" : ""
            }`}
            onClick={() => setActivePage(tab.key)}
          >
            <span>{tab.label}</span>

            <strong className="admin-pi-count">
              {counts[tab.key] ?? 0}
            </strong>

          </button>
        ))}

        <button
          type="button"
          className={`admin-pi-filter-btn ${
            activePage === "all" ? "active" : ""
          }`}
          onClick={() => setActivePage("all")}
        >
          <span>All Pages</span>

          <strong className="admin-pi-count">
            {counts.all ?? 0}
          </strong>
        </button>

      </div>

      {/* LIST INFORMATION */}
      <div className="admin-pi-list-heading">

        <div>
          <h2>
            {activePage === "all"
              ? "All Page Inquiries"
              : PAGE_FILTERS.find(
                  (p) => p.key === activePage
                )?.label + " Inquiries"}
          </h2>

          <p>
            Manage status, add follow-up reasons and view details.
          </p>
        </div>

        <span className="admin-pi-result-count">
          {filtered.length} Records
        </span>

      </div>

      {/* INQUIRIES */}
      <div className="admin-pi-grid">

        {loading ? (

          <div className="admin-pi-empty">
            <span className="admin-pi-loader"></span>
            <p>Loading inquiries...</p>
          </div>

        ) : filtered.length === 0 ? (

          <div className="admin-pi-empty">
            <div className="admin-pi-empty-icon">
              <MessageSquare size={30} />
            </div>

            <h3>No Inquiries Found</h3>

            <p>
              No inquiries available for this category or search.
            </p>
          </div>

        ) : (

          filtered.map((item) => (

            <article className="admin-pi-card" key={item._id}>

              {/* CARD TOP */}
              <div className="admin-pi-card-top">

                <div className="admin-pi-user-info">

                  <span className="admin-pi-page-tag">
                    {item.pageLabel || activePage}
                  </span>

                  <h3>{item.name || "Unknown User"}</h3>

                  {item.interest && (
                    <span className="admin-pi-interest">
                      {item.interest}
                    </span>
                  )}

                </div>

                <div className="admin-pi-card-actions">

                  <span
                    className={`admin-pi-status-badge ${getStatusClass(
                      item.status
                    )}`}
                  >
                    {item.status || "New"}
                  </span>

                  <button
                    type="button"
                    className="admin-pi-view-btn"
                    onClick={() => setSelectedInquiry(item)}
                    title="View Inquiry"
                  >
                    <Eye size={15} />
                    View
                  </button>

                  <button
                    type="button"
                    className="admin-pi-delete"
                    onClick={() => handleDelete(item._id)}
                    title="Delete Inquiry"
                  >
                    <Trash2 size={15} />
                  </button>

                </div>

              </div>

              {/* MESSAGE */}
              {item.message && (
                <div className="admin-pi-message">
                  <MessageSquare size={15} />
                  <p>{item.message}</p>
                </div>
              )}

              {/* META */}
              <div className="admin-pi-meta">

                {item.email && (
                  <span>
                    <Mail size={14} />
                    {item.email}
                  </span>
                )}

                {item.phone && (
                  <span>
                    <Phone size={14} />
                    {item.phone}
                  </span>
                )}

                {item.company && (
                  <span>
                    <Building2 size={14} />
                    {item.company}
                  </span>
                )}

                <span>
                  <Calendar size={14} />
                  {formatDate(item.createdAt)}
                </span>

              </div>

              {/* ADMIN MANAGEMENT */}
              <div className="admin-pi-management">

                <div className="admin-pi-status-control">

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

                <div className="admin-pi-reason-control">

                  <label>
                    <FileText size={14} />
                    Admin Reason / Follow-up Note
                  </label>

                  <input
                    type="text"
                    placeholder="Enter reason, follow-up note..."
                    value={
                      editingReasons[item._id] ?? item.reason ?? ""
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
                  className="admin-pi-save-btn"
                  disabled={savingId === item._id}
                  onClick={() => handleSaveInquiry(item)}
                >
                  <Save size={15} />
                  {savingId === item._id ? "Saving..." : "Save"}
                </button>

              </div>

            </article>

          ))

        )}

      </div>

      {/* VIEW DETAILS MODAL */}
      {selectedInquiry && (

        <div
          className="admin-pi-modal-overlay"
          onClick={() => setSelectedInquiry(null)}
        >

          <div
            className="admin-pi-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="admin-pi-modal-header">

              <div>
                <span className="admin-pi-kicker">
                  <Eye size={14} />
                  INQUIRY DETAILS
                </span>

                <h2>Student Inquiry</h2>
                <p>Complete inquiry information and management.</p>
              </div>

              <button
                type="button"
                className="admin-pi-modal-close"
                onClick={() => setSelectedInquiry(null)}
              >
                <X size={21} />
              </button>

            </div>

            <div className="admin-pi-modal-body">

              <div className="admin-pi-modal-user">

                <div className="admin-pi-avatar">
                  <User size={27} />
                </div>

                <div>
                  <h3>{selectedInquiry.name}</h3>
                  <span>
                    {selectedInquiry.pageLabel || "Course Inquiry"}
                  </span>
                </div>

              </div>

              <div className="admin-pi-detail-grid">

                <div className="admin-pi-detail-item">
                  <span><Mail size={15} /> Email Address</span>
                  <strong>{selectedInquiry.email || "Not provided"}</strong>
                </div>

                <div className="admin-pi-detail-item">
                  <span><Phone size={15} /> Phone Number</span>
                  <strong>{selectedInquiry.phone || "Not provided"}</strong>
                </div>

                <div className="admin-pi-detail-item">
                  <span><Layers size={15} /> Course / Page</span>
                  <strong>
                    {selectedInquiry.interest ||
                      selectedInquiry.pageLabel ||
                      "N/A"}
                  </strong>
                </div>

                <div className="admin-pi-detail-item">
                  <span><Building2 size={15} /> Company</span>
                  <strong>{selectedInquiry.company || "N/A"}</strong>
                </div>

                <div className="admin-pi-detail-item">
                  <span><Calendar size={15} /> Submitted On</span>
                  <strong>{formatDate(selectedInquiry.createdAt)}</strong>
                </div>

                <div className="admin-pi-detail-item">
                  <span><Clock size={15} /> Current Status</span>
                  <strong
                    className={`admin-pi-status-text ${getStatusClass(
                      selectedInquiry.status
                    )}`}
                  >
                    {selectedInquiry.status || "New"}
                  </strong>
                </div>

              </div>

              <div className="admin-pi-detail-message">

                <h4>
                  <MessageSquare size={16} />
                  Student Message
                </h4>

                <p>
                  {selectedInquiry.message || "No message provided."}
                </p>

              </div>

              <div className="admin-pi-detail-message admin-pi-detail-reason">

                <h4>
                  <FileText size={16} />
                  Admin Reason / Follow-up
                </h4>

                <p>
                  {selectedInquiry.reason || "No admin note added yet."}
                </p>

              </div>

              {/* MODAL STATUS */}
              <div className="admin-pi-modal-edit">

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
                  placeholder="Write follow-up details, rejection reason or contact notes..."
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
                  className="admin-pi-save-btn admin-pi-modal-save"
                  disabled={savingId === selectedInquiry._id}
                  onClick={() => handleSaveInquiry(selectedInquiry)}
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
