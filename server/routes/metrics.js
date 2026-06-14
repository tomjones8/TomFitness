import express from "express";
import { getDb } from "../db.js";

const router = express.Router();

router.get("/", (req, res) => {
  const metrics = getDb()
    .prepare("SELECT id, category, value, unit, notes, recordedAt FROM metrics ORDER BY recordedAt DESC")
    .all();
  res.json(metrics);
});

router.post("/", (req, res) => {
  const { category, value, unit, notes } = req.body;
  if (!category || value == null) {
    return res.status(400).json({ error: "category and value are required" });
  }

  const stmt = getDb().prepare(
    "INSERT INTO metrics (category, value, unit, notes) VALUES (?, ?, ?, ?)"
  );
  const info = stmt.run(category, value, unit || "", notes || "");
  const metric = getDb()
    .prepare("SELECT id, category, value, unit, notes, recordedAt FROM metrics WHERE id = ?")
    .get(info.lastInsertRowid);

  res.status(201).json(metric);
});

export default router;
