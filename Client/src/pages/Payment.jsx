"use client";

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { User, Coins, Check } from "lucide-react";

export default function Payment() {
  const [user, setUser] = useState({ username: "Guest", points: 1000 });

  useEffect(() => {
    const username = localStorage.getItem("username") || "Guest";
    const points = parseInt(localStorage.getItem("points")) || 1000;
    setUser({ username, points });
  }, []);

  const plans = [
    {
      name: "Free",
      price: "₹0/month",
      features: [
        "1000 Tokens",
        "AI Assistant ❌",
        "1 Gmail Account Access",
        "Basic Auto-Reply",
        "Save up to 1 hour/week",
      ],
      buttonText: "Start Free",
      highlight: false,
    },
    {
      name: "Pro",
      price: "₹499/month",
      features: [
        "10,000 Tokens",
        "AI Assistant ✅",
        "3 Gmail Accounts Access",
        "Faster Auto-Reply",
        "Save up to 6 hours/week",
      ],
      buttonText: "Upgrade to Pro",
      highlight: true,
    },
    {
      name: "Premium",
      price: "₹999/month",
      features: [
        "1,00,000 Tokens",
        "AI Assistant ✅",
        "10 Gmail Accounts Access",
        "Fast & Smart Auto-Reply",
        "Advanced Analytics",
        "Save up to 15 hours/week",
      ],
      buttonText: "Upgrade to Premium",
      highlight: false,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-black text-white overflow-x-hidden">
      {/* Navbar same as Home.jsx */}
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

      {/* Hero Section */}
      <header className="pt-28 pb-16 text-center px-8">
        <h1 className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-400 via-gray-300 to-gray-500 bg-clip-text text-transparent">
          Upgrade Your Plan
        </h1>
        <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
          You saved <span className="text-yellow-400 font-semibold">6 hours</span> this week by using ASTRAFLOW AI!
          Unlock more features and save even more time by upgrading your plan.
        </p>
      </header>

      {/* Plans Section */}
      <section className="py-24 px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 border-2 ${
                plan.highlight ? "border-yellow-500 shadow-2xl shadow-yellow-800/50" : "border-gray-700"
              } hover:border-gray-600 transition-all duration-300`}
            >
              <div className="text-center mb-6">
                <div className="text-4xl md:text-5xl font-bold mb-2">{plan.name}</div>
                <div className="text-gray-400">{plan.price}</div>
              </div>

              <div className="space-y-4 mb-8 text-left">
                {plan.features.map((feature, fidx) => (
                  <div key={fidx} className="flex items-center gap-3">
                    <Check
                      className={`w-5 h-5 ${plan.highlight ? "text-yellow-400" : "text-gray-500"}`}
                    />
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>

          <Link to={"/pay"}> <button
                className={`w-full px-6 py-3 rounded-xl font-semibold ${
                  plan.highlight
                    ? "bg-yellow-500 text-black hover:bg-yellow-600"
                    : "bg-white text-black hover:scale-105"
                } transition-all`}
            
              >
                {plan.buttonText}
              </button></Link>
            </div>
          ))}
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
