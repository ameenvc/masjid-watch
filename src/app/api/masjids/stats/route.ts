import { NextResponse } from "next/server";
import { getMasjidStats } from "@/lib/db-queries";

export async function GET() {
  try {
    const stats = await getMasjidStats();
    return NextResponse.json(stats);
  } catch (error) {
    console.error("GET /api/masjids/stats error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
