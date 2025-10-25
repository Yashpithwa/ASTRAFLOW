import express from "express";
import multer from "multer";
import { sendBulkEmail } from "../controllers/bulkEmailController.js";

const router = express.Router();

// 📂 Multer setup: saves uploaded CSVs temporarily in /uploads
const upload = multer({ dest: "uploads/" });

// 📧 Route to handle bulk email sending
// Expects: multipart/form-data with fields — file (CSV), messageTemplate, userId
router.post("/", upload.single("file"), sendBulkEmail);

export default router;
