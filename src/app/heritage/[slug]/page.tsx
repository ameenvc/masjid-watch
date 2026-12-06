import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HeritageStoryBody } from "@/components/HeritageStoryBody";
import { getHeritage } from "@/data/heritage";
import { heritageCatalog } from "@/data/heritage-catalog";
import { getHeritageBySlug } from "@/lib/db-queries";

export const dynamic = "force-dynamic";

async function loadHeritage(slug: string) {
  const story = await getHeritageBySlug(slug).catch(() => undefined);
  return story ?? heritageCatalog.find((item) => item.slug === slug) ?? getHeritage(slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = await loadHeritage(slug);
  if (story) {
    return {
      title: story.title.en,
      description: story.excerpt.en,
    };
  }
  return { title: "Heritage" };
}

export default async function HeritageStoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = await loadHeritage(slug);
  if (!story) notFound();

  return (
    <article className="pb-16">
      <div className="relative h-[42vh] min-h-[260px] bg-ink">
        <Image src={story.image} alt="" fill sizes="100vw" className="img-crop-wm object-cover opacity-70" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
      </div>
      <HeritageStoryBody story={story} />
      <div className="mx-auto max-w-3xl px-4">
        <Link href="/heritage" className="text-[12px] uppercase tracking-[0.16em] text-gold-ink">
          ← All essays
        </Link>
      </div>
    </article>
  );
}
