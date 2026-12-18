import { Link } from "react-router-dom";
import { assets } from "../assets/assets";
import Hero from "../components/Hero";

const principles = [
  {
    tag: "01 / CLARITY",
    title: "Substance over noise",
    copy: "We strip away clutter, pop-ups, and filler so every idea lands sharply on the first read.",
  },
  {
    tag: "02 / CRAFT",
    title: "Design that respects readers",
    copy: "Thoughtful typography, generous breathing room, and tactile contrast turn articles into experiences.",
  },
  {
    tag: "03 / VOICES",
    title: "Built for independent writers",
    copy: "Whether you are sharing engineering notes or personal reflections, publishing takes seconds.",
  },
];

const About = () => {
  return (
    <>
      <Hero
        compact
        eyebrow="About Meta Blog"
        title="A home for curious minds."
        subtitle="We believe the internet deserves calmer, brighter places to share ideas on technology, lifestyle, and creative work."
      />

      <section className="bg-cream py-16 sm:py-24">
        <div className="max-w-[75rem] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="pill-arc">Our Story</span>
              <h2 className="text-section-display text-ink">
                Built as a cultural journal, not a noisy content feed.
              </h2>
              <p className="text-body-large text-muted-ink">
                Welcome to{" "}
                <span className="text-electric-blue font-semibold">
                  Meta Blog
                </span>
                , your go-to platform for insightful articles on technology,
                lifestyle, and beyond.
              </p>
              <p className="text-base leading-relaxed text-muted-ink">
                Our mission is to share knowledge and inspire creativity through
                engaging and well-researched writing. Whether you’re a tech
                enthusiast, a passionate writer, or someone looking for a fresh
                perspective, you’ll find something worth saving here.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link to="/blogs" className="btn-arc-blue">
                  Explore Articles
                </Link>
                <Link
                  to="/register"
                  className="btn-arc-secondary border border-deep-indigo/10"
                >
                  Join as a Writer
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-ink p-2 shadow-[12px_12px_0px_#3B3BFF] border border-deep-indigo/20">
                <div className="flex items-center gap-1.5 px-3 py-2 bg-dark-slate-soft rounded-t-xl border-b border-white/10" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="ml-3 font-mono text-[10px] text-white/60 tracking-wider uppercase">
                    about.md
                  </span>
                </div>
                <img
                  src={assets.about}
                  alt="Writers and creators collaborating at Meta Blog"
                  className="w-full h-auto rounded-b-xl object-cover block"
                />
              </div>
            </div>
          </div>

          {/* Principles band */}
          <div className="mt-24 pt-16 border-t-2 border-electric-blue/15">
            <div className="text-center mb-12">
              <span className="text-label text-electric-blue block mb-2.5">
                How We Think
              </span>
              <h2 className="text-section-display text-ink">
                Three things we protect
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {principles.map((item) => (
                <div
                  key={item.tag}
                  className="rounded-2xl bg-white border border-deep-indigo/15 p-7 hover:border-electric-blue hover:shadow-[6px_6px_0px_#3B3BFF] transition-all duration-200"
                >
                  <span className="pill-arc mb-5">{item.tag}</span>
                  <h3 className="font-display font-bold text-2xl text-ink mb-3">
                    {item.title}
                  </h3>
                  <p className="text-muted-ink leading-relaxed">{item.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
