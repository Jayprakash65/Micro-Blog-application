import axios from "axios";
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { StoreContext } from "../context/StoreContext";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const { loginUser } = useContext(StoreContext);
  const onChangeHandler = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await axios.post(
        "http://localhost:4000/user/login",
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (res.data.success) {
        const { user, token } = res.data;
        loginUser(user, token);
        toast.success(res.data.message);
        navigate("/");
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
          <span className="pill-arc mb-4">Welcome Back</span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-ink tracking-tight">
            Sign in to your account
          </h1>
          <p className="text-sm text-muted-ink mt-2">
            Pick up right where you left off in your writing studio.
          </p>
        </div>

        <form onSubmit={submitHandler} className="flex flex-col gap-4 w-full">
          <div>
            <label
              htmlFor="login-email"
              className="block text-label text-muted-ink mb-2"
            >
              Email
            </label>
            <input
              id="login-email"
              name="email"
              value={formData.email}
              onChange={onChangeHandler}
              type="email"
              placeholder="Your email"
              className="w-full px-4 py-3 rounded-xl bg-white border border-deep-indigo/20 text-ink placeholder:text-muted-ink/70 outline-none focus:border-electric-blue transition-colors"
              required
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-label text-muted-ink mb-2"
            >
              Password
            </label>
            <input
              id="login-password"
              name="password"
              value={formData.password}
              onChange={onChangeHandler}
              type="password"
              placeholder="Your password"
              className="w-full px-4 py-3 rounded-xl bg-white border border-deep-indigo/20 text-ink placeholder:text-muted-ink/70 outline-none focus:border-electric-blue transition-colors"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-arc-blue w-full py-3.5 mt-2 disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="text-center text-sm text-muted-ink mt-6 pt-5 border-t border-deep-indigo/10">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="font-mono text-xs font-bold uppercase tracking-wider text-electric-blue hover:underline underline-offset-4"
          >
            Register Here
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Login;
