import express from "express";
import path from "path";
import chatRoutes from "./routes/chat.routes.js";

const app = express();
const publicDir = path.join(import.meta.dirname, "../public");

app.use(express.json());
app.use(express.static(publicDir));
app.use("/api", chatRoutes);

export default app;