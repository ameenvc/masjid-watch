import { RecordDetail } from "@/components/RecordDetail";
import { getMasjidBySlug } from "@/lib/db-queries";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  try {
    const record = await getMasjidBySlug(slug);
    if (!record) return { title: "Record" };
    return {
      title: record.name.en,
      description: record.summary.en,
    };
  } catch {
    return { title: "Record" };
  }
}

export default async function RecordPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <RecordDetail slug={slug} />;
}
