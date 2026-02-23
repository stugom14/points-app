import { NextResponse } from "next/server";
import { APOLLO_VALUES } from "@/lib/values";

// GET /api/values — return the list of Apollo values
export function GET() {
  return NextResponse.json(APOLLO_VALUES);
}
