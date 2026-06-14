import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import metricsRouter from "./routes/metrics.js";
import { initDb } from "./db.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/metrics", metricsRouter);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

const PORT = process.env.PORT || 4000;

await initDb();
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
