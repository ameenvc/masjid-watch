"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLang } from "@/context/LanguageContext";
import { fetchHeritage } from "@/lib/api";
import type { HeritageStory } from "@/lib/types";
import { LuArrowRight } from "react-icons/lu";

export function HeritagePreview() {
  const { lang } = useLang();
  const [stories, setStories] = useState<HeritageStory[]>([]);

  useEffect(() => {
    fetchHeritage()
      .then((rows) => setStories(rows.filter((item) => item.featured).slice(0, 3)))
      .catch(() => undefined);
  }, []);

  return (
    <section className="bg-paper-soft py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
              {lang === "en" ? "Still standing" : "अब भी खड़ी"}
            </p>
            <h2 className="mt-2 font-display text-4xl leading-tight sm:text-5xl">
              {lang === "en" ? (
                <>
                  Ancient masjids, <em className="text-gold-ink">their stories.</em>
                </>
              ) : (
                <span className="font-deva">प्राचीन मस्जिदें, उनकी कहानियाँ।</span>
              )}
            </h2>
          </div>
          <Link
            href="/heritage"
            className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em]"
          >
            {lang === "en" ? "All essays" : "सभी निबंध"}
            <LuArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {stories.map((story) => (
            <article key={story.id} className="overflow-hidden rounded-sm border border-rule bg-paper">
              <Link href={`/heritage/${story.slug}`} className="relative block aspect-[16/10]">
                <Image src={story.image} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="img-crop-wm object-cover" />
              </Link>
              <div className="p-5">
                <p className="text-[11px] uppercase tracking-[0.16em] text-gold-ink">
                  {story.year} · {story.place[lang]}
                </p>
                <h3 className="mt-2 font-display text-2xl leading-tight">
                  <Link href={`/heritage/${story.slug}`} className="hover:text-gold-ink">
                    {story.title[lang]}
                  </Link>
                </h3>
                <p className="mt-3 font-serif text-[15px] leading-6 text-ink-muted">
                  {story.excerpt[lang]}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
