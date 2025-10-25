import express from "express";
import { autoSendByCategory } from "../controllers/autoSendController.js";

const router = express.Router();

router.post("/", autoSendByCategory);

export default router;
