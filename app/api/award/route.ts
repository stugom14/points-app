import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { APOLLO_VALUES, type ApolloValue } from "@/lib/values";

// POST /api/award — award points to a member
// Body: { member_id: number, value: ApolloValue, awarded_by: string, note?: string, points?: number }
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

  const db = getDb();

  const member = db.prepare("SELECT id FROM members WHERE id = ?").get(member_id);
  if (!member) {
    return NextResponse.json({ error: "Member not found" }, { status: 404 });
  }

  const award = db
    .prepare(
      `INSERT INTO awards (member_id, value, points, awarded_by, note)
       VALUES (?, ?, ?, ?, ?)
       RETURNING *`
    )
    .get(member_id, value as ApolloValue, points, awarded_by.trim(), note?.trim() ?? null) as object;

  return NextResponse.json(award, { status: 201 });
}
