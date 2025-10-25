import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { ArrowRight, Eye, EyeOff } from "lucide-react";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const login = async () => {
    setError("");
    if (!form.email || !form.password) {
      setError("Please fill all fields!");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/auth/login", form);

      if (res.data.success) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("userId", res.data.userId);
        localStorage.setItem("username", res.data.username);
        localStorage.setItem("points", res.data.points);
        navigate("/home");
      } else {
        setError(res.data.message || "Login failed!");
      }
    } catch (err) {
      console.error(err.response?.data);
      setError(err.response?.data?.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white relative overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-gray-800 rounded-full mix-blend-lighten filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-gray-700 rounded-full mix-blend-lighten filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      {/* Login card */}
      <div className="relative z-10 w-full max-w-md p-8 bg-gray-900 rounded-3xl shadow-2xl border-2 border-gray-800 hover:shadow-3xl transition-all animate-fade-in-up">
        <h2 className="text-4xl font-bold text-white mb-4 text-center">Welcome Back</h2>
        <p className="text-gray-400 text-center mb-6">Login to continue</p>

        {/* Input fields */}
        <div className="space-y-4">
          {/* Email */}
          <div className="relative">
            <input
              type="email"
              name="email"
              placeholder=" "
              className="peer w-full px-4 py-3 rounded-xl bg-black border-2 border-gray-800 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-gray-700 transition-all"
              value={form.email}
              onChange={handleInputChange}
            />
            <label className="absolute left-4 top-3 text-gray-400 text-sm transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-gray-300 peer-focus:text-sm">
              Email
            </label>
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder=" "
              className="peer w-full px-4 py-3 rounded-xl bg-black border-2 border-gray-800 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-gray-700 transition-all"
              value={form.password}
              onChange={handleInputChange}
            />
            <label className="absolute left-4 top-3 text-gray-400 text-sm transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-gray-300 peer-focus:text-sm">
              Password
            </label>
            <div
              className="absolute right-4 top-3 cursor-pointer text-gray-400"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff /> : <Eye />}
            </div>
          </div>

          {/* Remember me & forgot password */}
          <div className="flex justify-between items-center text-sm text-gray-400">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={() => setRememberMe(!rememberMe)}
                className="w-4 h-4 accent-gray-600"
              />
              Remember Me
            </label>
            <Link to="/forgot-password" className="hover:underline text-white">
              Forgot Password?
            </Link>
          </div>
        </div>

        {error && (
          <div className="text-red-500 text-sm mt-2 text-center">{error}</div>
        )}

        {/* Login button */}
        <button
          onClick={login}
          disabled={loading}
          className="w-full mt-6 px-6 py-3 rounded-xl bg-gradient-to-r from-gray-700 to-gray-600 text-white font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
        >
          {loading ? "Logging in..." : "Login"}
          <ArrowRight className="w-5 h-5" />
        </button>

        {/* Social login */}
        <div className="flex flex-col gap-3 mt-6">
          <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-red-600 hover:brightness-110 transition font-semibold">
            Login with Google
          </button>
          <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gray-800 hover:brightness-110 transition font-semibold">
            Login with GitHub
          </button>
        </div>

        {/* Sign up link */}
        <div className="mt-6 text-center text-gray-400">
          Don't have an account?{" "}
          <Link to="/register" className="text-white font-semibold hover:underline">
            Sign Up
          </Link>
        </div>
      </div>

      {/* Inline styles for animations */}
      <style>
        {`
          @keyframes blob {
            0%, 100% { transform: translate(0,0) scale(1); }
            25% { transform: translate(20px,-50px) scale(1.1); }
            50% { transform: translate(-20px,20px) scale(0.9); }
            75% { transform: translate(50px,50px) scale(1.05); }
          }
          @keyframes fade-in-up {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-blob { animation: blob 10s infinite; }
          .animation-delay-2000 { animation-delay: 2s; }
          .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
        `}
      </style>
    </div>
  );
}
