"use client";

import Link from "next/link";
import { newsItems } from "@/data/news";
import { useLang } from "@/context/LanguageContext";

export function NewsGrid() {
  const { lang } = useLang();
  const dispatches = newsItems.filter((item) => item.kind === "dispatch");
  const essays = newsItems.filter((item) => item.kind === "essay");

  return (
    <section id="dispatches-and-essays" aria-label="Latest dispatches and essays" className="scroll-mt-4 border-t border-rule bg-paper-soft py-16">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-2">
        <div>
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-3xl">
              {lang === "en" ? "Latest dispatches" : "नवीनतम डिस्पैच"}
            </h2>
            <Link href="/registry" className="text-[11px] uppercase tracking-[0.16em] text-gold-ink">
              {lang === "en" ? "All" : "सभी"}
            </Link>
          </div>
          <ul className="mt-6 divide-y divide-rule border-y border-rule">
            {dispatches.map((item) => (
              <li key={item.id} className="py-5">
                <p className="text-[11px] uppercase tracking-[0.16em] text-ink-muted">{item.date}</p>
                <Link href={item.href} className="mt-1 block font-display text-xl hover:text-gold-ink">
                  {item.title[lang]}
                </Link>
                <p className="mt-2 font-serif text-sm text-ink-muted">{item.excerpt[lang]}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-3xl">
              {lang === "en" ? "Latest essays" : "नवीनतम निबंध"}
            </h2>
            <Link href="/heritage" className="text-[11px] uppercase tracking-[0.16em] text-gold-ink">
              {lang === "en" ? "All" : "सभी"}
            </Link>
          </div>
          <ul className="mt-6 divide-y divide-rule border-y border-rule">
            {essays.map((item) => (
              <li key={item.id} className="py-5">
                <p className="text-[11px] uppercase tracking-[0.16em] text-ink-muted">{item.date}</p>
                <Link href={item.href} className="mt-1 block font-display text-xl hover:text-gold-ink">
                  {item.title[lang]}
                </Link>
                <p className="mt-2 font-serif text-sm text-ink-muted">{item.excerpt[lang]}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
