"use client";

import { useLang } from "@/context/LanguageContext";
import type { HeritageStory } from "@/lib/types";

export function HeritageStoryBody({ story }: { story: HeritageStory }) {
  const { lang } = useLang();
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
        {story.year} · {story.century[lang]} · {story.place[lang]}
      </p>
      <h1 className="mt-3 font-display text-4xl leading-none sm:text-6xl">{story.title[lang]}</h1>
      <p className="mt-6 font-serif text-xl leading-8 text-ink-muted">{story.excerpt[lang]}</p>
      <div className="mt-10 space-y-6">
        {story.body.map((paragraph, index) => (
          <p key={index} className="font-serif text-lg leading-8 text-ink-soft">
            {paragraph[lang]}
          </p>
        ))}
      </div>
    </div>
  );
}
