import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { commentRouter } from "./routes/comments.js";
import { heritageRouter } from "./routes/heritage.js";
import { masjidRouter } from "./routes/masjids.js";
import { voiceRouter } from "./routes/voices.js";

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 4000);

app.use(cors({ origin: true }));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "masjid-india-api" });
});

app.use("/api/masjids/:slug/comments", commentRouter);
app.use("/api/masjids", masjidRouter);
app.use("/api/heritage", heritageRouter);
app.use("/api/voices", voiceRouter);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Server error" });
});

app.listen(port, () => {
  console.log(`Masjid Watch API on http://localhost:${port}`);
});
