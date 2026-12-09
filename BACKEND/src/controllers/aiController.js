import mongoose from "mongoose";
import Scheme from "../models/Scheme.js";
import { askGeminiAboutScheme } from "../services/geminiService.js";

export const askSchemeAI = async (req, res) => {
  try {
    const { schemeId, question, history = [] } = req.body;

    // Validate scheme ID
    if (!mongoose.Types.ObjectId.isValid(schemeId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid scheme ID",
      });
    }

    // Validate question
    if (
      !question ||
      typeof question !== "string" ||
      !question.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a question",
      });
    }

    if (question.length > 1000) {
      return res.status(400).json({
        success: false,
        message: "Question is too long",
      });
    }

    // Validate conversation history
    if (!Array.isArray(history) || history.length > 10) {
      return res.status(400).json({
        success: false,
        message: "Invalid conversation history",
      });
    }

    const validHistory = history.every(
      (message) =>
        ["user", "assistant"].includes(message.role) &&
        typeof message.content === "string" &&
        message.content.length <= 2000
    );

    if (!validHistory) {
      return res.status(400).json({
        success: false,
        message: "Invalid conversation history format",
      });
    }

    // Find scheme in MongoDB
    const scheme = await Scheme.findOne({
      _id: schemeId,
      isActive: true,
    });

    if (!scheme) {
      return res.status(404).json({
        success: false,
        message: "Scheme not found",
      });
    }

    // Ask Gemini
    const result = await askGeminiAboutScheme({
      scheme,
      question: question.trim(),
      history,
    });

    return res.status(200).json({
      success: true,
      data: result,
    });

  } catch (error) {
    console.error("AI Controller Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to process your question right now",
    });
  }
};