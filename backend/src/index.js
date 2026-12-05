import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import { config } from "./config.js";
import { initDb } from "./db.js";
import authRoutes from "./routes/auth.js";
import postRoutes from "./routes/posts.js";

const app = express();

// credentials: true lets the browser send/receive the JWT cookie across origins (:5173 -> :3000).
app.use(cors({ origin: config.frontendOrigin, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);

// Express 5 forwards errors from async handlers here.
app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "Internal server error" });
});

await initDb();
app.listen(config.port, () => {
  console.log(`API listening on http://localhost:${config.port}`);
});
