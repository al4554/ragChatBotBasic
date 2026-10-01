import "dotenv/config";
import path from "path";

// centralizes everything in one place 

if (!process.env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY is missing");
  }

export const config = {
  port: process.env.PORT || 3000,
  groqApiKey: process.env.GROQ_API_KEY,
  groqModel: "openai/gpt-oss-120b",
  embeddingModel: "Xenova/all-MiniLM-L6-v2",
  rawDataPath: path.resolve("data/raw/data.txt"),
  vectorStorePath: path.resolve("data/processed/vectors.json"),
};