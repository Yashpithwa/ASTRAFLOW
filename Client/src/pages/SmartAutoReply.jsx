"use client";

import React, { useState, useEffect, useCallback } from "react";
import ReactFlow, {
  MiniMap,
  Background,
  addEdge,
  useNodesState,
  useEdgesState,
} from "react-flow-renderer";
import axios from "axios";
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
  LineChart,
  Line,
} from "recharts";
import { User, Coins } from "lucide-react";
import { Link } from "react-router-dom";

// Initial flow nodes
const initialNodes = [
  { id: "1", type: "input", data: { label: "📧 Gmail Connect" }, position: { x: 50, y: 200 } },
  { id: "2", data: { label: "🤖 AI Process" }, position: { x: 400, y: 200 } },
  { id: "3", type: "output", data: { label: "✉️ Send Reply" }, position: { x: 750, y: 200 } },
];

const initialEdges = [
  { id: "e1-2", source: "1", target: "2", animated: true, style: { stroke: "#4ade80", strokeWidth: 3 } },
  { id: "e2-3", source: "2", target: "3", animated: true, style: { stroke: "#3b82f6", strokeWidth: 3 } },
];

const categories = ["Sales", "Job", "Marketing", "Support", "Finance", "HR", "Custom"];
const COLORS = ["#22c55e", "#ef4444"];

