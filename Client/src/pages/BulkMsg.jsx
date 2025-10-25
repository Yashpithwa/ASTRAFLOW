"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import Papa from "papaparse";
import { User, Coins, TrendingUp } from "lucide-react";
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
import { Link } from "react-router-dom";

export default function BulkMsg() {
  const [file, setFile] = useState(null);
  const [messageTemplate, setMessageTemplate] = useState("");
  const [progress, setProgress] = useState([]);
  const [sending, setSending] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [csvPreview, setCsvPreview] = useState([]);
  const [csvHeaders, setCsvHeaders] = useState([]);
  const [user, setUser] = useState({ username: "Guest", points: 1000 });

  const userId = localStorage.getItem("userId");
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const username = localStorage.getItem("username") || "Guest";
    const points = parseInt(localStorage.getItem("points")) || 1000;
    setUser({ username, points });
  }, []);

  useEffect(() => {
    if (!userId) return;
    const newSocket = io("http://localhost:5000");
    setSocket(newSocket);
    newSocket.emit("join", userId);

    newSocket.on("bulk-progress", (data) => {
      setProgress((prev) => [...prev.filter((p) => p.index !== data.index), data]);
    });

    return () => {
      newSocket.off("bulk-progress");
      newSocket.disconnect();
    };
  }, [userId]);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setCsvPreview([]);
    setCsvHeaders([]);

    if (selectedFile && selectedFile.type === "text/csv") {
      Papa.parse(selectedFile, {
        header: true,
        skipEmptyLines: true,
        complete: function (results) {
          setCsvPreview(results.data.slice(0, 5));
          setCsvHeaders(results.meta.fields || []);
        },
      });
    }
  };

  const handleSend = async () => {
    if (!file || !messageTemplate) {
      setStatusMsg("CSV file and message template are required");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("messageTemplate", messageTemplate);
    formData.append("userId", userId);

    setSending(true);
    setStatusMsg("");
    setProgress([]);

    try {
      const res = await axios.post("http://localhost:5000/api/bulk-email", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setStatusMsg(`Bulk send completed! Sent: ${res.data.sent}, Failed: ${res.data.failed}`);
      setFile(null);
      setCsvPreview([]);
      setCsvHeaders([]);
    } catch (err) {
      console.error("Bulk email error:", err);
      setStatusMsg(err.response?.data?.message || "Error sending bulk emails");
    } finally {
      setSending(false);
    }
  };

  // Stats & chart
  const totalEmails = csvPreview.length + progress.length;
  const sentCount = progress.filter((p) => p.status === "sent").length;
  const failedCount = progress.filter((p) => p.status === "failed").length;
  const pendingCount = totalEmails - sentCount - failedCount;

  const chartData = [
    { name: "Sent", value: sentCount },
    { name: "Failed", value: failedCount },
    { name: "Pending", value: pendingCount },
  ];
  const COLORS = ["#22c55e", "#ef4444", "#facc15"];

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

      {/* Header */}
      <div className="text-center mb-10 max-w-3xl mx-auto">
        <h1 className="text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-gray-400 via-gray-300 to-gray-500 bg-clip-text text-transparent animate-pulse">
          Bulk Messaging Dashboard
        </h1>
        <p className="mt-3 text-gray-400">
          Upload CSV contacts, personalize messages with placeholders, and track progress in real-time.
        </p>
      </div>

      {/* Main Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Upload + Template */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="font-semibold">Upload CSV</label>
            <input
              type="file"
              accept=".csv"
              onChange={handleFileChange}
              className="px-3 py-2 rounded-lg bg-gray-900 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600"
            />
          </div>

          {csvHeaders.length > 0 && (
            <p className="text-sm text-gray-400">
              Placeholders: {csvHeaders.map((h) => `{${h}}`).join(", ")}
            </p>
          )}

          <div className="flex flex-col gap-2">
            <label className="font-semibold">Message Template</label>
            <textarea
              rows={10}
              placeholder="Use {name}, {email}, {company} etc."
              value={messageTemplate}
              onChange={(e) => setMessageTemplate(e.target.value)}
              className="px-3 py-2 rounded-lg bg-gray-900 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-600 resize-none"
            />
          </div>

          <button
            onClick={handleSend}
            disabled={sending}
            className={`mt-4 px-10 py-3 rounded-xl font-bold transition-all duration-300 ${
              sending
                ? "bg-gray-600 cursor-not-allowed"
                : "bg-gradient-to-r from-blue-600 to-cyan-600 hover:shadow-2xl hover:scale-105"
            }`}
          >
            {sending ? "Sending..." : "Start Bulk Send"}
          </button>

          {statusMsg && <p className="text-yellow-400 mt-2 font-medium">{statusMsg}</p>}
        </div>

        {/* Right: CSV Preview + Progress */}
        <div className="flex flex-col gap-6">
          {csvPreview.length > 0 && (
            <div className="bg-gray-900 p-4 rounded-3xl shadow-lg overflow-x-auto border border-gray-700">
              <h2 className="font-semibold mb-2 text-lg text-white">CSV Preview (first 5 rows)</h2>
              <table className="table-auto w-full text-sm text-left border-collapse">
                <thead>
                  <tr>
                    {csvHeaders.map((h) => (
                      <th key={h} className="px-2 py-1 border-b border-gray-700">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {csvPreview.map((row, idx) => (
                    <tr key={idx} className="hover:bg-gray-800 transition-colors">
                      {csvHeaders.map((h) => (
                        <td key={h} className="px-2 py-1 border-b border-gray-700">{row[h]}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {progress.length > 0 && (
            <div className="bg-gray-900 p-4 rounded-3xl shadow-lg border border-gray-700 max-h-80 overflow-y-auto">
              <h2 className="font-semibold mb-2 text-lg text-white">Progress</h2>
              <ul className="text-sm text-gray-300">
                {progress
                  .sort((a, b) => a.index - b.index)
                  .map((p) => (
                    <li key={p.index} className="mb-1">
                      {p.index}. {p.to || "No email"} -{" "}
                      <span
                        className={
                          p.status === "sent"
                            ? "text-green-400 font-semibold"
                            : p.status === "failed"
                            ? "text-red-400 font-semibold"
                            : "text-yellow-400 font-semibold"
                        }
                      >
                        {p.status}
                      </span>
                      {p.error && <span className="text-red-500"> ({p.error})</span>}
                    </li>
                  ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Stats & Charts */}
      <section className="max-w-7xl mx-auto px-2 mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 text-center">
          <div className="p-5 bg-gray-900 border border-gray-700 rounded-2xl shadow hover:scale-105 transition-transform">
            <TrendingUp className="mx-auto w-7 h-7 mb-2 text-gray-400" />
            <div className="text-2xl font-bold text-white">{totalEmails}</div>
            <div className="text-gray-400 text-sm">Total Emails</div>
          </div>
          <div className="p-5 bg-green-900/20 border border-green-700/30 rounded-2xl shadow hover:scale-105 transition-transform">
            <div className="text-2xl font-bold text-green-400">{sentCount}</div>
            <div className="text-gray-400 text-sm">Sent</div>
          </div>
          <div className="p-5 bg-red-900/20 border border-red-700/30 rounded-2xl shadow hover:scale-105 transition-transform">
            <div className="text-2xl font-bold text-red-400">{failedCount}</div>
            <div className="text-gray-400 text-sm">Failed</div>
          </div>
          <div className="p-5 bg-yellow-900/20 border border-yellow-700/30 rounded-2xl shadow hover:scale-105 transition-transform">
            <div className="text-2xl font-bold text-yellow-400">{pendingCount}</div>
            <div className="text-gray-400 text-sm">Pending</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="bg-gray-900 border border-gray-700 rounded-3xl shadow p-5">
            <h3 className="text-xl font-semibold text-center mb-4 text-white">Email Status Distribution</h3>
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  outerRadius={120}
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

          <div className="bg-gray-900 border border-gray-700 rounded-3xl shadow p-5">
            <h3 className="text-xl font-semibold text-center mb-4 text-white">Email Status Overview</h3>
            <ResponsiveContainer width="100%" height={320}>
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
    </div>
  );
}
