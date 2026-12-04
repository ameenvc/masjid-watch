import { NextResponse } from "next/server";
import { listHeritage } from "@/lib/db-queries";

export async function GET() {
  try {
    const stories = await listHeritage();
    return NextResponse.json(stories);
  } catch (error) {
    console.error("GET /api/heritage error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
