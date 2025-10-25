import express from "express";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";

// 🧩 Route imports
import authRoutes from "./routes/authRoutes.js";
import gmailRoutes from "./routes/gmailRoutes.js";
import sentimentRoutes from "./routes/sentiment.js";
import bulkEmailRoutes from "./routes/bulkEmailRoutes.js";
import autoSendRoutes from "./routes/autoSendRoutes.js"; // ✅ New Route
import spamRoutes from "./routes/spamRoutes.js"
// 🔐 Load environment variables
dotenv.config();

// 🧠 Connect to MongoDB
connectDB();

const app = express();

// 🌐 Middleware
app.use(cors());
app.use(express.json());

// ⚙️ Create HTTP + Socket.IO server
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

// 📡 Make io accessible globally (for real-time events)
app.set("io", io);

// 🚀 API Routes
app.use("/api/auth", authRoutes);
app.use("/gmail", gmailRoutes);
app.use("/api/sentiment", sentimentRoutes);
app.use("/api/bulk-email", bulkEmailRoutes);
app.use("/api/spam-check",spamRoutes);
app.use("/api/auto-send", autoSendRoutes); // ✅ Auto send route added

// 💬 Socket.IO Events
io.on("connection", (socket) => {
  console.log("✅ Client connected to Socket.IO");

  socket.on("join", (userId) => {
    socket.join(userId);
    console.log(`User ${userId} joined room`);
  });

  socket.on("disconnect", () => console.log("❌ Client disconnected"));
});

// 🏁 Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
