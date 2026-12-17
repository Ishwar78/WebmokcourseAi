import { useEffect, useState } from "react";
import {
  ShieldCheck,
  UserPlus,
  Pencil,
  Trash2,
  CheckCircle2,
  AlertCircle,
  X,
  Lock,
  Unlock,
} from "lucide-react";
import {
  getAdminRoleUsers,
  createAdminRoleUser,
  updateAdminRoleUser,
  deleteAdminRoleUser,
} from "../../lib/api";
import { ADMIN_SECTIONS } from "../../data/adminPermissions";
import "./AdminRoles.css";

const ASSIGNABLE_SECTIONS = ADMIN_SECTIONS.filter((s) => s.key !== "roles");

export default function AdminRoles({ currentAdmin }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [editingIsSuper, setEditingIsSuper] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [roleName, setRoleName] = useState("");
  const [permissions, setPermissions] = useState(["overview"]);
  const [isActive, setIsActive] = useState(true);
  const [status, setStatus] = useState({ type: "", message: "" });

  const loadUsers = async () => {
    setLoading(true);
    try {
      const list = await getAdminRoleUsers();
      setUsers(list);
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Could not load role users",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setEditingIsSuper(false);
    setName("");
    setEmail("");
    setPassword("");
    setRoleName("");
    setPermissions(["overview"]);
    setIsActive(true);
  };

  const togglePermission = (key) => {
    setPermissions((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const handleSelectAll = () => {
    setPermissions(ASSIGNABLE_SECTIONS.map((s) => s.key));
  };

  const handleClearAll = () => {
    setPermissions([]);
  };

  const handleEdit = (user) => {
    setStatus({ type: "", message: "" });
    setEditingId(user._id);
    setEditingIsSuper(user.isSuperAdmin !== false);
    setName(user.name || "");
    setEmail(user.email || "");
    setPassword("");
    setRoleName(user.roleName || "");
    setPermissions(Array.isArray(user.permissions) ? user.permissions : []);
    setIsActive(user.isActive !== false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedRoleName = roleName.trim() || "Staff";

    if (!trimmedName || !trimmedEmail) {
      setStatus({
        type: "error",
        message: "Name and email are required.",
      });
      return;
    }

    if (!editingId && password.length < 6) {
      setStatus({
        type: "error",
        message: "Password must be at least 6 characters.",
      });
      return;
    }

    if (!editingIsSuper && permissions.length === 0) {
      setStatus({
        type: "error",
        message: "Please select at least one dashboard button for this role.",
      });
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        const payload = {
          name: trimmedName,
          email: trimmedEmail,
          roleName: trimmedRoleName,
          permissions,
          isActive,
        };
        if (password.trim()) {
          payload.password = password;
        }
        const res = await updateAdminRoleUser(editingId, payload);
        setUsers((prev) =>
          prev.map((u) => (u._id === editingId ? res.user : u))
        );
        setStatus({
          type: "success",
          message: res.message || "Role user updated successfully!",
        });
        resetForm();
      } else {
        const res = await createAdminRoleUser({
          name: trimmedName,
          email: trimmedEmail,
          password,
          roleName: trimmedRoleName,
          permissions,
          isActive,
        });
        setUsers((prev) => [...prev, res.user]);
        setStatus({
          type: "success",
          message:
            res.message ||
            "Role user created! They can now login from /admin/login.",
        });
        resetForm();
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Could not save role user",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (user) => {
    setStatus({ type: "", message: "" });
    try {
      const res = await updateAdminRoleUser(user._id, {
        isActive: !(user.isActive !== false),
      });
      setUsers((prev) =>
        prev.map((u) => (u._id === user._id ? res.user : u))
      );
      setStatus({
        type: "success",
        message: res.user.isActive
          ? `${res.user.name} account activated.`
          : `${res.user.name} account disabled.`,
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Could not update status",
      });
    }
  };

  const handleDelete = async (user) => {
    if (!window.confirm(`Delete user "${user.name}" (${user.email})?`)) return;
    setStatus({ type: "", message: "" });
    try {
      await deleteAdminRoleUser(user._id);
      setUsers((prev) => prev.filter((u) => u._id !== user._id));
      if (editingId === user._id) resetForm();
      setStatus({
        type: "success",
        message: "Role user deleted successfully.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Could not delete role user",
      });
    }
  };

  const labelMap = Object.fromEntries(
    ADMIN_SECTIONS.map((s) => [s.key, s.label])
  );

  return (
    <div className="admin-roles-page">
      <div className="admin-roles-header">
        <div>
          <span className="admin-roles-kicker">
            <ShieldCheck size={14} />
            ROLE &amp; ACCESS CONTROL
          </span>
          <h1>Role Management</h1>
          <p>
            Create team accounts and choose which sidebar buttons they see when
            they log in through <code>/admin/login</code>.
          </p>
        </div>
      </div>

      {status.message && (
        <div className={`admin-roles-alert ${status.type}`}>
          {status.type === "success" ? (
            <CheckCircle2 size={17} />
          ) : (
            <AlertCircle size={17} />
          )}
          <span>{status.message}</span>
        </div>
      )}

      <form className="admin-roles-form" onSubmit={handleSubmit}>
        <div className="admin-roles-form-head">
          <h2>{editingId ? "Edit Role User" : "Create New Role User"}</h2>
          {editingId && (
            <button
              type="button"
              className="admin-roles-cancel"
              onClick={resetForm}
            >
              <X size={15} />
              Cancel Edit
            </button>
          )}
        </div>

        <div className="admin-roles-grid">
          <label className="admin-roles-field">
            <span>Full Name *</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rahul Sharma"
              required
            />
          </label>

          <label className="admin-roles-field">
            <span>Role Name / Title *</span>
            <input
              type="text"
              value={roleName}
              onChange={(e) => setRoleName(e.target.value)}
              placeholder="e.g. Blog Manager, Inquiry Support"
              disabled={editingIsSuper}
            />
          </label>

          <label className="admin-roles-field">
            <span>Login Email *</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. rahul@webmok.com"
              required
            />
          </label>

          <label className="admin-roles-field">
            <span>
              {editingId ? "New Password (optional)" : "Login Password *"}
            </span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={
                editingId
                  ? "Leave blank to keep current password"
                  : "Minimum 6 characters"
              }
              required={!editingId}
            />
          </label>
        </div>

        {!editingIsSuper ? (
          <div className="admin-roles-perms-box">
            <div className="admin-roles-perms-head">
              <div>
                <strong>Assigned Dashboard Buttons</strong>
                <small>
                  Only the selected buttons will appear in this user&apos;s
                  dashboard.
                </small>
              </div>
              <div className="admin-roles-perms-actions">
                <button type="button" onClick={handleSelectAll}>
                  Select All
                </button>
                <button type="button" onClick={handleClearAll}>
                  Clear
                </button>
              </div>
            </div>

            <div className="admin-roles-perms-grid">
              {ASSIGNABLE_SECTIONS.map((sec) => {
                const checked = permissions.includes(sec.key);
                return (
                  <label
                    key={sec.key}
                    className={`admin-roles-perm-chip ${
                      checked ? "checked" : ""
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => togglePermission(sec.key)}
                    />
                    <span>{sec.label}</span>
                  </label>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="admin-roles-super-note">
            <ShieldCheck size={17} />
            <span>
              Primary Super Admin automatically has access to all dashboard
              sections including Role Management.
            </span>
          </div>
        )}

        <div className="admin-roles-form-footer">
          <label className="admin-roles-active-toggle">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              disabled={
                editingId &&
                currentAdmin &&
                String(editingId) === String(currentAdmin.id)
              }
            />
            <span>Account Active (can login)</span>
          </label>

          <button
            type="submit"
            className="admin-roles-submit"
            disabled={saving}
          >
            <UserPlus size={16} />
            {saving
              ? "Saving..."
              : editingId
              ? "Update Role User"
              : "Create Role User"}
          </button>
        </div>
      </form>

      <div className="admin-roles-list-wrap">
        <h2>Assigned Users &amp; Roles ({users.length})</h2>

        {loading ? (
          <p className="admin-roles-empty">Loading role users...</p>
        ) : users.length === 0 ? (
          <p className="admin-roles-empty">No admin users found.</p>
        ) : (
          <div className="admin-roles-list">
            {users.map((user) => {
              const isSelf =
                currentAdmin && String(user._id) === String(currentAdmin.id);
              const isSuper = user.isSuperAdmin !== false;

              return (
                <div key={user._id} className="admin-roles-card">
                  <div className="admin-roles-card-top">
                    <div className="admin-roles-user-info">
                      <div className="admin-roles-avatar">
                        {(user.name || "A").charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="admin-roles-name-row">
                          <strong>{user.name}</strong>
                          <span
                            className={`admin-roles-badge ${
                              isSuper ? "super" : "custom"
                            }`}
                          >
                            {isSuper ? "Super Admin" : user.roleName || "Staff"}
                          </span>
                          <span
                            className={`admin-roles-status ${
                              user.isActive !== false ? "active" : "disabled"
                            }`}
                          >
                            {user.isActive !== false ? "Active" : "Disabled"}
                          </span>
                          {isSelf && (
                            <span className="admin-roles-you">You</span>
                          )}
                        </div>
                        <small>{user.email}</small>
                      </div>
                    </div>

                    <div className="admin-roles-card-actions">
                      <button
                        type="button"
                        className="admin-roles-icon-btn"
                        onClick={() => handleEdit(user)}
                        title="Edit user & permissions"
                      >
                        <Pencil size={15} />
                        <span>Edit</span>
                      </button>

                      {!isSelf && !isSuper && (
                        <>
                          <button
                            type="button"
                            className="admin-roles-icon-btn"
                            onClick={() => handleToggleActive(user)}
                            title={
                              user.isActive !== false
                                ? "Disable login"
                                : "Enable login"
                            }
                          >
                            {user.isActive !== false ? (
                              <Lock size={15} />
                            ) : (
                              <Unlock size={15} />
                            )}
                            <span>
                              {user.isActive !== false ? "Disable" : "Enable"}
                            </span>
                          </button>

                          <button
                            type="button"
                            className="admin-roles-icon-btn danger"
                            onClick={() => handleDelete(user)}
                            title="Delete user"
                          >
                            <Trash2 size={15} />
                            <span>Delete</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="admin-roles-card-perms">
                    {isSuper ? (
                      <span className="admin-roles-perm-tag all">
                        All Dashboard Sections + Role Management
                      </span>
                    ) : user.permissions && user.permissions.length > 0 ? (
                      user.permissions.map((perm) => (
                        <span key={perm} className="admin-roles-perm-tag">
                          {labelMap[perm] || perm}
                        </span>
                      ))
                    ) : (
                      <span className="admin-roles-perm-tag none">
                        No buttons assigned
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

