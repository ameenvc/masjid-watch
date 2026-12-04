import { NextResponse } from "next/server";
import { getHeritageBySlug } from "@/lib/db-queries";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const story = await getHeritageBySlug(slug);
    if (!story) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json(story);
  } catch (error) {
    console.error("GET /api/heritage/[slug] error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
