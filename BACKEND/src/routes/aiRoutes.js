import express from "express";
import { askSchemeAI } from "../controllers/aiController.js";

const router = express.Router();

// POST /api/ai/ask
router.post("/ask", askSchemeAI);

export default router;