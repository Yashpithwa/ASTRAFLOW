import { SpamCheck } from "../controllers/spamController.js";
import express from "express";

const router = express.Router();

// Use POST instead of GET because we're sending JSON in body
router.post("/", SpamCheck);

export default router;
