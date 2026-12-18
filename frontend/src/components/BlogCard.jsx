import { Link } from "react-router-dom";

const BlogCard = ({
  id,
  title,
  category,
  image,
  author_name,
  author_image,
  date,
}) => {
  const formattedDate = date
    ? new Date(date).toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      })
    : "";

  return (
    <article className="group flex flex-col h-full bg-white rounded-2xl border border-deep-indigo/15 overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-electric-blue hover:shadow-[6px_6px_0px_#3B3BFF]">
      <Link
        to={`/blog/${id}`}
        className="block overflow-hidden aspect-[16/10] bg-electric-blue/5 border-b border-deep-indigo/10"
      >
        <img
          src={`http://localhost:4000/images/${image}`}
          alt={title || "Blog cover image"}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </Link>

      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <div className="mb-3.5">
          <span className="inline-flex items-center px-3 py-1 rounded-full border border-electric-blue/70 text-electric-blue font-mono text-[11px] font-bold tracking-[0.05em] uppercase">
            {category || "General"}
          </span>
        </div>

        <h3 className="font-display font-bold text-xl leading-[1.2] tracking-[-0.01em] text-ink group-hover:text-electric-blue transition-colors line-clamp-2">
          <Link to={`/blog/${id}`}>{title}</Link>
        </h3>

        <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t border-deep-indigo/10 text-muted-ink">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              className="w-8 h-8 rounded-full object-cover border border-electric-blue/25 shrink-0"
              src={`http://localhost:4000/images/${author_image}`}
              alt={author_name || "Author"}
            />
            <span className="font-sans text-sm font-medium text-ink truncate">
              {author_name}
            </span>
          </div>
          {formattedDate && (
            <time className="font-mono text-[11px] font-bold tracking-wider uppercase text-muted-ink shrink-0">
              {formattedDate}
            </time>
          )}
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
