import { NextResponse } from "next/server";
import { getMasjidBySlug } from "@/lib/db-queries";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const record = await getMasjidBySlug(slug);
    if (!record) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json(record);
  } catch (error) {
    console.error("GET /api/masjids/[slug] error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
