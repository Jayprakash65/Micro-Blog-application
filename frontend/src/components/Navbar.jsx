import { Link, NavLink, useLocation } from "react-router-dom";
import { useContext, useState } from "react";
import { StoreContext } from "../context/StoreContext";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Blogs", to: "/blogs" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const Navbar = () => {
  const { user, logoutUser } = useContext(StoreContext);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard");

  return (
    <header
      className={`sticky top-0 z-50 on-dark transition-colors border-b ${
        isDashboard
          ? "bg-slate-grain border-white/10"
          : "bg-electric-grain border-white/15"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-[75rem] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4"
      >
        {/* Left: Logo mark + wordmark */}
        <div className="flex items-center gap-8">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 text-white group"
          >
            <span className="w-9 h-9 rounded-xl bg-white text-electric-blue flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:-rotate-6">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 20V8a4 4 0 0 1 4-4h1" />
                <path d="M12 20V8a4 4 0 0 0-4-4" />
                <path d="M12 8a4 4 0 0 1 4-4h0a4 4 0 0 1 4 4v12" />
                <circle cx="16" cy="14" r="1.5" fill="currentColor" />
              </svg>
            </span>
            <span className="font-display font-extrabold text-xl tracking-tight text-white">
              Meta<span className="text-cream/85 font-semibold">Blog</span>
            </span>
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `px-3.5 py-2 rounded-lg text-nav font-medium transition-colors ${
                      isActive
                        ? "bg-white/15 text-white"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Auth actions */}
        <div className="hidden md:flex items-center gap-2.5">
          {user ? (
            <>
              <Link
                to="/dashboard"
                className={
                  isDashboard ? "btn-arc-primary" : "btn-arc-secondary"
                }
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="7" height="7" x="3" y="3" rx="1" />
                  <rect width="7" height="7" x="14" y="3" rx="1" />
                  <rect width="7" height="7" x="14" y="14" rx="1" />
                  <rect width="7" height="7" x="3" y="14" rx="1" />
                </svg>
                Dashboard
              </Link>
              <button
                type="button"
                onClick={logoutUser}
                className="btn-arc-primary"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/register"
                className="btn-arc-secondary"
              >
                Write
              </Link>
              <Link
                to="/login"
                className="btn-arc-primary"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                  <polyline points="10 17 15 12 10 7" />
                  <line x1="15" x2="3" y1="12" y2="12" />
                </svg>
                Sign In
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
        >
          {mobileOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          className={`md:hidden border-t px-4 pb-5 pt-3 space-y-3 ${
            isDashboard
              ? "bg-slate-grain border-white/10"
              : "bg-indigo-grain border-white/15"
          }`}
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block px-3.5 py-2.5 rounded-lg text-nav font-medium transition-colors ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "text-white/85 hover:bg-white/10"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="pt-2 border-t border-white/15 flex flex-col gap-2">
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="btn-arc-secondary w-full"
                >
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    logoutUser();
                    setMobileOpen(false);
                  }}
                  className="btn-arc-primary w-full"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="btn-arc-primary w-full"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="btn-arc-secondary w-full"
                >
                  Start Writing
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
