import fs from "fs";
import { config } from "../config/env.js";

let cachedVectors = null; //caching

// note -> like getembedder this is not async because it used readFileSync 
//so it just reads synchronously 
function loadVectors() {
  if (!cachedVectors) {
    const raw = fs.readFileSync(config.vectorStorePath, "utf-8");
    cachedVectors = JSON.parse(raw);
  }
  return cachedVectors;
}

// console.log(config.vectorStorePath)

function cosineSimilarity(vecA, vecB) {
  let dot = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < vecA.length; i++) {
    dot += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

export function searchSimilarChunks(queryEmbedding, topK = 3) {
  const vectors = loadVectors();

  return vectors
    .map((item) => ({
      text: item.text,
      score: cosineSimilarity(queryEmbedding, item.embedding),
    }))
    .sort((a, b) => b.score - a.score) 
    .slice(0, topK)
    .map((item) => item.text);
}

// map() → Calculate similarity scores.
// sort() → Sort chunks by similarity (descending).
// slice() → Select the top K chunks.
// map() → Extract only the text.


// What does the map actually produce?
// Suppose the original array is:
// const vectors = [
//     { text: "Machine learning", embedding: [0.1, 0.2] },
//     { text: "Deep learning", embedding: [0.3, 0.4] },
//     { text: "JavaScript", embedding: [0.5, 0.6] }
// ];


// After map():
// [
//     {
//         text: "Machine learning",
//         score: 0.95
//     },
//     {
//         text: "Deep learning",
//         score: 0.88
//     },
//     {
//         text: "JavaScript",
//         score: 0.21
//     }
// ]

// we are not returning original embedding vector wala vector 