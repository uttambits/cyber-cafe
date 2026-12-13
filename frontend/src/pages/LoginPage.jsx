import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../utils/helpers";
import { Eye, EyeOff, Wifi, LogIn } from "lucide-react";
import toast from "react-hot-toast";
import LoadingSpinner from "../components/common/LoadingSpinner";
// import {HeroBackground} from "./HomePage";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard";

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.full_name.split(" ")[0]}!`);
      navigate(user.role === "admin" ? "/admin" : from, { replace: true });
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-800 via-brand-500 to-brand-600 flex items-center justify-center px-4 py-4">
      {/* <HeroBackground /> */}
      <div className="w-full max-w-lg grid grid-cols-1 lg:grid-cols-2 lg:max-w-4xl gap-20 animate-slide-up">
        {/* Left panel */}
        <div className="hidden lg:flex flex-col justify-center">
          <div>
            <img
              src="/images/welcome.svg"
              alt="Welcome-image"
              className="object-cover"
            />
          </div>
        </div>
        <div className="w-full max-w-md animate-slide-up">
          {/* Logo */}
          <div className="text-center mb-6">
            <div className="flex justify-center lg:hidden mb-5">
              <Link to="/" className="flex items-center gap-2.5 ">
                <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center shadow-brand">
                  <Wifi size={20} className="text-white" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-semibold text-lg leading-4 text-white font-display">
                    Shaurya
                  </span>
                  <span className="text-xs leading-none text-brand-300 ">
                    eServices
                  </span>
                </div>
              </Link>
            </div>
            {/* <h1 className="text-3xl font-bold text-orange-500 font-display">
              Welcome back
            </h1>
            <p className="text-surface-50 text-sm mt-1">
              Sign in to your account
            </p> */}
          </div>

          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="mb-6 text-center">
              <h2 className="text-2xl font-semibold text-brand-500 font-display">
                Login
              </h2>
              <p className="text-regular mt-1">Enter your login credentials</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="label">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                  className="input"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1.5">
                  <label className="label !mb-0">Password</label>
                  <Link
                    to="/forgot-password"
                    className="text-xs text-brand-500 hover:text-brand-600 hover:underline font-medium transition-colors"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <input
                    type={showPwd ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    autoComplete="current-password"
                    className="input pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd(!showPwd)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600 transition-colors"
                  >
                    {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full justify-center text-base"
              >
                {loading ? (
                  <>
                    <LoadingSpinner size="sm" /> Signing in…
                  </>
                ) : (
                  <>
                    <LogIn size={16} /> Sign In
                  </>
                )}
              </button>
            </form>

            <div className="pt-5 border-t border-surface-100 text-center">
              <p className="text-light">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="text-brand-500 font-medium hover:underline"
                >
                  Create one free
                </Link>
              </p>
            </div>
            {/* <div className="pt-4 border-t border-surface-100 text-center">
              <Link
                to="/"
                className="text-light hover:text-brand-600 transition-colors"
              >
                ← Back to Home
              </Link>
            </div> */}
          </div>
        </div>
        {/* <div className="hidden lg:flex flex-col justify-center">
          <div className="flex justify-center mb-5">
            <Link to="/" className="flex items-center gap-2.5 ">
              <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center shadow-brand">
                <Wifi size={20} className="text-white" />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-semibold text-lg leading-4 text-white font-display">
                  Shaurya
                </span>
                <span className="text-xs leading-none text-brand-300 ">
                  eServices
                </span>
              </div>
            </Link>
          </div>
          <div>
            <img
              src="/images/w1.svg"
              alt="Anuj Prasad"
              // className=" object-cover"
              className=" object-cover -scale-x-100"
            />
          </div>
        </div> */}
      </div>
    </div>
  );
}
