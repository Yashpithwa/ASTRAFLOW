import { getOAuth2Client, getTopEmails } from "../utils/gmail.js";
import User from "../models/User.js";
import axios from "axios";

// Generate OAuth URL
export const getAuthUrl = async (req, res) => {
  try {
    const { userId } = req.params;
    const oAuth2Client = getOAuth2Client();
    const url = oAuth2Client.generateAuthUrl({
      access_type: "offline",
      prompt: "consent",
      scope: [
        "https://www.googleapis.com/auth/gmail.readonly",
        "https://www.googleapis.com/auth/gmail.send",
      ],
      state: userId,
    });
    res.json({ url });
  } catch (err) {
    console.error("getAuthUrl error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// OAuth callback
export const oauthCallback = async (req, res, io) => {
  try {
    const code = req.query.code;
    const userId = req.query.state;
    const oAuth2Client = getOAuth2Client();
    const { tokens } = await oAuth2Client.getToken(code);
    oAuth2Client.setCredentials(tokens);

    await User.updateOne({ _id: userId }, { $set: { gmailToken: tokens } });

    // Fetch small sample emails to show immediately
    const emails = await getTopEmails(oAuth2Client, 5);
    io.to(userId).emit("emails", emails);

    res.redirect("http://localhost:3000/home");
  } catch (err) {
    console.error("oauthCallback error:", err);
    res.status(500).send("Server error");
  }
};

// Fetch emails (dashboard)
export const fetchEmails = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findById(userId);
    if (!user || !user.gmailToken)
      return res.status(400).json({ message: "Gmail not connected" });

    const oAuth2Client = getOAuth2Client();
    oAuth2Client.setCredentials(user.gmailToken);

    const emails = await getTopEmails(oAuth2Client, 5);
    res.json({ emails });
  } catch (err) {
    console.error("fetchEmails error:", err);
    res.status(500).json({ message: err.message || "Server error" });
  }
};

// Analyze sentiment
export const analyzeSentiment = async (req, res) => {
  const { userId } = req.params;
  const topN = parseInt(req.query.topN, 10) || 5;

  try {
    const user = await User.findById(userId);
    if (!user || !user.gmailToken) {
      return res.status(400).json({ success: false, message: "Gmail not connected" });
    }

    // Deduct points (5 points per email)
    const cost = 5 * topN;
    if (user.points < cost) {
      return res.status(400).json({ success: false, message: "Insufficient points" });
    }
    user.points -= cost;
    await user.save();

    const oAuth2Client = getOAuth2Client();
    oAuth2Client.setCredentials(user.gmailToken);

    // Fetch topN emails
    const emails = await getTopEmails(oAuth2Client, topN);
    if (!emails?.length) {
      return res.status(404).json({ success: false, message: "No emails found" });
    }

    // Send emails to ML microservice for sentiment analysis
    const ML_API_URL = process.env.ML_API_URL || "http://localhost:8000/analyze";
    const response = await axios.post(ML_API_URL, { emails });

    return res.json({ success: true, analyzed: response.data, pointsLeft: user.points });
  } catch (err) {
    console.error("Sentiment analysis error:", err.message);
    return res.status(500).json({ success: false, message: "Error analyzing sentiment" });
  }
};
