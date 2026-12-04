import { NextResponse } from "next/server";
import { createComment, listComments } from "@/lib/db-queries";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const comments = await listComments(slug);
    return NextResponse.json(comments);
  } catch (error) {
    console.error("GET /api/masjids/[slug]/comments error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const body = (await request.json().catch(() => ({}))) as {
      name?: unknown;
      body?: unknown;
    };
    const result = await createComment(slug, body);
    if ("error" in result) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }
    return NextResponse.json(result.data, { status: result.status });
  } catch (error) {
    console.error("POST /api/masjids/[slug]/comments error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
