import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";

// GET /api/members — list all members
export function GET() {
  const db = getDb();
  const members = db.prepare("SELECT id, name FROM members ORDER BY name").all();
  return NextResponse.json(members);
}

// POST /api/members — add a new member { name: string }
export async function POST(req: NextRequest) {
  const { name } = await req.json();
  if (!name?.trim()) {
    return NextResponse.json({ error: "name is required" }, { status: 400 });
  }
  const db = getDb();
  try {
    const result = db
      .prepare("INSERT INTO members (name) VALUES (?) RETURNING id, name")
      .get(name.trim()) as { id: number; name: string };
    return NextResponse.json(result, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Member already exists" }, { status: 409 });
  }
}
