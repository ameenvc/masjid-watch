import { NextResponse } from "next/server";
import { query } from "@/lib/db";

export async function GET() {
  try {
    await query("SELECT 1");
    return NextResponse.json({ ok: true, service: "masjid-india-api", db: "connected" });
  } catch (error) {
    console.error("Health check DB error:", error);
    return NextResponse.json(
      { ok: false, service: "masjid-india-api", db: "error" },
      { status: 503 }
    );
  }
}
