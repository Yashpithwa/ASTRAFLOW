"use client";

import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Coins, LogOut, Check, X } from "lucide-react";

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    username: "Guest",
    points: 1000,
    plan: "Free",
    features: [
      { name: "1000 Tokens", enabled: true },
      { name: "AI Assistant", enabled: false },
      { name: "1 Gmail Account Access", enabled: true },
      { name: "Basic Auto-Reply", enabled: true },
    ],
  });

  useEffect(() => {
    const username = localStorage.getItem("username") || "Guest";
    const points = parseInt(localStorage.getItem("points")) || 1000;
    const plan = localStorage.getItem("plan") || "Free";

    let features = [];
    if (plan === "Free") {
      features = [
        { name: "1000 Tokens", enabled: true },
        { name: "AI Assistant", enabled: false },
        { name: "1 Gmail Account Access", enabled: true },
        { name: "Basic Auto-Reply", enabled: true },
      ];
    } else if (plan === "Pro") {
      features = [
        { name: "10,000 Tokens", enabled: true },
        { name: "AI Assistant", enabled: true },
        { name: "3 Gmail Accounts Access", enabled: true },
        { name: "Faster Auto-Reply", enabled: true },
        { name: "Priority Support", enabled: true },
      ];
    } else if (plan === "Premium") {
      features = [
        { name: "1,00,000 Tokens", enabled: true },
        { name: "AI Assistant", enabled: true },
        { name: "10 Gmail Accounts Access", enabled: true },
        { name: "Fast & Smart Auto-Reply", enabled: true },
        { name: "Advanced Analytics", enabled: true },
        { name: "Dedicated Support", enabled: true },
      ];
    }

    setUser({ username, points, plan, features });
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-white overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-black/95 backdrop-blur-lg border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-700 via-gray-600 to-gray-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 cursor-pointer">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <Link to="/home">
                <span className="text-xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                  ASTRAFLOW
                </span>
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-yellow-600/20 to-orange-600/20 border border-yellow-600/30">
                <Coins className="w-5 h-5 text-yellow-400" />
                <span className="text-yellow-400 font-semibold">{user.points}</span>
              </div>
              <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-gray-800/50 border border-gray-700">
                <User className="w-5 h-5 text-white" />
                <span className="text-gray-300">{user.username}</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Profile Hero */}
      <header className="pt-28 pb-16 text-center px-8">
        <h1 className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-400 via-gray-300 to-gray-500 bg-clip-text text-transparent">
          Your Profile
        </h1>
        <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
          Welcome back, <span className="text-yellow-400">{user.username}</span>! Review your subscription and manage your features.
        </p>
      </header>

      {/* Profile Details */}
      <section className="max-w-4xl mx-auto px-8 pb-24">
        <div className="bg-gradient-to-br from-gray-900 to-black border border-gray-700 rounded-3xl p-8 shadow-lg">
          <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-bold">{user.username}</h2>
              <p className="text-gray-400 mt-1">
                Current Plan: <span className="text-yellow-400 font-semibold">{user.plan}</span>
              </p>
              <p className="text-gray-400 mt-1">
                Tokens Left: <span className="text-yellow-400 font-semibold">{user.points}</span>
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 font-semibold transition-all shadow-md hover:shadow-lg"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-6">Your Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {user.features.map((f, idx) => (
                <div
                  key={idx}
                  className={`flex items-center gap-3 p-4 rounded-xl border border-gray-700 bg-gray-800/50 transition hover:bg-gray-800/70`}
                >
                  {f.enabled ? (
                    <Check className="w-5 h-5 text-green-400" />
                  ) : (
                    <X className="w-5 h-5 text-red-400" />
                  )}
                  <span className={`text-gray-300 ${f.enabled ? "" : "line-through opacity-70"}`}>{f.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Upgrade / Action buttons */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-6">
            <Link
              to="/pay"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 font-semibold shadow-lg hover:scale-105 transition transform"
            >
              Upgrade Plan
            </Link>
            <Link
              to="/home"
              className="px-6 py-3 rounded-xl border border-gray-700 text-gray-300 hover:text-white transition"
            >
              Go to Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-8 bg-black border-t border-gray-900 text-gray-400">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm">© {new Date().getFullYear()} ASTRAFLOW. All rights reserved.</div>
          <div className="flex items-center gap-4 text-sm">
            <Link to="/privacy" className="hover:text-white">Privacy</Link>
            <span className="text-gray-700">•</span>
            <Link to="/terms" className="hover:text-white">Terms</Link>
            <span className="text-gray-700">•</span>
            <Link to="/support" className="hover:text-white">Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
