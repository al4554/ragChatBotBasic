import fs from "fs";
import { config } from "../src/config/env.js";
import { chunkText } from "../src/services/chunker.service.js";
import { generateEmbedding } from "../src/services/embedding.service.js";

async function runIngestion() {
  try {
    const rawText = fs.readFileSync(config.rawDataPath, "utf-8");
    const chunks = chunkText(rawText);
    const vectorStore = [];

    console.log(`Found ${chunks.length} chunks. Generating embeddings...`);

    for (let i = 0; i < chunks.length; i++) {
      const embedding = await generateEmbedding(chunks[i]);
      vectorStore.push({
        id: i + 1,
        text: chunks[i],
        embedding,
      });
      console.log(`Processed ${i + 1}/${chunks.length}`);
    }

    fs.writeFileSync(
      config.vectorStorePath,
      JSON.stringify(vectorStore, null, 2)
    );
    console.log(`Success! Saved vectors to ${config.vectorStorePath}`);
  } catch (error) {
    console.error("Ingestion failed:", error);
    process.exit(1);
  }
}

runIngestion();