import { sql } from "@vercel/postgres";

export { sql };

/**
 * Run schema migrations. Call this at the top of each API route handler
 * (it's idempotent — CREATE TABLE IF NOT EXISTS).
 */
export async function migrate() {
  await sql`
    CREATE TABLE IF NOT EXISTS members (
      id   SERIAL PRIMARY KEY,
      name TEXT NOT NULL UNIQUE
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS awards (
      id          SERIAL PRIMARY KEY,
      member_id   INTEGER NOT NULL REFERENCES members(id),
      value       TEXT    NOT NULL,
      points      INTEGER NOT NULL DEFAULT 1,
      awarded_by  TEXT    NOT NULL,
      note        TEXT,
      awarded_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
}
