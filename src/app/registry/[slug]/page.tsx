import { RecordDetail } from "@/components/RecordDetail";
import { fetchMasjid } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  try {
    const record = await fetchMasjid(slug);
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
