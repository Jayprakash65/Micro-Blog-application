import { Link } from "react-router-dom";
import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

const AnnouncementBar = () => {
  const { user } = useContext(StoreContext);

  return (
    <div className="bg-indigo-grain on-dark text-white relative z-40">
      <Link
        to={user ? "/dashboard" : "/blogs"}
        className="group max-w-[75rem] mx-auto px-4 sm:px-6 py-3 flex items-center justify-center gap-2.5 text-center text-nav hover:opacity-95 transition-opacity"
      >
        <span className="inline-flex items-center gap-2 flex-wrap justify-center">
          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-electric-blue text-white font-mono text-[10px] font-bold tracking-widest uppercase">
            New
          </span>
          <span className="text-white/95 font-medium">
            Fresh essays on tech, craft &amp; culture — read the latest edition
          </span>
          <span
            className="inline-flex items-center gap-1 font-mono text-xs font-bold tracking-wider uppercase text-white underline-offset-4 group-hover:underline"
            aria-hidden="true"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white text-electric-blue">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2 14.9 8.6 22 9.3 16.5 14 18.2 21 12 17.3 5.8 21 7.5 14 2 9.3 9.1 8.6 12 2Z" />
              </svg>
            </span>
          </span>
        </span>
      </Link>
      {/* Subtle scalloped bottom seam into electric-blue */}
      <div className="w-full overflow-hidden leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1200 16"
          preserveAspectRatio="none"
          className="block w-full h-3"
        >
          <path
            d="M0,8 C30,0 60,0 90,8 C120,16 150,16 180,8 C210,0 240,0 270,8 C300,16 330,16 360,8 C390,0 420,0 450,8 C480,16 510,16 540,8 C570,0 600,0 630,8 C660,16 690,16 720,8 C750,0 780,0 810,8 C840,16 870,16 900,8 C930,0 960,0 990,8 C1020,16 1050,16 1080,8 C1110,0 1140,0 1170,8 C1185,12 1192,12 1200,8 L1200,16 L0,16 Z"
            fill="#3B3BFF"
          />
        </svg>
      </div>
    </div>
  );
};

export default AnnouncementBar;
