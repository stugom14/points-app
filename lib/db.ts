import Database from "better-sqlite3";
import path from "path";

const DB_PATH = path.join(process.cwd(), "points.db");

let db: Database.Database;

export function getDb(): Database.Database {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma("journal_mode = WAL");
    migrate(db);
  }
  return db;
}

function migrate(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS members (
      id   INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS awards (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      member_id   INTEGER NOT NULL REFERENCES members(id),
      value       TEXT    NOT NULL,
      points      INTEGER NOT NULL DEFAULT 1,
      awarded_by  TEXT    NOT NULL,
      note        TEXT,
      awarded_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);
}
