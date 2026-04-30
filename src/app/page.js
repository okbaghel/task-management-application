import Link from "next/link";

export default function Home() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .home-root {
          font-family: 'IBM Plex Sans', Helvetica Neue, Helvetica, Arial, sans-serif;
          min-height: 100vh;
          background: #ffffff;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 24px 16px;
          position: relative;
          overflow: hidden;
        }

        /* Subtle background orb */
        .home-root::before {
          content: '';
          position: absolute;
          top: -160px;
          left: 50%;
          transform: translateX(-50%);
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(113,50,245,0.07) 0%, transparent 70%);
          pointer-events: none;
          z-index: 0;
        }

        .home-inner {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 560px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 0;
        }

        /* Badge */
        .home-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(113, 50, 245, 0.08);
          color: #7132f5;
          font-size: 13px;
          font-weight: 500;
          padding: 5px 12px;
          border-radius: 9999px;
          margin-bottom: 24px;
          border: 1px solid rgba(113, 50, 245, 0.15);
        }

        .home-badge-dot {
          width: 6px;
          height: 6px;
          background: #7132f5;
          border-radius: 50%;
        }

        /* Heading */
        .home-heading {
          font-size: 48px;
          font-weight: 700;
          color: #101114;
          letter-spacing: -1px;
          line-height: 1.17;
          margin-bottom: 20px;
        }

        .home-heading span {
          color: #7132f5;
        }

        /* Subtext */
        .home-sub {
          font-size: 17px;
          font-weight: 400;
          color: #9497a9;
          line-height: 1.6;
          max-width: 420px;
          margin-bottom: 40px;
        }

        /* CTA row */
        .home-cta {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          justify-content: center;
        }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #7132f5;
          color: #ffffff;
          font-family: inherit;
          font-size: 15px;
          font-weight: 600;
          padding: 13px 24px;
          border-radius: 12px;
          text-decoration: none;
          transition: background 0.15s ease, box-shadow 0.15s ease, transform 0.1s ease;
          white-space: nowrap;
        }

        .btn-primary:hover {
          background: #5741d8;
          box-shadow: 0 4px 20px rgba(113, 50, 245, 0.30);
        }

        .btn-primary:active { transform: scale(0.98); }

        .btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #ffffff;
          color: #5741d8;
          font-family: inherit;
          font-size: 15px;
          font-weight: 500;
          padding: 13px 24px;
          border-radius: 12px;
          border: 1.5px solid #5741d8;
          text-decoration: none;
          transition: background 0.15s ease, box-shadow 0.15s ease, transform 0.1s ease;
          white-space: nowrap;
        }

        .btn-outline:hover {
          background: rgba(133, 91, 251, 0.06);
          box-shadow: 0 2px 12px rgba(113, 50, 245, 0.10);
        }

        .btn-outline:active { transform: scale(0.98); }

        /* Feature pills */
        .home-features {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
          justify-content: center;
          margin-top: 48px;
        }

        .feature-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(148, 151, 169, 0.08);
          color: #686b82;
          font-size: 13px;
          font-weight: 500;
          padding: 6px 12px;
          border-radius: 8px;
        }

        .feature-pill svg {
          color: #149e61;
          flex-shrink: 0;
        }

        /* Responsive */
        @media (max-width: 640px) {
          .home-heading { font-size: 34px; letter-spacing: -0.5px; }
          .home-sub { font-size: 15px; }
          .btn-primary, .btn-outline { width: 100%; justify-content: center; }
          .home-cta { width: 100%; }
        }

        @media (max-width: 375px) {
          .home-heading { font-size: 28px; }
        }
      `}</style>

      <main className="home-root">
        <div className="home-inner">

          {/* Badge */}
          <div className="home-badge">
            <span className="home-badge-dot" />
            Role-based access control
          </div>

          {/* Heading */}
          <h1 className="home-heading">
            Team Task<br />
            <span>Management</span>
          </h1>

          {/* Sub */}
          <p className="home-sub">
            Manage projects, assign tasks, and track progress with role-based access.
          </p>

          {/* CTAs */}
          <div className="home-cta">
            <Link href="/login" className="btn-primary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                <polyline points="10 17 15 12 10 7" />
                <line x1="15" y1="12" x2="3" y2="12" />
              </svg>
              Login
            </Link>
            <Link href="/signup" className="btn-outline">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <line x1="19" y1="8" x2="19" y2="14" />
                <line x1="22" y1="11" x2="16" y2="11" />
              </svg>
              Sign up
            </Link>
          </div>

          {/* Feature pills */}
          <div className="home-features">
            {[
              "Project tracking",
              "Task assignments",
              "Role-based access",
              "Progress reports",
            ].map((f) => (
              <span className="feature-pill" key={f}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {f}
              </span>
            ))}
          </div>

        </div>
      </main>
    </>
  );
}