export default function SmartAutoReplyDashboard() {
  const [user, setUser] = useState({ username: "Guest", points: 1000 });
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const [category, setCategory] = useState("Sales");
  const [customTemplate, setCustomTemplate] = useState("");
  const [topN, setTopN] = useState(5);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const [logs, setLogs] = useState([]);
  const [stats, setStats] = useState({
    success: 0,
    failure: 0,
    perCategory: {},
    topEmails: [],
  });

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const username = localStorage.getItem("username") || "Guest";
    const points = parseInt(localStorage.getItem("points")) || 1000;
    setUser({ username, points });
  }, []);

  // Handle React Flow connection
  const onConnect = useCallback(
    (params) =>
      setEdges((eds) =>
        addEdge(
          { ...params, animated: true, style: { stroke: "#f472b6", strokeWidth: 3 } },
          eds
        )
      ),
    [setEdges]
  );

  // Handle sending auto replies
  const handleSend = async () => {
    if (!userId) return setStatus("⚠️ Please connect Gmail first!");
    if (category === "Custom" && !customTemplate) return setStatus("⚠️ Please enter custom template!");

    setLoading(true);
    setStatus("");
    setLogs([]);
    try {
      const res = await axios.post("http://localhost:5000/api/auto-send", {
        userId,
        category,
        topN,
        template: category === "Custom" ? customTemplate : undefined,
      });

      // Update stats
      const { sent, failed, perCategory, topEmails } = res.data;
      setStats({ success: sent, failure: failed, perCategory, topEmails });
      setStatus(`✅ Sent ${sent}/${sent + failed} emails successfully.`);

      // Update logs
      setLogs(res.data.logs || []);
      // Update user points
      if (res.data.pointsLeft !== undefined) {
        setUser((prev) => ({ ...prev, points: res.data.pointsLeft }));
        localStorage.setItem("points", res.data.pointsLeft);
      }
    } catch (err) {
      console.error(err);
      setStatus("❌ " + (err.response?.data?.message || "Error sending auto replies."));
    } finally {
      setLoading(false);
    }
  };

  // Pie chart data
  const pieData = [
    { name: "Success", value: stats.success },
    { name: "Failure", value: stats.failure },
  ];

  // Bar chart data
  const barData = Object.keys(stats.perCategory || {}).map((cat) => ({
    category: cat,
    count: stats.perCategory[cat],
  }));

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center pt-16 px-8 gap-8">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-gray-800">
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

      {/* Hero */}
      <div className="text-center max-w-3xl">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-white via-gray-300 to-white bg-clip-text text-transparent animate-pulse">
          Smart Auto Reply Flow
        </h1>
        <p className="mt-3 text-gray-400">
          Automate your email responses with AI-powered smart flow.
        </p>
        <p className="text-gray-400">
          Select category, customize templates, and track success in real time.
        </p>
      </div>

      {/* Panels */}
      <div className="flex flex-col md:flex-row w-full max-w-6xl gap-8">
        {/* Config Panel */}
        <div className="flex flex-col gap-5 bg-gray-900/80 p-6 rounded-3xl border border-gray-700 shadow-2xl w-full md:w-1/3 backdrop-blur-sm">
          <label className="font-semibold text-white text-lg">Select Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="text-white p-3 rounded-lg font-medium bg-gray-800 border border-gray-600 focus:ring-2 focus:ring-blue-500"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          {category === "Custom" && (
            <div className="flex flex-col gap-2 mt-2">
              <label className="font-semibold text-white text-lg">Custom Template</label>
              <textarea
                value={customTemplate}
                onChange={(e) => setCustomTemplate(e.target.value)}
                rows={6}
                placeholder="Write your custom email template here..."
                className="text-white bg-gray-800 p-3 rounded-lg font-medium border border-gray-600 focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
              />
            </div>
          )}

          <label className="font-semibold text-white text-lg mt-2">Number of Top Emails</label>
          <input
            type="number"
            min="1"
            value={topN}
            onChange={(e) => setTopN(e.target.value)}
            className="text-white bg-gray-800 p-3 rounded-lg font-medium border border-gray-600 focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
          />

          <button
            onClick={handleSend}
            disabled={loading || (category === "Custom" && !customTemplate)}
            className={`mt-4 px-6 py-3 rounded-xl font-bold text-white text-lg transition ${
              loading ? "bg-gray-600 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-500"
            }`}
          >
            {loading ? "Sending..." : "Start Auto Reply"}
          </button>

          {status && <p className="text-yellow-400 mt-2 font-medium text-center">{status}</p>}
        </div>

        {/* Flow Diagram */}
        <div className="flex-1 h-[550px] bg-gray-800/90 rounded-3xl border border-gray-700 shadow-2xl p-2">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            fitView
          >
            <MiniMap nodeStrokeColor={(n) => n.style?.border || "#fff"} nodeColor={(n) => n.style?.background || "#111827"} nodeBorderRadius={15} />
            <Background color="#374151" gap={16} />
          </ReactFlow>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl w-full">
        {/* Success/Failure Pie */}
        <div className="bg-gray-900 p-4 rounded-3xl border border-gray-700 shadow-lg">
          <h3 className="text-xl font-semibold text-center mb-2">Success vs Failure</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={80} label>
                {pieData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Per Category Bar */}
        <div className="bg-gray-900 p-4 rounded-3xl border border-gray-700 shadow-lg">
          <h3 className="text-xl font-semibold text-center mb-2">Emails per Category</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData}>
              <XAxis dataKey="category" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip />
              <Bar dataKey="count" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top Emails Line */}
        <div className="bg-gray-900 p-4 rounded-3xl border border-gray-700 shadow-lg">
          <h3 className="text-xl font-semibold text-center mb-2">Top Emails Analyzed</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={stats.topEmails}>
              <XAxis dataKey="subject" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip />
              <Line type="monotone" dataKey="score" stroke="#22c55e" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Logs */}
      {logs.length > 0 && (
        <div className="max-w-7xl w-full mt-6 p-4 bg-gray-900 rounded-3xl border border-gray-700 shadow-lg">
          <h3 className="text-xl font-semibold mb-2">Progress Logs</h3>
          <ul className="text-sm">
            {logs.map((log, idx) => (
              <li key={idx}>
                {log.index}. {log.to || "No email"} -{" "}
                <span
                  className={
                    log.status === "sent"
                      ? "text-green-400"
                      : log.status === "failed"
                      ? "text-red-400"
                      : "text-yellow-400"
                  }
                >
                  {log.status}
                </span>
                {log.error && <span className="text-red-500"> ({log.error})</span>}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Hero Blobs */}
      <style jsx>{`
        @keyframes blob {
          0%,100%{transform:translate(0,0) scale(1);}
          25%{transform:translate(20px,-50px) scale(1.05);}
          50%{transform:translate(-20px,20px) scale(0.95);}
          75%{transform:translate(50px,50px) scale(1.02);}
        }
        .animate-blob{animation: blob 10s infinite;}
        .animation-delay-2000{animation-delay: 2s;}
      `}</style>
    </div>
  );
}
