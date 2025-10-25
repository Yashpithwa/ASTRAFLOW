import React, { useEffect, useState } from "react";
import io from "socket.io-client";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    if (!userId) {
      navigate("/login");
      return;
    }

    const socket = io("http://localhost:5000");
    socket.emit("join", userId);

    socket.on("emails", (data) => {
      if (data) setEmails(data);
      setLoading(false);
    });

    const fetchEmails = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/gmail/fetch-emails/${userId}`);
        if (res.data.emails) setEmails(res.data.emails);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching emails:", err);
        try {
          const oauthRes = await axios.get(`http://localhost:5000/gmail/auth-url/${userId}`);
          alert("Please connect your Gmail account.");
          window.open(oauthRes.data.url, "_blank");
        } catch (oauthErr) {
          console.error("Error generating OAuth URL:", oauthErr);
        }
        setLoading(false);
      }
    };

    fetchEmails();
    const interval = setInterval(fetchEmails, 30000);

    return () => {
      clearInterval(interval);
      socket.disconnect();
    };
  }, [userId, navigate]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Dashboard - Top Emails</h2>
      {loading ? (
        <p>Loading emails...</p>
      ) : emails.length === 0 ? (
        <p>No emails found.</p>
      ) : (
        <ul className="space-y-3">
          {emails.map((email) => (
            <li key={email.id} className="border p-3 rounded-lg bg-gray-900 text-white">
              <b>{email.subject}</b> from {email.from}
              <p className="text-gray-400">{email.snippet}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
