import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";

// GET /api/history?member_id=&value=&limit=50&offset=0
export function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const memberId = searchParams.get("member_id");
  const value = searchParams.get("value");
  const limit = Math.min(Number(searchParams.get("limit") ?? 50), 200);
  const offset = Number(searchParams.get("offset") ?? 0);

  const db = getDb();

  const conditions: string[] = [];
  const params: (string | number)[] = [];

  if (memberId) {
    conditions.push("a.member_id = ?");
    params.push(Number(memberId));
  }
  if (value) {
    conditions.push("a.value = ?");
    params.push(value);
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

  const rows = db
    .prepare(
      `SELECT a.id, m.name AS member_name, a.value, a.points, a.awarded_by, a.note, a.awarded_at
       FROM awards a
       JOIN members m ON m.id = a.member_id
       ${where}
       ORDER BY a.awarded_at DESC
       LIMIT ? OFFSET ?`
    )
    .all(...params, limit, offset);

  return NextResponse.json(rows);
}
