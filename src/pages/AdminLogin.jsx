
import { useState } from "react";
import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

import { getFirstAllowedRoute } from "../data/adminPermissions";
import "./AdminLogin.css";

export default function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  try {
    setLoading(true);

    const response = await fetch(
      `${import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || "https://webmokcourseai.onrender.com"}/api/admin/login`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Login failed");
    }

    const storage = rememberMe ? localStorage : sessionStorage;

    // Clear old admin session
    localStorage.removeItem("adminToken");
    sessionStorage.removeItem("adminToken");

    storage.setItem("adminToken", data.token);
    storage.setItem("adminData", JSON.stringify(data.admin));

    window.location.href = getFirstAllowedRoute(data.admin) || "/admin/dashboard";

  } catch (error) {
    setError(error.message || "Something went wrong");
  } finally {
    setLoading(false);
  }
};


  return (
    <main className="admin-login-page">

      <div className="admin-login-glow admin-glow-one"></div>
      <div className="admin-login-glow admin-glow-two"></div>
      <div className="admin-login-grid"></div>

      <div className="admin-login-container">

        {/* BRAND SECTION */}

        <div className="admin-login-brand">

          <div className="admin-brand-icon">
            <Sparkles size={25} />
          </div>

          <h2>
            Webmok<span>Studio</span>
          </h2>

        </div>

        {/* LOGIN CARD */}

        <section className="admin-login-card">

          <div className="admin-login-icon">
            <ShieldCheck size={30} />
          </div>

          <div className="admin-login-heading">

            <span className="admin-login-kicker">
              SECURE ADMIN ACCESS
            </span>

            <h1>
              Welcome <span>Back.</span>
            </h1>

            <p>
              Sign in to access your Seedance Studio
              administration dashboard.
            </p>

          </div>

          <form
            className="admin-login-form"
            onSubmit={handleSubmit}
          >

            {/* EMAIL */}

            <div className="admin-input-group">

              <label htmlFor="admin-email">
                Email Address
              </label>

              <div className="admin-input-wrapper">

                <Mail size={19} />

                <input
                  id="admin-email"
                  type="email"
                  placeholder="admin@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  autoComplete="username"
                  required
                />

              </div>

            </div>

            {/* PASSWORD */}

            <div className="admin-input-group">

              <div className="admin-password-label">
                <label htmlFor="admin-password">
                  Password
                </label>

                <a href="mailto:admin@example.com?subject=Admin%20Password%20Reset">
                  Forgot Password?
                </a>
              </div>

              <div className="admin-input-wrapper">

                <LockKeyhole size={19} />

                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="admin-password-toggle"
                  onClick={() =>
                    setShowPassword((prev) => !prev)
                  }
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>

              </div>

            </div>

            {/* REMEMBER ME */}

            <label className="admin-remember">

              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) =>
                  setRememberMe(e.target.checked)
                }
              />

              <span>Remember me</span>

            </label>

            {/* ERROR */}

            {error && (
              <div className="admin-login-error">
                {error}
              </div>
            )}

            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="admin-login-btn"
              disabled={loading}
            >

              {loading ? (
                <>
                  <span className="admin-login-spinner"></span>
                  Signing In...
                </>
              ) : (
                <>
                  Sign In to Dashboard
                  <ArrowRight size={19} />
                </>
              )}

            </button>

          </form>

          <div className="admin-login-divider">
            <span></span>
            <small>SECURE CONNECTION</small>
            <span></span>
          </div>

          <div className="admin-security-note">
            <ShieldCheck size={15} />
            Your admin session is protected.
          </div>

        </section>

        {/* FOOTER */}

        <footer className="admin-login-footer">
          © {new Date().getFullYear()} Seedance Studio.
          All rights reserved.
        </footer>

      </div>

    </main>
  );
}
