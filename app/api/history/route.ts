import { NextRequest, NextResponse } from "next/server";
import { sql, migrate } from "@/lib/db";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const memberId = searchParams.get("member_id");
  const value = searchParams.get("value");
  const limit = Math.min(Number(searchParams.get("limit") ?? 50), 200);
  const offset = Number(searchParams.get("offset") ?? 0);

  await migrate();

  // Build query conditionally — @vercel/postgres uses tagged template literals,
  // so we run separate queries depending on the filter combination.
  let rows;
  if (memberId && value) {
    ({ rows } = await sql`
      SELECT a.id, m.name AS member_name, a.value, a.points, a.awarded_by, a.note, a.awarded_at
      FROM awards a JOIN members m ON m.id = a.member_id
      WHERE a.member_id = ${Number(memberId)} AND a.value = ${value}
      ORDER BY a.awarded_at DESC LIMIT ${limit} OFFSET ${offset}
    `);
  } else if (memberId) {
    ({ rows } = await sql`
      SELECT a.id, m.name AS member_name, a.value, a.points, a.awarded_by, a.note, a.awarded_at
      FROM awards a JOIN members m ON m.id = a.member_id
      WHERE a.member_id = ${Number(memberId)}
      ORDER BY a.awarded_at DESC LIMIT ${limit} OFFSET ${offset}
    `);
  } else if (value) {
    ({ rows } = await sql`
      SELECT a.id, m.name AS member_name, a.value, a.points, a.awarded_by, a.note, a.awarded_at
      FROM awards a JOIN members m ON m.id = a.member_id
      WHERE a.value = ${value}
      ORDER BY a.awarded_at DESC LIMIT ${limit} OFFSET ${offset}
    `);
  } else {
    ({ rows } = await sql`
      SELECT a.id, m.name AS member_name, a.value, a.points, a.awarded_by, a.note, a.awarded_at
      FROM awards a JOIN members m ON m.id = a.member_id
      ORDER BY a.awarded_at DESC LIMIT ${limit} OFFSET ${offset}
    `);
  }

  return NextResponse.json(rows);
}
