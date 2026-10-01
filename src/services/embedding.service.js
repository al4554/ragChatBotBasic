import { pipeline } from "@huggingface/transformers";
import { config } from "../config/env.js";

// let embedderInstance = null;
let embedderPromise = null;

// ye code fat skta h if multiple parallel request at same time 
//so solution is caching the initialization promise 

// async function getEmbedder() {
//   if (!embedderInstance) {
//     embedderInstance = await pipeline(
//       "feature-extraction",
//       config.embeddingModel
//     );
//   }
//   return embedderInstance;
// }

async function getEmbedder() {
    if(!embedderPromise) {
        // You immediately store the Promise.
        embedderPromise = pipeline(
            "feature-extraction",
            config.embeddingModel
        ).catch(error => {
            embedderPromise = null;
            throw error;
        })
    }
    return await embedderPromise; //now yhn pr resolve klro promise ko taki ek se jyada request aaye to bhi sb wait kre aur ek baar load hone pr sbko mil jaaye
}

export async function generateEmbedding(text) {
  const embedder = await getEmbedder();
  const output = await embedder(text, { pooling: "mean", normalize: true });
  return Array.from(output.data);
}