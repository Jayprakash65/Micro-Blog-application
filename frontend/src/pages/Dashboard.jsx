import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("list");
  const token = localStorage.getItem("token");
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    image: null,
  });
  const [blogs, setBlogs] = useState([]);

  const onChangeHandler = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const fileHandler = (e) => {
    setFormData({ ...formData, image: e.target.files[0] });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("title", formData.title);
    data.append("category", formData.category);
    data.append("description", formData.description);
    data.append("image", formData.image);
    try {
      const res = await axios.post(
        "http://localhost:4000/blog/create",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      toast.success(res.data.message);
      setFormData({
        title: "",
        category: "",
        description: "",
        image: null,
      });
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    const allBlogs = async () => {
      try {
        const res = await axios.get("http://localhost:4000/blog/all", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setBlogs(res.data.blogs || []);
      } catch (error) {
        console.log("error", error);
      }
    };
    allBlogs();
  }, [token]);

  const removeBlog = async (blogId) => {
    try {
      const res = await axios.delete(
        `http://localhost:4000/blog/delete/${blogId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      toast.success(res.data.message);
      setBlogs(blogs.filter((blog) => blog._id !== blogId));
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const uniqueCategories = new Set(
    blogs.map((b) => b.category).filter(Boolean)
  ).size;

  return (
    <section className="bg-slate-grain on-dark text-white flex-1 py-12 sm:py-16">
      <div className="max-w-[75rem] mx-auto px-4 sm:px-6">
        {/* Top studio header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/25 bg-white/5 text-label text-white/90 mb-4">
              <span className="w-2 h-2 rounded-full bg-electric-blue" />
              Writer Studio
            </span>
            <h1 className="text-hero-display text-white">Dashboard</h1>
            <p className="text-body-large text-white/70 mt-3 max-w-xl">
              Draft new essays, manage published stories, and keep your corner of the journal sharp.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <div className="rounded-xl border border-white/15 bg-white/5 px-5 py-3">
              <span className="text-label text-white/55 block mb-1">Posts</span>
              <span className="font-display font-bold text-2xl text-white">
                {blogs.length}
              </span>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/5 px-5 py-3">
              <span className="text-label text-white/55 block mb-1">
                Categories
              </span>
              <span className="font-display font-bold text-2xl text-white">
                {uniqueCategories}
              </span>
            </div>
          </div>
        </div>

        {/* Main Studio Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-3 rounded-2xl border border-white/12 bg-dark-slate-soft/90 p-4 space-y-2">
            <p className="text-label text-white/45 px-3 pt-1 pb-2">
              Workspace
            </p>
            <button
              type="button"
              onClick={() => setActiveTab("list")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-mono text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                activeTab === "list"
                  ? "bg-electric-blue text-white shadow-[0_6px_18px_rgba(59,59,255,0.35)]"
                  : "text-white/70 hover:text-white hover:bg-white/10"
              }`}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="8" x2="21" y1="6" y2="6" />
                <line x1="8" x2="21" y1="12" y2="12" />
                <line x1="8" x2="21" y1="18" y2="18" />
                <line x1="3" x2="3.01" y1="6" y2="6" />
                <line x1="3" x2="3.01" y1="12" y2="12" />
                <line x1="3" x2="3.01" y1="18" y2="18" />
              </svg>
              List of Blogs
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("post")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-mono text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                activeTab === "post"
                  ? "bg-electric-blue text-white shadow-[0_6px_18px_rgba(59,59,255,0.35)]"
                  : "text-white/70 hover:text-white hover:bg-white/10"
              }`}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 5v14" />
                <path d="M5 12h14" />
              </svg>
              Post a Blog
            </button>
          </aside>

          {/* Content Panel with Illustrative Chrome */}
          <div className="lg:col-span-9 rounded-2xl border border-white/15 bg-dark-slate-soft/95 overflow-hidden shadow-[0_24px_50px_rgba(0,0,0,0.45)]">
            {/* Window Bar */}
            <div className="flex items-center justify-between px-5 py-3 bg-ink/50 border-b border-white/10">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              </div>
              <span className="font-mono text-[11px] font-bold tracking-wider uppercase text-white/55">
                {activeTab === "post" ? "new-story.mdx" : "published-posts.json"}
              </span>
              <span className="w-10" aria-hidden="true" />
            </div>

            <div className="p-6 sm:p-8">
              {activeTab === "post" ? (
                <div>
                  <div className="mb-7">
                    <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                      Post a new blog
                    </h2>
                    <p className="text-sm text-white/65 mt-1.5">
                      Add a compelling title, pick a category, and upload a cover image.
                    </p>
                  </div>

                  <form
                    onSubmit={submitHandler}
                    className="max-w-2xl flex flex-col gap-5"
                  >
                    <div>
                      <label
                        htmlFor="blog-title"
                        className="block text-label text-white/65 mb-2"
                      >
                        Title
                      </label>
                      <input
                        id="blog-title"
                        name="title"
                        value={formData.title}
                        onChange={onChangeHandler}
                        type="text"
                        placeholder="Give your story a memorable headline"
                        className="w-full px-4 py-3 rounded-xl bg-dark-slate border border-white/15 text-white placeholder:text-white/35 outline-none focus:border-electric-blue transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="blog-category"
                        className="block text-label text-white/65 mb-2"
                      >
                        Category
                      </label>
                      <input
                        id="blog-category"
                        name="category"
                        value={formData.category}
                        onChange={onChangeHandler}
                        type="text"
                        placeholder="e.g. Technology, Lifestyle, Design"
                        className="w-full px-4 py-3 rounded-xl bg-dark-slate border border-white/15 text-white placeholder:text-white/35 outline-none focus:border-electric-blue transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="blog-description"
                        className="block text-label text-white/65 mb-2"
                      >
                        Content
                      </label>
                      <textarea
                        id="blog-description"
                        name="description"
                        value={formData.description}
                        onChange={onChangeHandler}
                        rows={6}
                        placeholder="Write your article here..."
                        className="w-full px-4 py-3 rounded-xl bg-dark-slate border border-white/15 text-white placeholder:text-white/35 outline-none focus:border-electric-blue transition-colors resize-y"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="blog-image"
                        className="block text-label text-white/65 mb-2"
                      >
                        Cover Image
                      </label>
                      <label
                        htmlFor="blog-image"
                        className="flex items-center justify-between gap-4 px-4 py-3.5 rounded-xl bg-dark-slate border border-dashed border-white/25 hover:border-electric-blue text-sm cursor-pointer transition-colors"
                      >
                        <span className="truncate text-white/65">
                          {formData.image
                            ? formData.image.name
                            : "Select a cover image (PNG, JPG, WebP)"}
                        </span>
                        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-white bg-electric-blue px-3 py-1.5 rounded-lg shrink-0">
                          Choose
                        </span>
                      </label>
                      <input
                        id="blog-image"
                        onChange={fileHandler}
                        type="file"
                        accept="image/*"
                        className="sr-only"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="btn-arc-primary w-full sm:w-auto px-8 py-3.5"
                      >
                        Publish Blog
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                      <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                        List of Blogs
                      </h2>
                      <p className="text-sm text-white/60 mt-1">
                        Manage every published post in one view.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab("post")}
                      className="btn-arc-primary self-start sm:self-auto"
                    >
                      + New Post
                    </button>
                  </div>

                  {blogs.length > 0 ? (
                    <div className="overflow-x-auto rounded-xl border border-white/12">
                      <table className="min-w-full divide-y divide-white/10 text-left">
                        <thead className="bg-ink/40">
                          <tr>
                            <th className="px-4 py-3.5 text-label text-white/60">
                              Cover
                            </th>
                            <th className="px-4 py-3.5 text-label text-white/60">
                              Title
                            </th>
                            <th className="px-4 py-3.5 text-label text-white/60">
                              Category
                            </th>
                            <th className="px-4 py-3.5 text-label text-white/60 text-right">
                              Action
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10 bg-dark-slate/40">
                          {blogs.map((blog) => (
                            <tr
                              key={blog._id}
                              className="hover:bg-white/5 transition-colors"
                            >
                              <td className="px-4 py-3.5">
                                <img
                                  src={`http://localhost:4000/images/${blog.image}`}
                                  alt={blog.title}
                                  className="w-16 h-11 rounded-lg object-cover border border-white/15"
                                />
                              </td>
                              <td className="px-4 py-3.5 font-sans text-sm font-medium text-white max-w-xs truncate">
                                {blog.title}
                              </td>
                              <td className="px-4 py-3.5">
                                <span className="inline-flex items-center px-3 py-1 rounded-full border border-white/25 bg-electric-blue/25 text-white font-mono text-[11px] font-bold tracking-wider uppercase">
                                  {blog.category}
                                </span>
                              </td>
                              <td className="px-4 py-3.5 text-right">
                                <button
                                  type="button"
                                  onClick={() => removeBlog(blog._id)}
                                  aria-label={`Remove ${blog.title}`}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/20 text-white/80 hover:bg-white hover:text-ink font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                                >
                                  <svg
                                    width="13"
                                    height="13"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.4"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                  >
                                    <path d="M18 6 6 18" />
                                    <path d="m6 6 12 12" />
                                  </svg>
                                  Remove
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="rounded-xl border border-dashed border-white/20 bg-dark-slate/40 p-10 text-center">
                      <p className="font-display font-bold text-xl text-white mb-2">
                        No posts to display yet
                      </p>
                      <p className="text-sm text-white/60 mb-5">
                        Publish your first story to see it appear in this list.
                      </p>
                      <button
                        type="button"
                        onClick={() => setActiveTab("post")}
                        className="btn-arc-primary"
                      >
                        Write First Post
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
