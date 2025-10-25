import express from "express";
import { analyzeSentiment } from "../controllers/sentimentController.js";

const router = express.Router();

// Route to analyze sentiment of top Gmail emails for a given user
// Example: GET /api/sentiment/USER_ID?topN=10
router.get("/:userId", analyzeSentiment);

export default router;
