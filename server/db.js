import Database from "better-sqlite3";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const db = new Database(`${__dirname}/fitness.db`);

export function initDb() {
  db.prepare(`
    CREATE TABLE IF NOT EXISTS metrics (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category TEXT NOT NULL,
      value REAL NOT NULL,
      unit TEXT NOT NULL,
      notes TEXT,
      recordedAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `).run();

  const count = db.prepare("SELECT COUNT(*) AS count FROM metrics").get();
  if (count.count === 0) {
    db.prepare(`INSERT INTO metrics (category, value, unit, notes) VALUES (?, ?, ?, ?)`)
      .run("Weight", 178, "lb", "Current body weight");
    db.prepare(`INSERT INTO metrics (category, value, unit, notes) VALUES (?, ?, ?, ?)`)
      .run("Body Fat", 18.4, "%", "Estimated body fat");
    db.prepare(`INSERT INTO metrics (category, value, unit, notes) VALUES (?, ?, ?, ?)`)
      .run("Cardio", 35, "min", "Treadmill interval session");
  }
}

export function getDb() {
  return db;
}
