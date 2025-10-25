import React from "react";
import { Routes, Route } from "react-router-dom"; // just import Routes & Route
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import SentimentAnalysis from "./pages/SentimentAnalysis";
import BulkMsg from "./pages/BulkMsg";
import SmartAutoReply from "./pages/SmartAutoReply";
import SpamDetection from "./pages/SpamDetection";
import Payment from "./pages/Payment"
import Profile from "./pages/Profile";
import Pay from "./pages/Pay"
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/home" element={<Home/>} />
      <Route path="/bulkmsg" element={<BulkMsg/>} />
      <Route path="/sentiment" element={<SentimentAnalysis />} />
      <Route path="/autoreply" element={<SmartAutoReply />} />
      <Route path="/spam-check" element={<SpamDetection />} />
      <Route path="/payment" element={<Payment />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/pay" element={<Pay />} />

     
       
    
    </Routes>
  );
}
