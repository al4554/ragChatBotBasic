import app from "./app.js";
import { config } from "./config/env.js";

app.listen(config.port, () => {
  console.log(`Groq RAG server running on http://localhost:${config.port}`);
});