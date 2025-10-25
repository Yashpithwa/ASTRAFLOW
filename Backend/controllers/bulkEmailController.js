import fs from "fs";
import csv from "csv-parser";
import { google } from "googleapis";
import { getOAuth2Client } from "../utils/gmail.js";
import User from "../models/User.js";
import EmailLog from "../models/EmailLog.js";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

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

// Function to replace placeholders dynamically
function replacePlaceholders(template, row) {
  return template.replace(/{(.*?)}/g, (match, p1) => {
    const key = p1.trim();
    return row[key] ?? "";
  });
}

export const sendBulkEmail = async (req, res) => {
  const io = req.app.get("io");
  const filePath = req.file?.path;
  const { messageTemplate, userId } = req.body;

  if (!filePath || !messageTemplate || !userId) {
    return res.status(400).json({ success: false, message: "Missing required fields" });
  }

  try {
    const user = await User.findById(userId);
    if (!user || !user.gmailToken) {
      if (filePath) fs.unlinkSync(filePath);
      return res.status(400).json({ success: false, message: "Gmail not connected" });
    }

    // Parse CSV
    const rows = [];
    await new Promise((resolve, reject) => {
      fs.createReadStream(filePath)
        .pipe(csv())
        .on("data", (data) => {
          if (Object.values(data).some((v) => v?.trim())) rows.push(data);
        })
        .on("end", resolve)
        .on("error", reject);
    });

    if (!rows.length) {
      fs.unlinkSync(filePath);
      return res.status(400).json({ success: false, message: "CSV has no valid rows" });
    }

    // OAuth client setup
    const oAuth2Client = getOAuth2Client();
    oAuth2Client.setCredentials(user.gmailToken);

    try {
      const newTokens = await oAuth2Client.getAccessToken();
      if (newTokens?.token) {
        user.gmailToken.access_token = newTokens.token;
        if (newTokens.res?.data?.expiry_date) {
          user.gmailToken.expiry_date = newTokens.res.data.expiry_date;
        }
        await User.updateOne({ _id: userId }, { $set: { gmailToken: user.gmailToken } });
      }
    } catch (tokenErr) {
      console.error("Error refreshing Gmail token:", tokenErr.message);
      return res.status(401).json({ success: false, message: "Invalid or expired Gmail token. Please reconnect Gmail." });
    }

    const gmail = google.gmail({ version: "v1", auth: oAuth2Client });
    let sentCount = 0;
    let failedCount = 0;

    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      const to = row.email?.trim() || row.Email?.trim();
      if (!to) {
        failedCount++;
        io?.to(userId).emit("bulk-progress", { index: i + 1, status: "skipped", to: "" });
        continue;
      }

      // Dynamic placeholder replacement
      const personalizedMessage = replacePlaceholders(messageTemplate, row);
      const subject = `Message from ${user.username}`;
      const raw = makeRawMessage(to, user.email, subject, personalizedMessage);

      try {
        await gmail.users.messages.send({
          userId: "me",
          requestBody: { raw },
        });
        sentCount++;

        // Deduct 3 points per successful email
        user.points = Math.max((user.points || 0) - 3, 0);
        await user.save();

        io?.to(userId).emit("bulk-progress", { index: i + 1, status: "sent", to, pointsLeft: user.points });
      } catch (err) {
        failedCount++;
        io?.to(userId).emit("bulk-progress", { index: i + 1, status: "failed", to, error: err.message });
      }

      await sleep(800); // avoid Gmail spam detection
    }

    await EmailLog.create({ userId, emailsSent: sentCount, failedEmails: failedCount });
    fs.unlinkSync(filePath);

    return res.json({
      success: true,
      sent: sentCount,
      failed: failedCount,
      total: rows.length,
      pointsLeft: user.points,
    });

  } catch (err) {
    console.error("Bulk email error:", err);
    if (filePath) try { fs.unlinkSync(filePath); } catch {}
    return res.status(500).json({ success: false, message: err.message || "Server error" });
  }
};
