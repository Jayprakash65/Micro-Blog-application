import { useContext } from "react";
import { Link } from "react-router-dom";
import BlogCard from "./BlogCard";
import { StoreContext } from "../context/StoreContext";

const LatestBlogs = () => {
  const { blogData } = useContext(StoreContext);
  const latest = Array.isArray(blogData) ? blogData.slice(-6).reverse() : [];

  return (
    <section className="bg-cream pb-24 pt-4">
      <div className="max-w-[75rem] mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-label text-electric-blue block mb-2.5">
              Fresh Dispatches
            </span>
            <h2 className="text-section-display text-ink">Latest Stories</h2>
          </div>
          <Link to="/blogs" className="btn-arc-blue self-start sm:self-auto">
            View All Posts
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

        {latest.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {latest.map((blog, index) => (
              <BlogCard
                key={blog._id || index}
                id={blog._id}
                title={blog.title}
                image={blog.image}
                category={blog.category}
                author_name={blog.author?.name}
                author_image={blog.author?.image}
                date={blog.createdAt}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border-2 border-dashed border-electric-blue/35 bg-white/70 p-12 text-center">
            <span className="pill-arc mb-4">Waiting for Stories</span>
            <h3 className="font-display font-bold text-2xl text-ink mb-2">
              No published posts yet
            </h3>
            <p className="text-muted-ink max-w-md mx-auto mb-6">
              Connect the backend server or head to your dashboard to publish the very first essay.
            </p>
            <Link to="/dashboard" className="btn-arc-blue">
              Go to Dashboard
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default LatestBlogs;
