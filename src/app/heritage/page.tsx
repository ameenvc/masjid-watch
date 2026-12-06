"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLang } from "@/context/LanguageContext";
import { heritageCatalog } from "@/data/heritage-catalog";
import { fetchHeritage } from "@/lib/api";
import type { HeritageStory } from "@/lib/types";

export default function HeritagePage() {
  const { lang } = useLang();
  const [heritageStories, setStories] = useState<HeritageStory[]>(heritageCatalog);

  useEffect(() => {
    fetchHeritage().then(setStories).catch(() => undefined);
  }, []);
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
        {lang === "en" ? "Essays" : "निबंध"}
      </p>
      <h1 className="mt-2 font-display text-5xl leading-none sm:text-6xl">
        {lang === "en" ? "Ancient masjids." : <span className="font-deva">प्राचीन मस्जिदें।</span>}
      </h1>
      <p className="mt-4 max-w-2xl font-serif text-lg text-ink-muted">
        {lang === "en"
          ? "Stories of buildings that still hold a congregation, or still hold a city's memory. These essays are historical, not threat files."
          : "उन भवनों की कहानियाँ जो अब भी जमात समेटती हैं, या शहर की स्मृति। ये निबंध ऐतिहासिक हैं, खतरे की फ़ाइलें नहीं।"}
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {heritageStories.map((story) => (
          <article key={story.id} className="overflow-hidden rounded-sm border border-rule bg-paper">
            <Link href={`/heritage/${story.slug}`} className="relative block aspect-[16/9]">
              <Image src={story.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="img-crop-wm object-cover" />
            </Link>
            <div className="p-5">
              <p className="text-[11px] uppercase tracking-[0.16em] text-gold-ink">
                {story.year} · {story.century[lang]} · {story.place[lang]}
              </p>
              <h2 className="mt-2 font-display text-2xl">
                <Link href={`/heritage/${story.slug}`} className="hover:text-gold-ink">
                  {story.title[lang]}
                </Link>
              </h2>
              <p className="mt-3 font-serif text-[15px] leading-6 text-ink-muted">{story.excerpt[lang]}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
