import express from "express";
import {
  getAuthUrl,
  oauthCallback,
  fetchEmails,
} from "../controllers/gmailController.js";

const router = express.Router();

// Step 1: Generate Gmail OAuth URL for user
router.get("/auth-url/:userId", getAuthUrl);

// Step 2: Handle Gmail OAuth callback and link Gmail account
// Note: We're passing socket.io instance from the Express app
router.get("/callback", (req, res) =>
  oauthCallback(req, res, req.app.get("io"))
);

// Step 3: Fetch emails for a given user (after Gmail is connected)
router.get("/fetch-emails/:userId", fetchEmails);

export default router;
