import { useContext } from "react";
import { Link, useParams } from "react-router-dom";
import { StoreContext } from "../context/StoreContext";
import WaveDivider from "../components/WaveDivider";

const SingleBlog = () => {
  const { id } = useParams();
  const { blogData } = useContext(StoreContext);

  const blog = Array.isArray(blogData)
    ? blogData.find((b) => b._id === id)
    : null;

  if (!blog) {
    return (
      <section className="bg-cream flex-1 py-24 px-4">
        <div className="max-w-xl mx-auto text-center rounded-2xl border-2 border-dashed border-electric-blue/35 bg-white p-12">
          <span className="pill-arc mb-4">Loading Story</span>
          <h1 className="font-display font-bold text-3xl text-ink mb-3">
            Finding this article…
          </h1>
          <p className="text-muted-ink mb-8">
            If the post doesn’t appear shortly, it may have been removed or the server isn’t reachable.
          </p>
          <Link to="/blogs" className="btn-arc-blue">
            Back to All Blogs
          </Link>
        </div>
      </section>
    );
  }

  const formattedDate = blog.createdAt
    ? new Date(blog.createdAt).toLocaleDateString("en-US", {
        month: "long",
        day: "2-digit",
        year: "numeric",
      })
    : "";

  return (
    <article className="flex-1 flex flex-col">
      {/* Textured Electric-Blue Article Header */}
      <header className="on-dark">
        <div className="bg-electric-grain text-white pt-12 pb-16 sm:pt-16 sm:pb-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <div className="flex items-center justify-center gap-3 mb-7 flex-wrap">
              <Link
                to="/blogs"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-mono text-xs font-bold tracking-wider uppercase transition-colors"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m12 19-7-7 7-7" />
                  <path d="M19 12H5" />
                </svg>
                All Blogs
              </Link>
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-white/45 text-white font-mono text-xs font-bold tracking-wider uppercase">
                {blog.category}
              </span>
            </div>

            <h1 className="text-hero-display text-white">{blog.title}</h1>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-white/90">
              <div className="inline-flex items-center gap-2.5 bg-deep-indigo/60 px-4 py-2 rounded-full border border-white/15">
                <img
                  className="w-8 h-8 rounded-full object-cover border border-white/40"
                  src={`http://localhost:4000/images/${blog.author?.image}`}
                  alt={blog.author?.name || "Author"}
                />
                <span className="font-sans text-sm font-semibold">
                  {blog.author?.name}
                </span>
              </div>
              {formattedDate && (
                <time className="font-mono text-xs font-bold tracking-wider uppercase text-white/80">
                  {formattedDate}
                </time>
              )}
            </div>
          </div>
        </div>
        <WaveDivider fill="#FFFEF0" bgClass="bg-electric-grain" height={34} />
      </header>

      {/* Smooth Cream Reading Body */}
      <section className="bg-cream py-12 sm:py-20 flex-1">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {/* Framed Article Image */}
          <figure className="mb-12 rounded-2xl overflow-hidden border border-deep-indigo/15 bg-white shadow-[10px_10px_0px_#3B3BFF]">
            <img
              className="w-full h-auto max-h-[500px] object-cover block"
              src={`http://localhost:4000/images/${blog.image}`}
              alt={blog.title}
            />
          </figure>

          <div className="prose-content text-ink text-lg leading-[1.8] whitespace-pre-line font-sans">
            {blog.description}
          </div>

          {/* Bottom attribution card */}
          <div className="mt-16 pt-8 border-t-2 border-electric-blue/20 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <img
                className="w-12 h-12 rounded-full object-cover border-2 border-electric-blue"
                src={`http://localhost:4000/images/${blog.author?.image}`}
                alt={blog.author?.name || "Author"}
              />
              <div>
                <p className="font-mono text-[11px] font-bold tracking-wider uppercase text-electric-blue">
                  Written by
                </p>
                <p className="font-display font-bold text-xl text-ink">
                  {blog.author?.name}
                </p>
              </div>
            </div>

            <Link to="/blogs" className="btn-arc-blue self-start sm:self-auto">
              Read More Stories
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
};

export default SingleBlog;
