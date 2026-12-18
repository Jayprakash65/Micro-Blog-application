import { useState } from "react";
import { toast } from "react-toastify";
import { assets } from "../assets/assets";
import Hero from "../components/Hero";

const Contact = () => {
  const [messageForm, setMessageForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setMessageForm({ ...messageForm, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Thanks for reaching out! We'll get back to you soon.");
    setMessageForm({ name: "", email: "", message: "" });
  };

  return (
    <>
      <Hero
        compact
        eyebrow="Say Hello"
        title="Contact Us"
        subtitle="Have a story pitch, feedback, or collaboration idea? Drop us a note and our editors will reply shortly."
      />

      <section className="bg-cream py-16 sm:py-24">
        <div className="max-w-[75rem] mx-auto px-4 sm:px-6">
          {/* Quick contact info pills */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
            {[
              { label: "Email", value: "hello@metablog.local" },
              { label: "Response Time", value: "Within 24–48 hours" },
              { label: "Editorial Desk", value: "Open Mon – Fri" },
            ].map((info) => (
              <div
                key={info.label}
                className="rounded-2xl bg-white border border-deep-indigo/15 p-6 text-center"
              >
                <span className="text-label text-electric-blue block mb-2">
                  {info.label}
                </span>
                <p className="font-display font-bold text-xl text-ink">
                  {info.value}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Message Form */}
            <div className="lg:col-span-6 rounded-2xl bg-white border border-deep-indigo/15 p-7 sm:p-9 shadow-[8px_8px_0px_#1A1A8C]">
              <span className="pill-arc mb-4">Write a Note</span>
              <h2 className="font-display font-bold text-3xl text-ink mb-2">
                Send us a message
              </h2>
              <p className="text-muted-ink text-sm mb-7">
                Questions about publishing, guest posts, or partnerships — we read every message.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-label text-muted-ink mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={messageForm.name}
                    onChange={handleChange}
                    placeholder="Ada Lovelace"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-cream/60 border border-deep-indigo/20 text-ink placeholder:text-muted-ink/70 focus:border-electric-blue focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-label text-muted-ink mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={messageForm.email}
                    onChange={handleChange}
                    placeholder="ada@example.com"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-cream/60 border border-deep-indigo/20 text-ink placeholder:text-muted-ink/70 focus:border-electric-blue focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-label text-muted-ink mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={messageForm.message}
                    onChange={handleChange}
                    placeholder="Tell us what's on your mind..."
                    required
                    className="w-full px-4 py-3 rounded-xl bg-cream/60 border border-deep-indigo/20 text-ink placeholder:text-muted-ink/70 focus:border-electric-blue focus:outline-none transition-colors resize-none"
                  />
                </div>
                <button type="submit" className="btn-arc-blue w-full py-3.5 mt-2">
                  Send Message
                </button>
              </form>
            </div>

            {/* Framed Image */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-deep-indigo/15 bg-white shadow-[10px_10px_0px_#3B3BFF]">
                <img
                  src={assets.contact}
                  alt="Reach out to the Meta Blog editorial team"
                  className="w-full h-auto object-cover block"
                />
              </div>
              <p className="mt-6 text-muted-ink text-sm leading-relaxed text-center lg:text-left">
                Prefer to contribute directly? Create an account and start drafting your first story inside the{" "}
                <span className="text-electric-blue font-semibold">
                  Meta Blog Dashboard
                </span>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
