"use client";

import Link from "next/link";
import { useLang } from "@/context/LanguageContext";
import { LuArrowRight } from "react-icons/lu";

export function LatestUpdate() {
  const { lang } = useLang();
  return (
    <section className="border-b border-rule bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
            {lang === "en" ? "Latest field update" : "नवीनतम क्षेत्र अद्यतन"}
          </p>
          <h2 className="mt-2 max-w-3xl font-display text-2xl leading-tight sm:text-4xl">
            <Link href="/registry/ghanta-ghar-masjid-indore" className="hover:text-gold-ink">
              {lang === "en"
                ? "Indore corridor: a mill-workers' mosque is already losing its tank"
                : "इंदौर कॉरिडोर: मिल मजदूरों की मस्जिद का हौज़ पहले ही जा रहा है"}
            </Link>
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            <time dateTime="2026-08-12">12 Aug 2026</time>
            <span className="mx-2">·</span>
            {lang === "en" ? "Illustrative dispatch" : "उदाहरण डिस्पैच"}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/registry"
            className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink"
          >
            {lang === "en" ? "View registry" : "पंजी देखें"}
            <LuArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link
            href="/registry/ghanta-ghar-masjid-indore"
            className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-ink"
          >
            {lang === "en" ? "Read the file" : "फ़ाइल पढ़ें"}
            <LuArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
