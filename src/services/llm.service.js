import Groq from "groq-sdk";
import { config } from "../config/env.js";

const groq = new Groq({ apiKey: config.groqApiKey });

export async function generateGroundedAnswer(question, contextChunks) {
  const contextBlock = contextChunks.join("\n\n---\n\n");

  const completion = await groq.chat.completions.create({
    model: config.groqModel,
    temperature: 0.2,
    messages: [
      {
        role: "system",
        content: `You are a helpful assistant. Answer the user's question using ONLY the context provided below. If the answer is not in the context, say "I don't have enough information to answer that."

Context:
${contextBlock}`,
      },
      {
        role: "user",
        content: question,
      },
    ],
  });

  return completion.choices[0]?.message?.content || "";
}