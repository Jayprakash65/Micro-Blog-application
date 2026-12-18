import { useContext, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Hero from "../components/Hero";
import BlogCard from "../components/BlogCard";
import { StoreContext } from "../context/StoreContext";

const Blogs = () => {
  const { blogData } = useContext(StoreContext);
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [query, setQuery] = useState("");

  const safeBlogs = useMemo(
    () => (Array.isArray(blogData) ? blogData : []),
    [blogData]
  );

  const categories = useMemo(() => {
    const unique = new Set(
      safeBlogs.map((b) => b.category).filter(Boolean)
    );
    return ["All", ...Array.from(unique)];
  }, [safeBlogs]);

  const filtered = useMemo(() => {
    return safeBlogs.filter((blog) => {
      const matchesCategory =
        activeCategory === "All" ||
        blog.category?.toLowerCase() === activeCategory.toLowerCase();
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        blog.title?.toLowerCase().includes(q) ||
        blog.category?.toLowerCase().includes(q) ||
        blog.author?.name?.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [safeBlogs, activeCategory, query]);

  const handleCategory = (cat) => {
    setActiveCategory(cat);
    if (cat === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  return (
    <>
      <Hero
        compact
        eyebrow="The Archive"
        title="All Stories"
        subtitle="Browse every essay, technical deep dive, and creative dispatch published by our community of writers."
      />

      <section className="bg-cream py-16 sm:py-20 flex-1">
        <div className="max-w-[75rem] mx-auto px-4 sm:px-6">
          {/* Search + Category filter toolbar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-12">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => {
                const active =
                  activeCategory.toLowerCase() === cat.toLowerCase();
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategory(cat)}
                    className={`px-4 py-2 rounded-full font-mono text-xs font-bold tracking-[0.05em] uppercase transition-all cursor-pointer border ${
                      active
                        ? "bg-electric-blue text-white border-electric-blue shadow-[3px_3px_0px_#1A1A8C]"
                        : "bg-transparent text-electric-blue border-electric-blue/50 hover:border-electric-blue hover:bg-electric-blue/10"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-ink pointer-events-none"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title or author..."
                aria-label="Search blogs"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-deep-indigo/20 text-sm text-ink placeholder:text-muted-ink focus:border-electric-blue focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Blog Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((blog, index) => (
                <BlogCard
                  key={blog._id || blog.id || index}
                  id={blog._id || blog.id}
                  title={blog.title}
                  image={blog.image}
                  category={blog.category}
                  author_name={blog.author?.name}
                  author_image={blog.author?.image}
                  date={blog.createdAt || blog.date}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border-2 border-dashed border-electric-blue/35 bg-white/70 p-12 text-center">
              <span className="pill-arc mb-4">No Results</span>
              <h3 className="font-display font-bold text-2xl text-ink mb-2">
                No matching stories found
              </h3>
              <p className="text-muted-ink max-w-md mx-auto mb-6">
                Try clearing your search or switching back to all categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  handleCategory("All");
                }}
                className="btn-arc-blue"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Blogs;
