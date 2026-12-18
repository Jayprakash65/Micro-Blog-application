import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    image: null,
  });
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onChangeHandler = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const fileHandler = (e) => {
    setFormData({ ...formData, image: e.target.files[0] });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("password", formData.password);
      data.append("image", formData.image);
      setLoading(true);
      const res = await axios.post(
        "http://localhost:4000/user/register",
        data,
        {
          headers: {
            "Content-Type": "multipart/formData",
          },
        }
      );
      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/login");
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-electric-grain flex-1 py-16 sm:py-24 px-4 flex items-center justify-center">
      <div className="w-full max-w-md rounded-2xl bg-cream border-2 border-deep-indigo/20 p-7 sm:p-9 shadow-[12px_12px_0px_#1A1A8C]">
        <div className="text-center mb-7">
          <span className="pill-arc mb-4">Join Meta Blog</span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-ink tracking-tight">
            Create your account
          </h1>
          <p className="text-sm text-muted-ink mt-2">
            Start publishing stories and connecting with readers today.
          </p>
        </div>

        <form onSubmit={submitHandler} className="flex flex-col gap-4 w-full">
          <div>
            <label
              htmlFor="signup-name"
              className="block text-label text-muted-ink mb-2"
            >
              Full Name
            </label>
            <input
              id="signup-name"
              onChange={onChangeHandler}
              name="name"
              value={formData.name}
              type="text"
              placeholder="Your name"
              className="w-full px-4 py-3 rounded-xl bg-white border border-deep-indigo/20 text-ink placeholder:text-muted-ink/70 outline-none focus:border-electric-blue transition-colors"
              required
            />
          </div>

          <div>
            <label
              htmlFor="signup-email"
              className="block text-label text-muted-ink mb-2"
            >
              Email
            </label>
            <input
              id="signup-email"
              onChange={onChangeHandler}
              name="email"
              value={formData.email}
              type="email"
              placeholder="Your email"
              className="w-full px-4 py-3 rounded-xl bg-white border border-deep-indigo/20 text-ink placeholder:text-muted-ink/70 outline-none focus:border-electric-blue transition-colors"
              required
            />
          </div>

          <div>
            <label
              htmlFor="signup-password"
              className="block text-label text-muted-ink mb-2"
            >
              Password
            </label>
            <input
              id="signup-password"
              onChange={onChangeHandler}
              name="password"
              value={formData.password}
              type="password"
              placeholder="Your password"
              className="w-full px-4 py-3 rounded-xl bg-white border border-deep-indigo/20 text-ink placeholder:text-muted-ink/70 outline-none focus:border-electric-blue transition-colors"
              required
            />
          </div>

          <div>
            <label
              htmlFor="signup-avatar"
              className="block text-label text-muted-ink mb-2"
            >
              Profile Image
            </label>
            <label
              htmlFor="signup-avatar"
              className="flex items-center justify-between gap-3 w-full px-4 py-3 rounded-xl bg-white border border-dashed border-electric-blue/50 hover:border-electric-blue text-sm cursor-pointer transition-colors"
            >
              <span className="truncate text-muted-ink">
                {formData.image ? formData.image.name : "Choose an image file..."}
              </span>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-electric-blue shrink-0">
                Browse
              </span>
            </label>
            <input
              id="signup-avatar"
              onChange={fileHandler}
              accept="image/*"
              type="file"
              className="sr-only"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-arc-blue w-full py-3.5 mt-2 disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p className="text-center text-sm text-muted-ink mt-6 pt-5 border-t border-deep-indigo/10">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-mono text-xs font-bold uppercase tracking-wider text-electric-blue hover:underline underline-offset-4"
          >
            Login Here
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Signup;
