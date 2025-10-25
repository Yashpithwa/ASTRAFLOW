import { google } from "googleapis";
import axios from "axios";
import User from "../models/User.js";
import { getOAuth2Client } from "../utils/gmail.js";

// Helper to make raw Gmail message
function makeRawMessage(to, from, subject, body) {
  const message =
    `From: ${from}\r\n` +
    `To: ${to}\r\n` +
    `Subject: ${subject}\r\n` +
    `Content-Type: text/plain; charset="UTF-8"\r\n` +
    `MIME-Version: 1.0\r\n\r\n` +
    body;

  return Buffer.from(message)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

// Gemini AI call with incoming email content
async function generateAIReply(category, incomingEmail) {
  try {
    const prompt = `
You are a professional assistant. Generate a polite, relevant, and persuasive reply 
for a ${category} context based on the following incoming email:

"${incomingEmail}"

Reply in a professional tone, make it engaging, and keep it concise.
`;

    const res = await axios.post(
      "https://api.gemini.ai/v1/generate",
      { prompt, max_tokens: 200 },
      { headers: { Authorization: `Bearer ${process.env.GEMINI_API_KEY}` } }
    );

    return res.data?.text || "Thanks for your email. We will get back to you shortly.";
  } catch (err) {
    console.error("Gemini AI error:", err.message);
    return "Thanks for your email. We will get back to you shortly.";
  }
}

export const autoSendByCategory = async (req, res) => {
  try {
    const { userId, category, topN, template } = req.body;

    const user = await User.findById(userId);
    if (!user || !user.gmailToken)
      return res.status(400).json({ message: "Gmail not connected" });

    const oAuth2Client = getOAuth2Client();
    oAuth2Client.setCredentials(user.gmailToken);
    const gmail = google.gmail({ version: "v1", auth: oAuth2Client });

    // Fetch topN inbox emails
    const listRes = await gmail.users.messages.list({
      userId: "me",
      labelIds: ["INBOX"],
      maxResults: topN || 5,
    });

    const messages = listRes.data.messages || [];
    let sentCount = 0;

    for (const msg of messages) {
      const m = await gmail.users.messages.get({ userId: "me", id: msg.id });
      const fromHeader = m.data.payload.headers.find((h) => h.name === "From");
      const to = fromHeader
        ? fromHeader.value.match(/<(.+)>/)?.[1] || fromHeader.value
        : null;
      if (!to) continue;

      const incomingEmail = m.data.snippet || "";

      // Decide subject & body
      let subject = "";
      let body = "";

      if (category.toLowerCase() === "custom") {
        subject = "Custom Reply";
        body = template || "Hi! Thanks for your email.";
      } else {
        subject = `Reply regarding ${category}`;
        body = await generateAIReply(category, incomingEmail);
      }

      const raw = makeRawMessage(to, user.email, subject, body);

      try {
        await gmail.users.messages.send({ userId: "me", requestBody: { raw } });
        sentCount++;

        // Deduct 5 points per sent email
        user.points = Math.max(0, user.points - 5);
      } catch (err) {
        console.error("Error sending to:", to, err.message);
      }
    }

    // Save updated points
    await user.save();

    res.json({ success: true, sent: sentCount, total: messages.length, pointsLeft: user.points });
  } catch (err) {
    console.error("autoSendByCategory error:", err);
    res.status(500).json({ message: err.message || "Server error" });
  }
};
