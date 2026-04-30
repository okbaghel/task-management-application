"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createProject, getProjects } from "@/services/project.api";

export default function DashboardPage() {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const loadProjects = async () => {
    const result = await getProjects();
    setProjects(Array.isArray(result) ? result : []);
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const onCreate = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setLoading(true);
    const result = await createProject({ name: name.trim() });
    setLoading(false);

    if (result.error) {
      alert(result.error);
      return;
    }

    setName("");
    loadProjects();
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .dash-root {
          font-family: 'IBM Plex Sans', Helvetica Neue, Helvetica, Arial, sans-serif;
          min-height: 100vh;
          background: #f7f7fb;
          padding: 48px 16px 64px;
        }

        .dash-inner {
          width: 100%;
          max-width: 720px;
          margin: 0 auto;
        }

        /* ── Page header ── */
        .dash-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 28px;
          gap: 12px;
          flex-wrap: wrap;
        }

        .dash-title-group {}

        .dash-eyebrow {
          font-size: 12px;
          font-weight: 600;
          color: #7132f5;
          letter-spacing: 0.6px;
          text-transform: uppercase;
          margin-bottom: 4px;
        }

        .dash-title {
          font-size: 28px;
          font-weight: 700;
          color: #101114;
          letter-spacing: -0.5px;
          line-height: 1.2;
        }

        .dash-count-badge {
          display: inline-flex;
          align-items: center;
          background: rgba(113, 50, 245, 0.08);
          color: #7132f5;
          font-size: 13px;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: 9999px;
          margin-bottom: 6px;
          border: 1px solid rgba(113, 50, 245, 0.14);
        }

        /* ── Create form card ── */
        .dash-form-card {
          background: #ffffff;
          border: 1px solid #dedee5;
          border-radius: 16px;
          padding: 20px;
          margin-bottom: 24px;
          box-shadow: rgba(0,0,0,0.03) 0px 4px 24px;
        }

        .dash-form-label {
          font-size: 13px;
          font-weight: 600;
          color: #101114;
          margin-bottom: 10px;
          display: block;
        }

        .dash-form-row {
          display: flex;
          gap: 10px;
          align-items: center;
        }

        .dash-input-wrap {
          flex: 1;
          position: relative;
          display: flex;
          align-items: center;
        }

        .dash-input-icon {
          position: absolute;
          left: 14px;
          color: #9497a9;
          pointer-events: none;
          display: flex;
          align-items: center;
        }

        .dash-input {
          width: 100%;
          height: 44px;
          padding: 0 14px 0 40px;
          font-family: inherit;
          font-size: 14px;
          color: #101114;
          background: #f7f7fb;
          border: 1.5px solid #dedee5;
          border-radius: 10px;
          outline: none;
          transition: border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
          -webkit-appearance: none;
        }

        .dash-input::placeholder { color: #9497a9; }

        .dash-input:hover:not(:focus) {
          border-color: #686b82;
          background: #ffffff;
        }

        .dash-input:focus {
          border-color: #7132f5;
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(113, 50, 245, 0.10);
        }

        .dash-create-btn {
          height: 44px;
          padding: 0 20px;
          font-family: inherit;
          font-size: 14px;
          font-weight: 600;
          color: #ffffff;
          background: #7132f5;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          white-space: nowrap;
          flex-shrink: 0;
          transition: background 0.15s ease, box-shadow 0.15s ease, transform 0.1s ease;
        }

        .dash-create-btn:hover:not(:disabled) {
          background: #5741d8;
          box-shadow: 0 4px 14px rgba(113, 50, 245, 0.30);
        }

        .dash-create-btn:active:not(:disabled) { transform: scale(0.98); }

        .dash-create-btn:disabled {
          opacity: 0.60;
          cursor: not-allowed;
        }

        /* spinner */
        .spinner {
          width: 14px;
          height: 14px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
          flex-shrink: 0;
        }

        @keyframes spin { to { transform: rotate(360deg); } }

        /* ── Section label ── */
        .dash-section-label {
          font-size: 12px;
          font-weight: 600;
          color: #9497a9;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          margin-bottom: 10px;
          padding: 0 2px;
        }

        /* ── Project list ── */
        .dash-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .dash-project-link {
          display: block;
          text-decoration: none;
          background: #ffffff;
          border: 1px solid #dedee5;
          border-radius: 14px;
          padding: 16px 20px;
          box-shadow: rgba(0,0,0,0.02) 0px 2px 12px;
          transition: border-color 0.15s ease, box-shadow 0.15s ease, transform 0.1s ease;
        }

        .dash-project-link:hover {
          border-color: rgba(113, 50, 245, 0.35);
          box-shadow: 0 4px 20px rgba(113, 50, 245, 0.10);
          transform: translateY(-1px);
        }

        .dash-project-link:active { transform: translateY(0); }

        .dash-project-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 8px;
        }

        .dash-project-name-row {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .dash-project-avatar {
          width: 34px;
          height: 34px;
          border-radius: 9px;
          background: rgba(113, 50, 245, 0.10);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: #7132f5;
          font-size: 15px;
          font-weight: 700;
        }

        .dash-project-name {
          font-size: 15px;
          font-weight: 600;
          color: #101114;
          letter-spacing: -0.2px;
        }

        .dash-chevron {
          color: #9497a9;
          transition: color 0.15s ease, transform 0.15s ease;
          flex-shrink: 0;
        }

        .dash-project-link:hover .dash-chevron {
          color: #7132f5;
          transform: translateX(2px);
        }

        .dash-project-meta {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .dash-meta-item {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 12px;
          font-weight: 500;
          color: #9497a9;
        }

        .dash-meta-item svg { flex-shrink: 0; }

        /* ── Empty state ── */
        .dash-empty {
          background: #ffffff;
          border: 1.5px dashed #dedee5;
          border-radius: 16px;
          padding: 48px 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          text-align: center;
        }

        .dash-empty-icon {
          width: 48px;
          height: 48px;
          background: rgba(113, 50, 245, 0.08);
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #7132f5;
        }

        .dash-empty-title {
          font-size: 15px;
          font-weight: 600;
          color: #101114;
        }

        .dash-empty-sub {
          font-size: 13px;
          color: #9497a9;
          line-height: 1.5;
          max-width: 280px;
        }

        /* ── Responsive ── */
        @media (max-width: 640px) {
          .dash-root { padding: 32px 12px 48px; }
          .dash-title { font-size: 22px; }
          .dash-form-row { flex-direction: column; }
          .dash-create-btn { width: 100%; justify-content: center; height: 46px; }
          .dash-input { height: 46px; }
        }
      `}</style>

      <main className="dash-root">
        <div className="dash-inner">

          {/* Page header */}
          <div className="dash-header">
            <div className="dash-title-group">
              <div className="dash-eyebrow">Workspace</div>
              <h1 className="dash-title">Projects</h1>
            </div>
            {projects.length > 0 && (
              <span className="dash-count-badge">
                {projects.length} {projects.length === 1 ? "project" : "projects"}
              </span>
            )}
          </div>

          {/* Create form */}
          <div className="dash-form-card">
            <span className="dash-form-label">New project</span>
            <form onSubmit={onCreate} className="dash-form-row">
              <div className="dash-input-wrap">
                <span className="dash-input-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
                  </svg>
                </span>
                <input
                  className="dash-input"
                  placeholder="Enter project name…"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <button className="dash-create-btn" disabled={loading}>
                {loading ? (
                  <><span className="spinner" /> Creating…</>
                ) : (
                  <>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                    </svg>
                    Create
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Project list */}
          {projects.length > 0 ? (
            <>
              <div className="dash-section-label">All projects</div>
              <div className="dash-list">
                {projects.map((project) => (
                  <Link
                    key={project._id}
                    href={`/projects/${project._id}`}
                    className="dash-project-link"
                  >
                    <div className="dash-project-top">
                      <div className="dash-project-name-row">
                        <div className="dash-project-avatar">
                          {project.name?.charAt(0)?.toUpperCase() || "P"}
                        </div>
                        <span className="dash-project-name">{project.name}</span>
                      </div>
                      <svg className="dash-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 18l6-6-6-6"/>
                      </svg>
                    </div>
                    <div className="dash-project-meta">
                      <span className="dash-meta-item">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                        </svg>
                        {project.admin?.name || "Unknown"}
                      </span>
                      <span className="dash-meta-item">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                        </svg>
                        {project.members?.length || 0} {project.members?.length === 1 ? "member" : "members"}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          ) : (
            <div className="dash-empty">
              <div className="dash-empty-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
                </svg>
              </div>
              <div className="dash-empty-title">No projects yet</div>
              <div className="dash-empty-sub">Create your first project above to get started with your team.</div>
            </div>
          )}

        </div>
      </main>
    </>
  );
}