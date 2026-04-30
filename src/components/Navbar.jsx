import Link from "next/link";

export default function Navbar() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@700;800&family=IBM+Plex+Sans:wght@400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .nav-wrap {
          width: 100%;
          position: fixed;
          top: 0;
          left: 0;
          z-index: 100;
          display: flex;
          justify-content: center;
          padding: 16px 32px;
          pointer-events: none;
        }

        .nav-root {
          font-family: 'IBM Plex Sans', Helvetica Neue, Helvetica, Arial, sans-serif;
          width: 100%;
          max-width: 1200px;
          pointer-events: all;

          /* Glass pill */
          background: rgba(255, 255, 255, 0.72);
          backdrop-filter: blur(20px) saturate(180%);
          -webkit-backdrop-filter: blur(20px) saturate(180%);
          border: 1px solid rgba(255, 255, 255, 0.55);
          border-radius: 9999px;
          box-shadow:
            0 4px 24px rgba(67, 97, 238, 0.08),
            0 1px 4px rgba(16, 17, 20, 0.06);
        }

        .nav-inner {
          height: 60px;
          padding: 0 8px 0 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }

        /* ── Logo ── */
        .nav-logo {
          display: flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          flex-shrink: 0;
          padding: 4px 8px;
          border-radius: 9999px;
          transition: background 0.15s ease;
        }

        .nav-logo:hover {
          background: rgba(148, 151, 169, 0.08);
        }

        .nav-logo img {
          height: 28px;
          width: auto;
          object-fit: contain;
          display: block;
        }

        .nav-logo-name {
          font-family: 'Nunito', sans-serif;
          font-size: 19px;
          font-weight: 800;
          color: #0d1033;
          letter-spacing: -0.3px;
          line-height: 1;
        }

        /* ── Center links ── */
        .nav-links {
          display: flex;
          align-items: center;
          gap: 2px;
          list-style: none;
        }

        .nav-links a {
          font-size: 14px;
          font-weight: 500;
          color: #686b82;
          text-decoration: none;
          padding: 7px 14px;
          border-radius: 9999px;
          transition: color 0.15s ease, background 0.15s ease;
          white-space: nowrap;
        }

        .nav-links a:hover {
          color: #101114;
          background: rgba(148, 151, 169, 0.10);
        }

        /* ── Right CTAs ── */
        .nav-cta {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
        }

        .btn-ghost {
          font-family: inherit;
          font-size: 14px;
          font-weight: 500;
          color: #101114;
          background: none;
          border: none;
          padding: 8px 16px;
          border-radius: 9999px;
          cursor: pointer;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          transition: background 0.15s ease;
          white-space: nowrap;
        }

        .btn-ghost:hover {
          background: rgba(148, 151, 169, 0.10);
        }

        .btn-primary {
          font-family: inherit;
          font-size: 14px;
          font-weight: 600;
          color: #ffffff;
          background: linear-gradient(135deg, #4361ee 0%, #3a0ca3 100%);
          border: none;
          padding: 9px 20px;
          border-radius: 9999px;
          cursor: pointer;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: opacity 0.15s ease, box-shadow 0.15s ease, transform 0.1s ease;
          white-space: nowrap;
        }

        .btn-primary:hover {
          opacity: 0.90;
          box-shadow: 0 4px 16px rgba(67, 97, 238, 0.38);
        }

        .btn-primary:active { transform: scale(0.97); }

        /* ── Mobile hamburger ── */
        .nav-hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 8px;
          border-radius: 9999px;
          transition: background 0.15s ease;
          margin-right: 4px;
        }

        .nav-hamburger:hover { background: rgba(148, 151, 169, 0.10); }

        .nav-hamburger span {
          display: block;
          width: 20px;
          height: 2px;
          background: #101114;
          border-radius: 2px;
        }

        /* ── Mobile drawer ── */
        .nav-drawer {
          display: none;
          flex-direction: column;
          gap: 2px;
          padding: 12px 16px 16px;
          border-top: 1px solid rgba(222, 222, 229, 0.5);
        }

        .nav-drawer a {
          font-size: 15px;
          font-weight: 500;
          color: #686b82;
          text-decoration: none;
          padding: 10px 16px;
          border-radius: 9999px;
          transition: color 0.15s ease, background 0.15s ease;
        }

        .nav-drawer a:hover {
          color: #101114;
          background: rgba(148, 151, 169, 0.08);
        }

        .nav-drawer-divider {
          height: 1px;
          background: rgba(222, 222, 229, 0.8);
          margin: 8px 4px;
        }

        .nav-drawer-cta {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 4px;
        }

        .btn-drawer-ghost {
          font-family: inherit;
          font-size: 15px;
          font-weight: 500;
          color: #101114;
          background: rgba(148, 151, 169, 0.08);
          border: none;
          padding: 11px 16px;
          border-radius: 9999px;
          cursor: pointer;
          text-decoration: none;
          text-align: center;
          transition: background 0.15s ease;
        }

        .btn-drawer-primary {
          font-family: inherit;
          font-size: 15px;
          font-weight: 600;
          color: #ffffff;
          background: linear-gradient(135deg, #4361ee 0%, #3a0ca3 100%);
          border: none;
          padding: 12px 16px;
          border-radius: 9999px;
          cursor: pointer;
          text-decoration: none;
          text-align: center;
          transition: opacity 0.15s ease, box-shadow 0.15s ease;
        }

        .btn-drawer-primary:hover {
          opacity: 0.90;
          box-shadow: 0 4px 16px rgba(67, 97, 238, 0.30);
        }

        /* ── Responsive ── */
        @media (max-width: 768px) {
          .nav-wrap { padding: 12px 16px; }
          .nav-links { display: none; }
          .nav-cta { display: none; }
          .nav-hamburger { display: flex; }
          .nav-drawer { display: flex; }
          .nav-root { border-radius: 24px; }
        }

        @media (max-width: 375px) {
          .nav-wrap { padding: 10px 12px; }
        }
      `}</style>

      {/* Floating pill wrapper */}
      <div className="nav-wrap">
        <nav className="nav-root">
          <div className="nav-inner">

            {/* Logo — uses /amogrow.png from public folder */}
            <Link href="/" className="nav-logo">
     
              <span className="nav-logo-name">Taskify</span>
            </Link>

            {/* Desktop center links */}
          

            {/* Desktop right CTAs */}
            <div className="nav-cta">
              <Link href="/login" className="btn-ghost">Login</Link>
              <Link href="/signup" className="btn-primary">
                Get started
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button className="nav-hamburger" aria-label="Open menu">
              <span /><span /><span />
            </button>

          </div>

          {/* Mobile drawer */}
          <div className="nav-drawer">
       
            <div className="nav-drawer-divider" />
            <div className="nav-drawer-cta">
              <Link href="/login" className="btn-drawer-ghost">Login</Link>
              <Link href="/signup" className="btn-drawer-primary">Get started →</Link>
            </div>
          </div>

        </nav>
      </div>
    </>
  );
}