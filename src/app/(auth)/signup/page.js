"use client";

import { useState } from "react";
import { signup } from "@/services/auth.api";
import { useRouter } from "next/navigation";
import Link from 'next/link';

export default function Signup() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await signup(form);
    setLoading(false);

    if (!res.error) {
      router.push("/dashboard");
    } else {
      alert(res.error);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .auth-root {
          font-family: 'IBM Plex Sans', Helvetica Neue, Helvetica, Arial, sans-serif;
          min-height: 100vh;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px 16px;
        }

        .auth-wrapper {
          width: 100%;
          max-width: 440px;
        }

        .auth-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 40px;
        }

        .auth-logo-icon {
          width: 36px;
          height: 36px;
          background: #7132f5;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .auth-logo-name {
          font-size: 18px;
          font-weight: 700;
          color: #101114;
          letter-spacing: -0.3px;
        }

        .auth-heading {
          font-size: 28px;
          font-weight: 700;
          color: #101114;
          letter-spacing: -0.5px;
          line-height: 1.29;
          margin-bottom: 8px;
        }

        .auth-sub {
          font-size: 15px;
          color: #9497a9;
          line-height: 1.5;
          margin-bottom: 32px;
        }

        .auth-sub a {
          color: #7132f5;
          text-decoration: none;
          font-weight: 500;
        }

        .auth-sub a:hover { text-decoration: underline; }

        .auth-form { display: flex; flex-direction: column; gap: 16px; }

        .auth-field { display: flex; flex-direction: column; gap: 6px; }

        .auth-label {
          font-size: 14px;
          font-weight: 500;
          color: #101114;
        }

        .auth-input-wrap { position: relative; display: flex; align-items: center; }

        .auth-input-icon {
          position: absolute;
          left: 14px;
          color: #9497a9;
          pointer-events: none;
          display: flex;
          align-items: center;
        }

        .auth-input {
          width: 100%;
          height: 48px;
          padding: 0 14px 0 42px;
          font-family: inherit;
          font-size: 15px;
          color: #101114;
          background: #ffffff;
          border: 1.5px solid #dedee5;
          border-radius: 12px;
          outline: none;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
          -webkit-appearance: none;
        }

        .auth-input::placeholder { color: #9497a9; }

        .auth-input:hover:not(:focus) { border-color: #686b82; }

        .auth-input:focus {
          border-color: #7132f5;
          box-shadow: 0 0 0 3px rgba(113, 50, 245, 0.10);
        }

        .auth-pw-toggle {
          position: absolute;
          right: 14px;
          background: none;
          border: none;
          cursor: pointer;
          color: #9497a9;
          display: flex;
          align-items: center;
          padding: 4px;
          border-radius: 6px;
          transition: color 0.15s ease;
        }

        .auth-pw-toggle:hover { color: #686b82; }

        .auth-btn {
          width: 100%;
          height: 48px;
          margin-top: 8px;
          background: #7132f5;
          color: #ffffff;
          font-family: inherit;
          font-size: 16px;
          font-weight: 600;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.15s ease, box-shadow 0.15s ease, transform 0.1s ease;
        }

        .auth-btn:hover:not(:disabled) {
          background: #5741d8;
          box-shadow: 0 4px 16px rgba(113, 50, 245, 0.28);
        }

        .auth-btn:active:not(:disabled) { transform: scale(0.99); }

        .auth-btn:disabled { opacity: 0.65; cursor: not-allowed; }

        .spinner {
          width: 18px;
          height: 18px;
          border: 2px solid rgba(255,255,255,0.35);
          border-top-color: #ffffff;
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
        }

        @keyframes spin { to { transform: rotate(360deg); } }

        .auth-terms {
          font-size: 12px;
          color: #9497a9;
          line-height: 1.6;
          text-align: center;
          margin-top: 4px;
        }

        .auth-terms a {
          color: #686b82;
          text-decoration: underline;
          text-underline-offset: 2px;
        }

        @media (max-width: 480px) {
          .auth-heading { font-size: 24px; }
        }
      `}</style>

      <div className="auth-root">
        <div className="auth-wrapper">

          <div className="auth-logo">
            <div className="auth-logo-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#ffffff">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </div>
            <span className="auth-logo-name">Taskify</span>
          </div>

          <h1 className="auth-heading">Create your account</h1>
          <p className="auth-sub">
            Already have an account? <Link href="/login">Sign in</Link>
          </p>

          <form onSubmit={handleSubmit} className="auth-form">

            <div className="auth-field">
              <label className="auth-label">Full name</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
                <input
                  className="auth-input"
                  placeholder="Yogesh."
                  autoComplete="name"
                  required
                  onChange={e => setForm({ ...form, name: e.target.value })}
                />
              </div>
            </div>

            <div className="auth-field">
              <label className="auth-label">Email address</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <input
                  className="auth-input"
                  type="email"
                  placeholder="yogesh@example.com"
                  autoComplete="email"
                  required
                  onChange={e => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>

            <div className="auth-field">
              <label className="auth-label">Password</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  className="auth-input"
                  type={showPassword ? "text" : "password"}
                  placeholder="Min. 8 characters"
                  autoComplete="new-password"
                  required
                  style={{ paddingRight: "44px" }}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                />
                <button
                  type="button"
                  className="auth-pw-toggle"
                  onClick={() => setShowPassword(v => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <button className="auth-btn" type="submit" disabled={loading}>
              {loading ? <span className="spinner" /> : "Create account"}
            </button>

            <p className="auth-terms">
              By creating an account you agree to our{" "}
              <a href="/terms">Terms of Service</a> and{" "}
              <a href="/privacy">Privacy Policy</a>.
            </p>

          </form>
        </div>
      </div>
    </>
  );
}