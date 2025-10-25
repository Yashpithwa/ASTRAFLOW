"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { User, Coins } from "lucide-react";
import { Link } from "react-router-dom";

export default function SpamDetection() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState({ username: "Guest", points: 1000 });

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const username = localStorage.getItem("username") || "Guest";
    const points = parseInt(localStorage.getItem("points")) || 1000;
    setUser({ username, points });
  }, []);

  const handleCheck = async () => {
    if (!text) return;
    setLoading(true);
    setResult(null);

    try {
      const res = await axios.post("http://localhost:5000/api/spam-check", {
        text,
        userId,
      });

      setResult(res.data);

      // Update user points from backend response
      if (!res.data.error && res.data.pointsLeft !== undefined) {
        setUser((prev) => ({ ...prev, points: res.data.pointsLeft }));
      }
    } catch (err) {
      console.error(err);
      setResult({ error: "Failed to detect spam" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white px-8 pt-28 pb-16">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-700 via-gray-600 to-gray-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 cursor-pointer">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <Link to="/home">
                <span className="text-xl font-bold bg-gradient-to-r from-white via-gray-300 to-gray-400 bg-clip-text text-transparent">
                  ASTRAFLOW
                </span>
              </Link>
            </div>

            {/* User Info */}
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

      {/* Hero */}
      <div className="text-center mb-10 max-w-3xl mx-auto relative">
        <h1 className="text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-gray-400 via-gray-300 to-gray-500 bg-clip-text text-transparent animate-pulse">
          Spam Detection
        </h1>
        <p className="mt-3 text-gray-400">
          Detect unwanted or spam emails instantly.
        </p>
        <p className="text-gray-400">
          Paste your email or text below and check its spam status.
        </p>

        {/* Blobs for subtle background effect */}
        <div className="absolute -left-20 top-10 w-60 h-60 bg-gray-800 rounded-full mix-blend-lighten filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute right-10 top-20 w-60 h-60 bg-gray-700 rounded-full mix-blend-lighten filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      {/* Input + Button */}
      <div className="flex flex-col items-center gap-4">
        <textarea
          className="w-full max-w-md p-4 rounded-2xl text-white bg-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-inner resize-none transition-all duration-300 hover:ring-blue-400"
          rows={6}
          placeholder="Paste your email or text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button
          onClick={handleCheck}
          disabled={loading}
          className={`px-12 py-3 rounded-2xl font-bold text-lg transition-all duration-300 ${
            loading
              ? "bg-gray-600 cursor-not-allowed"
              : "bg-gradient-to-r from-blue-600 to-cyan-600 hover:shadow-2xl hover:scale-105"
          }`}
        >
          {loading ? "Checking..." : "Check Spam"}
        </button>
      </div>

      {/* Result Card */}
      {result && (
        <div className="mt-8 p-6 rounded-3xl bg-gray-900 border border-gray-700 max-w-md mx-auto text-center shadow-lg animate-fadeIn">
          {result.error ? (
            <span className="text-red-400 font-semibold">{result.error}</span>
          ) : (
            <>
              <p className="text-xl font-semibold">
                Label:{" "}
                <span
                  className={
                    result.label === "spam" ? "text-red-400" : "text-green-400"
                  }
                >
                  {result.label}
                </span>
              </p>
              <p className="mt-2 text-gray-300">Confidence: {result.confidence}%</p>

              {/* Top 3 SHAP Words */}
              {result.top_words && result.top_words.length > 0 && (
                <div className="mt-4 text-left">
                  <h3 className="text-gray-300 font-semibold mb-2">Top Contributing Words:</h3>
                  <ul className="text-gray-400 list-disc list-inside">
                    {result.top_words.map((w, i) => (
                      <li key={i}>
                        {w.word} → impact: {w.impact}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Animations */}
      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -50px) scale(1.05); }
          50% { transform: translate(-20px, 20px) scale(0.95); }
          75% { transform: translate(50px, 50px) scale(1.02); }
        }
        .animate-blob {
          animation: blob 10s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
}
