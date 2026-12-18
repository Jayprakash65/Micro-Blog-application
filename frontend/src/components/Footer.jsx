import { Link, useLocation } from "react-router-dom";
import WaveDivider from "./WaveDivider";

const Footer = () => {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard");
  const isAuth =
    location.pathname === "/login" || location.pathname === "/register";

  return (
    <footer className="mt-auto on-dark">
      {/* Transition wave into solid electric-blue footer */}
      {!isAuth && (
        <WaveDivider
          fill="#3B3BFF"
          bgClass={isDashboard ? "bg-slate-grain" : "bg-cream"}
          variant="scallop"
          height={34}
        />
      )}

      <div className="bg-electric-grain text-white">
        <div className="max-w-[75rem] mx-auto px-4 sm:px-6 pt-16 pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left zone: Link columns & social icons */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <h3 className="text-label text-white/75 mb-5">Explore</h3>
                <ul className="space-y-3 text-nav">
                  <li>
                    <Link
                      to="/"
                      className="text-white/90 hover:text-white underline-offset-4 hover:underline transition-colors"
                    >
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/blogs"
                      className="text-white/90 hover:text-white underline-offset-4 hover:underline transition-colors"
                    >
                      All Blogs
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/about"
                      className="text-white/90 hover:text-white underline-offset-4 hover:underline transition-colors"
                    >
                      About
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/contact"
                      className="text-white/90 hover:text-white underline-offset-4 hover:underline transition-colors"
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-label text-white/75 mb-5">Categories</h3>
                <ul className="space-y-3 text-nav">
                  {["Technology", "Lifestyle", "Weather", "News"].map((cat) => (
                    <li key={cat}>
                      <Link
                        to={`/blogs?category=${encodeURIComponent(cat)}`}
                        className="text-white/90 hover:text-white underline-offset-4 hover:underline transition-colors"
                      >
                        {cat}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <h3 className="text-label text-white/75 mb-5">Studio</h3>
                <ul className="space-y-3 text-nav">
                  <li>
                    <Link
                      to="/dashboard"
                      className="text-white/90 hover:text-white underline-offset-4 hover:underline transition-colors"
                    >
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/login"
                      className="text-white/90 hover:text-white underline-offset-4 hover:underline transition-colors"
                    >
                      Sign In
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/register"
                      className="text-white/90 hover:text-white underline-offset-4 hover:underline transition-colors"
                    >
                      Register
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right zone: Brand mark with decorative underline */}
            <div className="lg:col-span-5 flex flex-col lg:items-end justify-between gap-6">
              <div className="lg:text-right">
                <Link
                  to="/"
                  className="inline-block font-display font-extrabold text-5xl sm:text-6xl tracking-tight text-white leading-none"
                >
                  Meta Blog
                </Link>
                {/* Decorative wavy underline */}
                <svg
                  viewBox="0 0 260 16"
                  fill="none"
                  className="w-56 sm:w-64 h-4 mt-2 lg:ml-auto text-cream/90"
                  aria-hidden="true"
                >
                  <path
                    d="M2 8C16 2 30 2 44 8C58 14 72 14 86 8C100 2 114 2 128 8C142 14 156 14 170 8C184 2 198 2 212 8C226 14 240 14 258 8"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
                <p className="mt-4 text-nav text-white/85 max-w-sm lg:ml-auto">
                  Thoughtful stories on technology, lifestyle, and creative work — published for curious readers.
                </p>
              </div>

              <div className="flex items-center gap-3">
                {[
                  {
                    label: "Email",
                    href: "mailto:hello@metablog.local",
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    ),
                  },
                  {
                    label: "RSS Feed",
                    href: "/blogs",
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 11a9 9 0 0 1 9 9" />
                        <path d="M4 4a16 16 0 0 1 16 16" />
                        <circle cx="5" cy="19" r="1" />
                      </svg>
                    ),
                  },
                  {
                    label: "Community",
                    href: "/about",
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M2 12h20" />
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                      </svg>
                    ),
                  },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-xl bg-deep-indigo/70 hover:bg-white hover:text-electric-blue text-white flex items-center justify-center transition-all duration-200 border border-white/15"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-14 pt-8 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-label text-white/75">
            <span>© {new Date().getFullYear()} META BLOG — ALL RIGHTS RESERVED</span>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <span>EMAIL: hello@metablog.local</span>
              <span>BUILT FOR READERS</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
