import fs from "fs";
import path, { dirname } from "path";
import { fileURLToPath } from "url";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import metricsRouter from "./routes/metrics.js";
import { initDb } from "./db.js";

dotenv.config();

const __dirname = dirname(fileURLToPath(import.meta.url));
const clientDist = path.join(__dirname, "../client/dist");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/metrics", metricsRouter);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get("*", (req, res) => {
    res.sendFile(path.join(clientDist, "index.html"));
  });
}

const PORT = process.env.PORT || 4000;

await initDb();
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
