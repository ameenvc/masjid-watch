"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLang } from "@/context/LanguageContext";
import { fetchStats } from "@/lib/api";
import { LuArrowRight, LuBookOpen, LuScale } from "react-icons/lu";

export function Hero() {
  const { lang } = useLang();
  const [stats, setStats] = useState({ total: 0, atRisk: 0, demolished: 0, states: 0 });

  useEffect(() => {
    fetchStats().then(setStats).catch(() => undefined);
  }, []);

  return (
    <section className="jali-veil ink-grain relative overflow-hidden bg-ink text-paper" aria-label="Hero">
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="img-crop-wm object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-end gap-10 px-4 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
        <div>
          <p className="ornament text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
            {lang === "en" ? "Civic archive · Since 2026" : "नागरिक अभिलेख · 2026 से"}
          </p>
          <h1 className="mt-4 font-display text-[40px] leading-[1.08] sm:text-[62px] lg:text-[76px]">
            {lang === "en" ? (
              <>
                Memory of
                <span className="block text-gold">the masjid.</span>
              </>
            ) : (
              <span className="font-deva text-[44px] leading-[1.05] sm:text-[68px]">
                मस्जिद की
                <span className="block text-gold">स्मृति।</span>
              </span>
            )}
          </h1>
          <p className="mt-5 max-w-xl font-serif text-lg leading-8 text-paper/80">
            {lang === "en"
              ? "A public record of India's masjids — demolished, under notice, at risk, and still standing. What is erased from the map should not be erased from memory."
              : "भारत की मस्जिदों का सार्वजनिक अभिलेख — गिरी हुई, नोटिस के अधीन, खतरे में, और अब भी खड़ी। जो नक्शे से मिट जाए, स्मृति से न मिटे।"}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/submit"
              className="inline-flex items-center gap-2 bg-gold px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-ink"
            >
              {lang === "en" ? "Submit a record" : "प्रविष्टि जमा करें"}
              <LuArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href="/registry"
              className="inline-flex items-center gap-2 rounded-sm border border-rule-on-ink px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-paper"
            >
              {lang === "en" ? "Open the registry" : "पंजी खोलें"}
            </Link>
          </div>
          <Link
            href="/legal"
            className="mt-5 inline-flex items-center gap-2 text-[12px] text-paper/60 hover:text-gold"
          >
            <LuScale className="h-3.5 w-3.5" aria-hidden />
            {lang === "en"
              ? "How we handle sources and dummy files"
              : "स्रोत और काल्पनिक फ़ाइलें कैसे संभालते हैं"}
          </Link>
        </div>

        <figure className="relative">
          <div className="absolute left-6 top-6 z-10 flex items-center gap-2 bg-paper px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink">
            {lang === "en" ? "Field plate · No. 001" : "क्षेत्र पट्ट · संख्या 001"}
          </div>
          <div className="arch-frame overflow-hidden bg-ink-soft shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
            <Image
              src="/images/hero.jpg"
              alt={
                lang === "en"
                  ? "Night view of a historic Indian mosque, used as the archive's opening plate"
                  : "ऐतिहासिक भारतीय मस्जिद का रात्रि दृश्य, अभिलेख की प्रारंभिक पट्टिका"
              }
              width={900}
              height={680}
              className="img-crop-wm aspect-[4/3] h-auto w-full"
              priority
              loading="eager"
            />
            <figcaption className="flex items-center justify-between px-3 py-2 text-[11px] uppercase tracking-[0.14em] text-paper/70">
              <span className="inline-flex items-center gap-1.5">
                <LuBookOpen className="h-3.5 w-3.5 text-gold" aria-hidden />
                {lang === "en" ? "Archive plate" : "अभिलेख पट्टिका"}
              </span>
              <span className="rounded-sm bg-gold px-2 py-0.5 font-semibold text-ink">
                {lang === "en" ? "Recorded" : "दर्ज"}
              </span>
            </figcaption>
          </div>
        </figure>
      </div>

      <dl className="relative mx-auto grid max-w-6xl grid-cols-2 border-t border-rule-on-ink sm:grid-cols-4">
        {[
          { v: String(stats.total), k: lang === "en" ? "Records" : "प्रविष्टियाँ" },
          { v: String(stats.atRisk), k: lang === "en" ? "At risk now" : "अभी खतरे में" },
          { v: String(stats.demolished), k: lang === "en" ? "Demolished" : "गिरी हुई" },
          { v: String(stats.states), k: lang === "en" ? "States on the map" : "नक्शे के राज्य" },
        ].map((item) => (
          <div key={item.k} className="border-r border-rule-on-ink px-4 py-5 last:border-r-0">
            <dt className="text-[11px] uppercase tracking-[0.16em] text-paper/55">{item.k}</dt>
            <dd className="mt-1 font-display text-3xl text-gold sm:text-4xl">{item.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
