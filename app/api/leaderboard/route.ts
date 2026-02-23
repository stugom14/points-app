import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

// GET /api/leaderboard — total points per member, broken down by value
export function GET() {
  const db = getDb();

  const totals = db
    .prepare(
      `SELECT m.id, m.name, SUM(a.points) AS total_points
       FROM members m
       LEFT JOIN awards a ON a.member_id = m.id
       GROUP BY m.id
       ORDER BY total_points DESC NULLS LAST, m.name`
    )
    .all() as { id: number; name: string; total_points: number | null }[];

  const breakdown = db
    .prepare(
      `SELECT m.id AS member_id, a.value, SUM(a.points) AS points
       FROM awards a
       JOIN members m ON m.id = a.member_id
       GROUP BY m.id, a.value`
    )
    .all() as { member_id: number; value: string; points: number }[];

  const byMember = new Map<number, Record<string, number>>();
  for (const row of breakdown) {
    if (!byMember.has(row.member_id)) byMember.set(row.member_id, {});
    byMember.get(row.member_id)![row.value] = row.points;
  }

  const leaderboard = totals.map((m) => ({
    ...m,
    total_points: m.total_points ?? 0,
    breakdown: byMember.get(m.id) ?? {},
  }));

  return NextResponse.json(leaderboard);
}
