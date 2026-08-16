"use client";

import Link from "next/link";
import { principles } from "@/data/faq";
import { useLang } from "@/context/LanguageContext";

export function WhatWeDocument() {
  const { lang } = useLang();
  return (
    <section id="method" className="jali-veil bg-ink py-20 text-paper">
      <div className="relative mx-auto max-w-6xl px-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
          {lang === "en" ? "The method" : "विधि"}
        </p>
        <h2 className="mt-3 font-display text-5xl leading-none sm:text-6xl">
          {lang === "en" ? "What we document." : <span className="font-deva">हम क्या दर्ज करते हैं।</span>}
        </h2>
        <ol className="mt-10 divide-y divide-rule-on-ink border-y border-rule-on-ink">
          {principles.map((item) => (
            <li key={item.n} className="grid gap-3 py-8 md:grid-cols-[120px_1fr]">
              <p className="font-display text-4xl text-gold">{item.n}</p>
              <div>
                <h3 className="font-display text-2xl">{item.title[lang]}</h3>
                <p className="mt-2 max-w-2xl font-serif text-lg leading-7 text-paper/75">
                  {item.body[lang]}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <Link
          href="/about"
          className="mt-8 inline-flex rounded-sm bg-gold px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink"
        >
          {lang === "en" ? "About the archive" : "अभिलेख के बारे में"}
        </Link>
      </div>
    </section>
  );
}
