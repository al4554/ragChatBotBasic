import { generateEmbedding } from "../services/embedding.service.js";
import { searchSimilarChunks } from "../services/vector.service.js";
import { generateGroundedAnswer } from "../services/llm.service.js";

export async function handleChat(req, res) {
  try {
    const { question } = req.body || {};
    if (!question || typeof question !== "string") {
      return res
        .status(400)
        .json({ error: "A valid 'question' string is required." });
    }

    const queryEmbedding = await generateEmbedding(question);
    const relevantChunks = searchSimilarChunks(queryEmbedding, 3);
    const answer = await generateGroundedAnswer(question, relevantChunks);

    res.json({
      answer,
      sources: relevantChunks,
    });
  } catch (error) {
    console.error("Chat Controller Error:", error);
    res.status(500).json({ error: "Failed to generate response." });
  }
}