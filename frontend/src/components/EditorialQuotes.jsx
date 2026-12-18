const quotes = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2l2.39 7.26H22l-6.18 4.49L18.2 21 12 16.51 5.8 21l2.38-7.25L2 9.26h7.61L12 2z" />
      </svg>
    ),
    text: "The one blog I actually look forward to opening on Sunday morning.",
    handle: "@MAYA_DEV",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    text: "Zero clutter, crisp thinking, and stories worth bookmarking.",
    handle: "@ARJUN_DESIGN",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    ),
    text: "Writing here feels effortless — just publish and connect.",
    handle: "@CLAIRE_WRITES",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <circle cx="12" cy="12" r="5" />
        <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </svg>
    ),
    text: "Smart essays that explain complex tech like a sharp friend.",
    handle: "@SAM_BUILDS",
  },
];

const EditorialQuotes = () => {
  return (
    <section className="bg-cream py-20 sm:py-24">
      <div className="max-w-[75rem] mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="pill-arc">Reader Notes</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {quotes.map((item) => (
            <figure
              key={item.handle}
              className="flex flex-col items-center text-center justify-between gap-6"
            >
              <div className="flex flex-col items-center gap-4">
                <span className="text-electric-blue">{item.icon}</span>
                <blockquote className="font-display font-bold text-[1.5rem] sm:text-[1.65rem] leading-[1.18] tracking-[-0.015em] text-electric-blue">
                  “{item.text}”
                </blockquote>
              </div>
              <figcaption className="pill-arc">{item.handle}</figcaption>
            </figure>
          ))}
        </div>

        {/* Playful wavy rule separating social proof from latest articles */}
        <div className="mt-20 flex justify-center" aria-hidden="true">
          <svg
            viewBox="0 0 1200 20"
            fill="none"
            className="w-full h-4 text-electric-blue/25"
            preserveAspectRatio="none"
          >
            <path
              d="M0 10 C30 2 60 2 90 10 C120 18 150 18 180 10 C210 2 240 2 270 10 C300 18 330 18 360 10 C390 2 420 2 450 10 C480 18 510 18 540 10 C570 2 600 2 630 10 C660 18 690 18 720 10 C750 2 780 2 810 10 C840 18 870 18 900 10 C930 2 960 2 990 10 C1020 18 1050 18 1080 10 C1110 2 1140 2 1170 10 C1185 14 1192 14 1200 10"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default EditorialQuotes;
