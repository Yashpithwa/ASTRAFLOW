"use client";

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { User, Coins, Brain, Zap, Mail, Shield, Check, X } from "lucide-react";
import axios from "axios";

export default function Home() {
  const [user, setUser] = useState({ username: "Guest", points: 1000 });
  const [gmailConnected, setGmailConnected] = useState(false);

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const username = localStorage.getItem("username") || "Guest";
    const points = parseInt(localStorage.getItem("points")) || 1000;
    setUser({ username, points });
    setGmailConnected(false);
  }, []);

  const handleConnectGmail = async () => {
    if (!userId) return alert("User not logged in");
    try {
      const res = await axios.get(`http://localhost:5000/gmail/auth-url/${userId}`);
      const authUrl = res.data.url;
      if (authUrl) window.open(authUrl, "_blank");
    } catch (err) {
      console.error(err);
      alert("Failed to get Gmail URL");
    }
  };

  const features = [
    { icon: Brain, title: "AI Sentiment Detection", description: "Analyze email sentiment with advanced AI.", gradient: "from-purple-600 to-pink-600", link: "/sentiment" },
    { icon: Zap, title: "Smart Auto-Reply", description: "Generate intelligent responses automatically.", gradient: "from-blue-600 to-cyan-600", link: "/autoreply" },
    { icon: Mail, title: "Bulk Email from CSV", description: "Send personalized emails to thousands instantly.", gradient: "from-green-600 to-emerald-600", link: "/bulkmsg" },
    { icon: Shield, title: "Spam Detection", description: "Check any text for spam instantly.", gradient: "from-orange-600 to-red-600", link: "/spam-check" },
  ];

  const plans = [
    {
      name: "Free",
      price: "₹0/month",
      features: [
        "AI Sentiment Detection",
        "Smart Auto-Reply (Limited)",
        "Bulk CSV Uploads",
        "1 Gmail Account Access",
        "Tokens: 1,000",
        "AI Assistant: ❌",
      ],
      buttonText: "Start Free",
      highlight: false,
    },
    {
      name: "Pro",
      price: "₹499/month",
      features: [
        "All Free Features",
        "Spam Detection",
        "Priority Sending",
        "Email Analytics",
        "3 Gmail Accounts Access",
        "Tokens: 10,000",
        "AI Assistant: ✅",
      ],
      buttonText: "Upgrade to Pro",
      highlight: true,
    },
    {
      name: "Premium",
      price: "₹999/month",
      features: [
        "All Pro Features",
        "Dedicated Support",
        "Custom AI Rules",
        "Advanced Reporting",
        "10 Gmail Accounts Access",
        "Tokens: 1,00,000",
        "AI Assistant: ✅",
      ],
      buttonText: "Upgrade to Premium",
      highlight: false,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-black text-white overflow-x-hidden font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-black/95 backdrop-blur-lg border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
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
                <Link to="/profile">
                  <span className="text-gray-300">{user.username}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="pt-28 pb-32 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative overflow-hidden text-center">
          <div className="absolute -left-20 top-10 w-96 h-96 bg-gray-800 rounded-full mix-blend-lighten filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute right-10 top-24 w-96 h-96 bg-gray-700 rounded-full mix-blend-lighten filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

          <span className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-gray-800 to-gray-700 text-gray-300 text-sm font-semibold border border-gray-700 shadow-sm">
            Welcome back
          </span>

          <h1 className="mt-6 text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-400 via-gray-300 to-gray-500 bg-clip-text text-transparent leading-tight">
            Automate your inbox with ASTRAFLOW
          </h1>

          <p className="mt-6 text-lg text-gray-400 max-w-3xl mx-auto">
            Save time with AI-driven rules, sentiment detection, and bulk mailing — built for teams and creators.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {!gmailConnected ? (
              <button
                onClick={handleConnectGmail}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                Connect Gmail
              </button>
            ) : (
              <div className="px-6 py-3 rounded-xl bg-gray-900 border border-gray-700 text-green-400 font-semibold">
                Gmail Connected ✅
              </div>
            )}
            <Link
              to="/sentiment"
              className="px-6 py-3 rounded-xl bg-transparent border-2 border-gray-700 text-white font-semibold hover:bg-gray-900 transition-all"
            >
              Try Sentiment
            </Link>
          </div>
        </div>
      </header>

      {/* Features */}
      <section className="px-6 lg:px-8 py-20 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-14 text-center">Features</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <Link
                key={i}
                to={f.link}
                className="group bg-gray-900 border border-gray-800 rounded-3xl p-8 hover:border-gray-600 hover:scale-105 transition-all duration-300 shadow-lg"
              >
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${f.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                  <Icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{f.title}</h3>
                <p className="text-gray-400 leading-relaxed">{f.description}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Plans */}
      <section className="py-24 px-6 lg:px-8 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h2 className="text-5xl font-bold mb-6">Pricing Plans</h2>
          <p className="text-xl text-gray-400 mb-12">
            Upgrade for priority sending, higher quota, AI Assistant, and advanced analytics. Cancel anytime.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, idx) => (
              <div
                key={idx}
                className={`bg-gray-900 rounded-3xl p-8 border-2 ${
                  plan.highlight
                    ? "border-yellow-500 shadow-2xl shadow-yellow-800/50"
                    : "border-gray-700"
                } hover:border-gray-600 transition-all duration-300`}
              >
                <div className="text-center mb-6">
                  <div className="text-4xl md:text-5xl font-bold mb-2">{plan.name}</div>
                  <div className="text-gray-400">{plan.price}</div>
                </div>

                <div className="space-y-4 mb-8 text-left">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      {feature.includes("❌") ? (
                        <X className="w-5 h-5 text-red-500" />
                      ) : (
                        <Check className={`w-5 h-5 ${plan.highlight ? "text-yellow-400" : "text-gray-500"}`} />
                      )}
                      <span className="text-gray-300">{feature.replace("✅","").replace("❌","")}</span>
                    </div>
                  ))}
                </div>

                <Link to="/payment">
                  <button
                    className={`w-full px-6 py-3 rounded-xl font-semibold ${
                      plan.highlight ? "bg-yellow-500 text-black hover:bg-yellow-600" : "bg-white text-black hover:scale-105"
                    } transition-all`}
                  >
                    {plan.buttonText}
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 lg:px-8 bg-black border-t border-gray-900 text-gray-400">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-6">
          <div className="text-sm text-center lg:text-left">
            © {new Date().getFullYear()} ASTRAFLOW. All rights reserved.
          </div>
          <div className="flex flex-wrap justify-center lg:justify-start items-center gap-6 text-sm">
            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white">Terms of Service</Link>
            <Link to="/support" className="hover:text-white">Support</Link>
            <span className="hidden lg:inline">•</span>
          </div>
        </div>
      </footer>

      {/* Animations */}
      <style jsx>{`
        @keyframes blob {
          0%,100% { transform: translate(0,0) scale(1); }
          25% { transform: translate(20px,-50px) scale(1.05); }
          50% { transform: translate(-20px,20px) scale(0.95); }
          75% { transform: translate(50px,50px) scale(1.02); }
        }
        .animate-blob { animation: blob 10s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
      `}</style>
    </div>
  );
}
