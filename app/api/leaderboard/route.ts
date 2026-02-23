import { NextResponse } from "next/server";
import { sql, migrate } from "@/lib/db";

export async function GET() {
  await migrate();

  const { rows: totals } = await sql<{ id: number; name: string; total_points: string | null }>`
    SELECT m.id, m.name, SUM(a.points)::text AS total_points
    FROM members m
    LEFT JOIN awards a ON a.member_id = m.id
    GROUP BY m.id
    ORDER BY SUM(a.points) DESC NULLS LAST, m.name
  `;

  const { rows: breakdown } = await sql<{ member_id: number; value: string; points: string }>`
    SELECT m.id AS member_id, a.value, SUM(a.points)::text AS points
    FROM awards a
    JOIN members m ON m.id = a.member_id
    GROUP BY m.id, a.value
  `;

  const byMember = new Map<number, Record<string, number>>();
  for (const row of breakdown) {
    if (!byMember.has(row.member_id)) byMember.set(row.member_id, {});
    byMember.get(row.member_id)![row.value] = Number(row.points);
  }

  const leaderboard = totals.map((m) => ({
    ...m,
    total_points: Number(m.total_points ?? 0),
    breakdown: byMember.get(m.id) ?? {},
  }));

  return NextResponse.json(leaderboard);
}
