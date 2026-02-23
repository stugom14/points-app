import { NextRequest, NextResponse } from "next/server";
import { sql, migrate } from "@/lib/db";
import { APOLLO_VALUES } from "@/lib/values";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { member_id, value, awarded_by, note, points = 1 } = body;

  if (!member_id || !value || !awarded_by?.trim()) {
    return NextResponse.json(
      { error: "member_id, value, and awarded_by are required" },
      { status: 400 }
    );
  }

  if (!(APOLLO_VALUES as readonly string[]).includes(value)) {
    return NextResponse.json(
      { error: `value must be one of: ${APOLLO_VALUES.join(", ")}` },
      { status: 400 }
    );
  }

  if (typeof points !== "number" || points < 1 || points > 10) {
    return NextResponse.json(
      { error: "points must be a number between 1 and 10" },
      { status: 400 }
    );
  }

  await migrate();

  const { rows: memberRows } = await sql`SELECT id FROM members WHERE id = ${member_id}`;
  if (!memberRows.length) {
    return NextResponse.json({ error: "Member not found" }, { status: 404 });
  }

  const { rows } = await sql`
    INSERT INTO awards (member_id, value, points, awarded_by, note)
    VALUES (${member_id}, ${value}, ${points}, ${awarded_by.trim()}, ${note?.trim() ?? null})
    RETURNING *
  `;
  return NextResponse.json(rows[0], { status: 201 });
}
