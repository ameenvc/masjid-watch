"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/context/LanguageContext";
import { heritageCatalog } from "@/data/heritage-catalog";
import { LuArrowRight } from "react-icons/lu";

const stories = [
  "adhai-din-ka-jhonpra",
  "sidi-saiyyed-ahmedabad",
  "mishkal-mosque-kozhikode",
].flatMap((slug) => heritageCatalog.filter((story) => story.slug === slug));

export function HeritagePreview() {
  const { lang } = useLang();

  return (
    <section id="ancient-masjids" aria-labelledby="ancient-masjids-heading" className="scroll-mt-4 bg-paper-soft py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
              {lang === "en" ? "Still standing" : "अब भी खड़ी"}
            </p>
            <h2 id="ancient-masjids-heading" className="mt-2 font-display text-4xl leading-tight sm:text-5xl">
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
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stories.map((story) => (
            <article key={story.id} className="overflow-hidden rounded-sm border border-rule bg-paper">
              <Link href={`/heritage/${story.slug}`} aria-label={story.title[lang]} className="relative block aspect-[3/2]">
                <Image src={story.image} alt="" fill unoptimized sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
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
