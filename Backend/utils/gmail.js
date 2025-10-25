import { google } from "googleapis";

// Initialize OAuth2 client
export const getOAuth2Client = () => {
  return new google.auth.OAuth2(
    process.env.CLIENT_ID,
    process.env.CLIENT_SECRET,
    process.env.REDIRECT_URI
  );
};

// Fetch top N emails from Gmail
export const getTopEmails = async (oAuth2Client, maxResults = 5) => {
  const gmail = google.gmail({ version: "v1", auth: oAuth2Client });

  if (!oAuth2Client.credentials.refresh_token && !oAuth2Client.credentials.access_token) {
    throw new Error("No refresh token found. Please connect Gmail again.");
  }

  try {
    await oAuth2Client.getAccessToken();
  } catch (err) {
    console.error("Error refreshing access token:", err);
    throw err;
  }

  // List messages
  const res = await gmail.users.messages.list({
    userId: "me",
    maxResults,
    labelIds: ["INBOX"],
  });

  const messages = res.data.messages || [];

  // Fetch details in parallel
  const emailData = await Promise.all(
    messages.map(async (msg) => {
      const m = await gmail.users.messages.get({ userId: "me", id: msg.id });
      const snippet = m.data.snippet ? m.data.snippet.replace(/\r?\n|\r/g, " ") : "";
      const subjectHeader = m.data.payload.headers.find(h => h.name === "Subject");
      const fromHeader = m.data.payload.headers.find(h => h.name === "From");

      return {
        id: msg.id,
        subject: subjectHeader ? subjectHeader.value : "No Subject",
        from: fromHeader ? fromHeader.value : "Unknown",
        snippet,
      };
    })
  );

  return emailData;
};
