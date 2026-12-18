import { Link } from "react-router-dom";
import { useContext } from "react";
import { assets } from "../assets/assets";
import { StoreContext } from "../context/StoreContext";
import WaveDivider from "./WaveDivider";

const Hero = ({
  compact = false,
  eyebrow = "Editorial Journal",
  title = "“Reading that feels like a spark.”",
  subtitle = "Deep dives on technology, design, and thoughtful living — written by independent voices for people who stay curious.",
}) => {
  const { user } = useContext(StoreContext);

  if (compact) {
    return (
      <section className="on-dark">
        <div className="bg-electric-grain text-white pt-16 pb-14 sm:pt-20 sm:pb-16">
          <div className="max-w-[75rem] mx-auto px-4 sm:px-6 text-center">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-white/40 text-label text-white mb-6">
              {eyebrow}
            </span>
            <h1 className="text-hero-display text-white max-w-4xl mx-auto">
              {title}
            </h1>
            {subtitle && (
              <p className="text-body-large text-white/85 max-w-2xl mx-auto mt-6">
                {subtitle}
              </p>
            )}
          </div>
        </div>
        <WaveDivider fill="#FFFEF0" bgClass="bg-electric-grain" height={34} />
      </section>
    );
  }

  return (
    <section className="on-dark relative">
      <div className="bg-electric-grain text-white pt-16 sm:pt-24 pb-16 sm:pb-24 relative overflow-hidden">
        <div className="max-w-[75rem] mx-auto px-4 sm:px-6 relative z-10">
          {/* Playful circular sticker stamp (desktop) */}
          <div
            className="hidden lg:flex absolute -top-2 right-6 xl:right-12 w-32 h-32 items-center justify-center pointer-events-none select-none"
            aria-hidden="true"
          >
            <div className="relative w-full h-full flex items-center justify-center rounded-full bg-cream text-electric-blue shadow-[0_10px_28px_rgba(26,26,140,0.35)] border-2 border-deep-indigo/20">
              <svg
                viewBox="0 0 120 120"
                className="w-full h-full stamp-spin"
              >
                <defs>
                  <path
                    id="arcStampPath"
                    d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
                  />
                </defs>
                <text
                  fill="#3B3BFF"
                  fontSize="9.5"
                  fontWeight="700"
                  fontFamily="Space Mono, monospace"
                  letterSpacing="2.2"
                >
                  <textPath href="#arcStampPath">
                    FRESH ISSUES WEEKLY • READ &amp; WRITE •
                  </textPath>
                </text>
              </svg>
              <span className="absolute w-10 h-10 rounded-full bg-electric-blue text-white flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </span>
            </div>
          </div>

          {/* Center display headline */}
          <div className="text-center max-w-4xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/40 text-label text-white mb-7">
              <span className="w-2 h-2 rounded-full bg-cream" aria-hidden="true" />
              {eyebrow}
            </span>

            <h1 className="text-hero-display text-white">
              {title}
            </h1>

            <p className="text-body-large text-white/88 max-w-2xl mx-auto mt-6">
              {subtitle}
            </p>

            {/* Primary & Secondary Button pair */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link to="/blogs" className="btn-arc-primary w-full sm:w-auto">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                </svg>
                Explore All Blogs
              </Link>
              <Link
                to={user ? "/dashboard" : "/register"}
                className="btn-arc-secondary w-full sm:w-auto border border-white/15"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
                </svg>
                {user ? "Open Dashboard" : "Start Writing"}
              </Link>
            </div>
          </div>

          {/* Flattened illustrative browser mockup housing hero asset */}
          <div className="mt-14 sm:mt-16 max-w-5xl mx-auto">
            <div className="rounded-2xl bg-ink p-2 sm:p-2.5 shadow-[0_28px_60px_rgba(12,12,72,0.48)] border border-white/15">
              {/* Browser Chrome */}
              <div className="flex items-center gap-3 px-3 sm:px-4 py-2.5 bg-dark-slate-soft rounded-t-xl border-b border-white/10">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                </div>
                <div className="flex-1 max-w-md mx-auto flex items-center justify-center gap-2 px-3 py-1 rounded-md bg-white/10 text-white/75 font-mono text-[11px] truncate">
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    aria-hidden="true"
                  >
                    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  metablog.local/featured
                </div>
                <div className="hidden sm:flex items-center gap-1.5 text-white/40 font-mono text-[10px] tracking-widest uppercase">
                  LIVE
                  <span className="w-1.5 h-1.5 rounded-full bg-cream" />
                </div>
              </div>

              {/* Viewport Content */}
              <div className="bg-cream rounded-b-xl overflow-hidden flex">
                {/* Decorative flattened sidebar chrome */}
                <div
                  className="hidden sm:flex flex-col justify-between w-14 py-4 px-2.5 bg-deep-indigo/5 border-r border-deep-indigo/10 shrink-0"
                  aria-hidden="true"
                >
                  <div className="space-y-2.5">
                    <span className="block w-full h-2.5 rounded bg-electric-blue" />
                    <span className="block w-4/5 h-2 rounded bg-electric-blue/25" />
                    <span className="block w-3/5 h-2 rounded bg-electric-blue/20" />
                    <span className="block w-4/5 h-2 rounded bg-electric-blue/20" />
                  </div>
                  <div className="space-y-2">
                    <span className="block w-7 h-7 mx-auto rounded-full bg-electric-blue/15 border border-electric-blue/30" />
                  </div>
                </div>
                <div className="flex-1 bg-cream overflow-hidden">
                  <img
                    src={assets.hero}
                    alt="Featured editorial preview on Meta Blog"
                    className="w-full h-auto block object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Signature scalloped transition into smooth cream canvas */}
      <WaveDivider fill="#FFFEF0" bgClass="bg-electric-grain" height={40} />
    </section>
  );
};

export default Hero;
