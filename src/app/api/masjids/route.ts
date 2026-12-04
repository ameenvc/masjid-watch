import { NextRequest, NextResponse } from "next/server";
import { createMasjid, listMasjids } from "@/lib/db-queries";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const status = searchParams.get("status");
    const q = searchParams.get("q");
    const featured = searchParams.get("featured") === "true";

    const records = await listMasjids({ status, q, featured });
    return NextResponse.json(records);
  } catch (error) {
    console.error("GET /api/masjids error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    const result = await createMasjid(body);
    if ("error" in result) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }
    return NextResponse.json(result.data, { status: result.status });
  } catch (error) {
    console.error("POST /api/masjids error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
