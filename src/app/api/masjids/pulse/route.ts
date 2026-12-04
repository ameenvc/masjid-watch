import { NextResponse } from "next/server";
import { getMasjidPulse } from "@/lib/db-queries";

export async function GET() {
  try {
    const pulse = await getMasjidPulse();
    return NextResponse.json(pulse);
  } catch (error) {
    console.error("GET /api/masjids/pulse error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
