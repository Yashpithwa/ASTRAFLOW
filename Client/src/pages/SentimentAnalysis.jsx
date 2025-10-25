"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { User, Coins, Smile, Frown, Meh, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function SentimentAnalysis() {
  const [topN, setTopN] = useState(5);
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [user, setUser] = useState({ username: "Guest", points: 1000 });

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const username = localStorage.getItem("username") || "Guest";
    const points = parseInt(localStorage.getItem("points")) || 1000;
    setUser({ username, points });
  }, []);

  const fetchSentiment = async () => {
    if (!userId) {
      setError("User not logged in!");
      setEmails([]);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await axios.get(
        `http://localhost:5000/api/sentiment/${userId}?topN=${topN}`
      );

      if (res.data && Array.isArray(res.data.analyzed)) {
        setEmails(res.data.analyzed);

        if (res.data.pointsLeft !== undefined) {
          setUser((prev) => ({ ...prev, points: res.data.pointsLeft }));
          localStorage.setItem("points", res.data.pointsLeft);
        }
      } else {
        setEmails([]);
        setError(res.data.message || "No emails found");
      }
    } catch (err) {
      console.error(err);
      setEmails([]);
      setError(err.response?.data?.message || "Failed to fetch sentiment");
    } finally {
      setLoading(false);
    }
  };

  // Aggregate sentiment counts
  const sentimentCounts = emails.reduce(
    (acc, e) => {
      const s = e.sentiment || "neutral";
      acc[s] = (acc[s] || 0) + 1;
      return acc;
    },
    { positive: 0, negative: 0, neutral: 0 }
  );

  const total = emails.length || 1;
  const positivePercent = ((sentimentCounts.positive / total) * 100).toFixed(1);
  const negativePercent = ((sentimentCounts.negative / total) * 100).toFixed(1);
  const neutralPercent = ((sentimentCounts.neutral / total) * 100).toFixed(1);

  const chartData = [
    { name: "Positive", value: sentimentCounts.positive },
    { name: "Negative", value: sentimentCounts.negative },
    { name: "Neutral", value: sentimentCounts.neutral },
  ];

  const COLORS = ["#22c55e", "#ef4444", "#facc15"]; // green, red, yellow

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white overflow-x-hidden">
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
                <span className="text-xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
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
      <header className="pt-28 pb-16 relative overflow-hidden">
        <div className="text-center relative z-10 px-8">
          <h1 className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-400 via-gray-300 to-gray-500 bg-clip-text text-transparent">
            Sentiment Analysis
          </h1>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            Gain insights into the emotional tone of your emails with ASTRAFLOW AI.
          </p>

          {/* Input + Buttons */}
          <div className="mt-8 flex flex-col items-center gap-4">
            <input
              type="number"
              value={topN}
              min={1}
              onChange={(e) => setTopN(Math.max(1, Number(e.target.value)))}
              placeholder="Enter number of emails"
              className="px-4 py-3 rounded-xl bg-gray-900 text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-gray-600/30 w-64 text-center"
            />

            <div className="flex flex-wrap justify-center gap-3">
              {[5, 10, 15, 20].map((num) => (
                <button
                  key={num}
                  onClick={() => setTopN(num)}
                  className={`px-4 py-2 rounded-xl border ${
                    topN === num
                      ? "bg-gray-700 text-white border-gray-600"
                      : "bg-gray-900 text-gray-300 border-gray-700 hover:bg-gray-800"
                  } transition-all`}
                >
                  {num}
                </button>
              ))}

              <button
                onClick={fetchSentiment}
                disabled={loading}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-gray-700 to-gray-600 text-white font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                {loading ? "Analyzing..." : "Analyze"}
              </button>
            </div>
          </div>

          {error && <p className="mt-4 text-red-500 font-semibold">{error}</p>}
        </div>
      </header>

      {/* Email Results */}
      <section className="max-w-6xl mx-auto px-8 pb-10">
        {loading && <p className="text-gray-400 text-center">Analyzing emails...</p>}
        {!loading && emails.length === 0 && !error && (
          <p className="text-center text-gray-500">No emails found for analysis.</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {emails.map((email, idx) => {
            const sentimentColor =
              email.sentiment === "positive"
                ? "from-green-900/20 to-green-800/10 border-green-700/30"
                : email.sentiment === "negative"
                ? "from-red-900/20 to-red-800/10 border-red-700/30"
                : "from-yellow-900/20 to-yellow-800/10 border-yellow-700/30";

            const Icon =
              email.sentiment === "positive"
                ? Smile
                : email.sentiment === "negative"
                ? Frown
                : Meh;

            return (
              <div
                key={idx}
                className={`p-6 bg-gradient-to-br ${sentimentColor} border rounded-3xl hover:scale-105 transition-all duration-300`}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-white truncate">
                    {email.subject || "No Subject"}
                  </h3>
                  <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-800/50">
                    <Icon className="w-6 h-6 text-gray-300" />
                  </div>
                </div>
                <p className="text-gray-300 text-sm mb-4 line-clamp-3">
                  {email.snippet || "No content available"}
                </p>
                <p
                  className={`font-bold ${
                    email.sentiment === "positive"
                      ? "text-green-400"
                      : email.sentiment === "negative"
                      ? "text-red-400"
                      : "text-yellow-400"
                  }`}
                >
                  Sentiment: {email.sentiment || "neutral"}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Charts */}
      {emails.length > 0 && (
        <section className="max-w-7xl mx-auto px-8 pb-24">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12 text-center">
            <div className="p-6 bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-3xl">
              <TrendingUp className="mx-auto w-8 h-8 mb-2 text-gray-400" />
              <div className="text-3xl font-bold text-white">{emails.length}</div>
              <div className="text-gray-400 text-sm">Total Analyzed</div>
            </div>
            <div className="p-6 bg-gradient-to-br from-green-900/20 to-green-800/10 border border-green-700/30 rounded-3xl">
              <div className="text-3xl font-bold text-green-400">{positivePercent}%</div>
              <div className="text-gray-400 text-sm">Positive</div>
            </div>
            <div className="p-6 bg-gradient-to-br from-red-900/20 to-red-800/10 border border-red-700/30 rounded-3xl">
              <div className="text-3xl font-bold text-red-400">{negativePercent}%</div>
              <div className="text-gray-400 text-sm">Negative</div>
            </div>
            <div className="p-6 bg-gradient-to-br from-yellow-900/20 to-yellow-800/10 border border-yellow-700/30 rounded-3xl">
              <div className="text-3xl font-bold text-yellow-400">{neutralPercent}%</div>
              <div className="text-gray-400 text-sm">Neutral</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Pie Chart */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-3xl p-6">
              <h3 className="text-xl font-semibold text-center mb-4">Sentiment Distribution</h3>
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    outerRadius={150}
                    dataKey="value"
                    label={({ name, value }) => `${name} (${value})`}
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Legend />
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Bar Chart */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-3xl p-6">
              <h3 className="text-xl font-semibold text-center mb-4">Sentiment Count Overview</h3>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={chartData}>
                  <XAxis dataKey="name" stroke="#ccc" />
                  <YAxis stroke="#ccc" />
                  <Tooltip />
                  <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`bar-${index}`} fill={COLORS[index]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
