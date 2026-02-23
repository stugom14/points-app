import { NextRequest, NextResponse } from "next/server";
import { sql, migrate } from "@/lib/db";

export async function GET() {
  await migrate();
  const { rows } = await sql`SELECT id, name FROM members ORDER BY name`;
  return NextResponse.json(rows);
}

export async function POST(req: NextRequest) {
  const { name } = await req.json();
  if (!name?.trim()) {
    return NextResponse.json({ error: "name is required" }, { status: 400 });
  }
  await migrate();
  try {
    const { rows } = await sql`
      INSERT INTO members (name) VALUES (${name.trim()})
      RETURNING id, name
    `;
    return NextResponse.json(rows[0], { status: 201 });
  } catch {
    return NextResponse.json({ error: "Member already exists" }, { status: 409 });
  }
}
