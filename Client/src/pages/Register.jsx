import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { ArrowRight, Eye, EyeOff } from "lucide-react";

export default function Register() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const register = async () => {
    setError("");
    if (!form.username || !form.email || !form.password) {
      setError("Please fill all fields!");
      return;
    }

    try {
      setLoading(true);
      const cleanForm = {
        username: form.username.trim(),
        email: form.email.trim(),
        password: form.password,
      };
      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        cleanForm
      );

      if (res.data.success) {
        navigate("/login");
      } else {
        setError(res.data.message || "Registration failed!");
      }
    } catch (err) {
      console.log(err.response?.data);
      setError(err.response?.data?.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-gray-800 rounded-full mix-blend-lighten filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-gray-700 rounded-full mix-blend-lighten filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      {/* Register card */}
      <div className="relative z-10 w-full max-w-md p-8 bg-gray-900 rounded-3xl shadow-2xl border-2 border-gray-800 hover:shadow-3xl transition-all animate-fade-in-up">
        <h2 className="text-4xl font-bold text-white mb-4 text-center">Create Account</h2>
        <p className="text-gray-400 text-center mb-6">Sign up to get started</p>

        <div className="space-y-4">
          {/* Username */}
          <div className="relative">
            <input
              type="text"
              name="username"
              placeholder=" "
              className="peer w-full px-4 py-3 rounded-xl bg-black border-2 border-gray-800 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-gray-700 transition-all"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
            />
            <label className="absolute left-4 top-3 text-gray-400 text-sm transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-gray-300 peer-focus:text-sm">
              Username
            </label>
          </div>

          {/* Email */}
          <div className="relative">
            <input
              type="email"
              name="email"
              placeholder=" "
              className="peer w-full px-4 py-3 rounded-xl bg-black border-2 border-gray-800 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-gray-700 transition-all"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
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
              onChange={(e) => setForm({ ...form, password: e.target.value })}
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
        </div>

        {error && (
          <div className="text-red-500 text-sm mt-2 text-center">{error}</div>
        )}

        {/* Register button */}
        <button
          onClick={register}
          disabled={loading}
          className="w-full mt-6 px-6 py-3 rounded-xl bg-gradient-to-r from-gray-700 to-gray-600 text-white font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
        >
          {loading ? "Registering..." : "Register"}
          <ArrowRight className="w-5 h-5" />
        </button>

        {/* Social sign-up */}
        <div className="flex flex-col gap-3 mt-6">
          <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-red-600 hover:brightness-110 transition font-semibold">
            Sign up with Google
          </button>
          <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gray-800 hover:brightness-110 transition font-semibold">
            Sign up with GitHub
          </button>
        </div>

        {/* Login link */}
        <div className="mt-6 text-center text-gray-400">
          Already have an account?{" "}
          <Link to="/login" className="text-white font-semibold hover:underline">
            Login
          </Link>
        </div>
      </div>

      {/* Inline animations */}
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
