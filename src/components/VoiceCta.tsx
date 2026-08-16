"use client";

import Link from "next/link";
import { useLang } from "@/context/LanguageContext";
import { LuArrowRight } from "react-icons/lu";

export function VoiceCta() {
  const { lang } = useLang();
  return (
    <section className="bg-paper-soft py-16">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
          {lang === "en" ? "The roll" : "पंजी"}
        </p>
        <h2 className="mt-2 font-display text-4xl leading-tight sm:text-5xl">
          {lang === "en" ? "Register your voice." : <span className="font-deva">अपनी आवाज़ दर्ज करें।</span>}
        </h2>
        <p className="mt-3 max-w-2xl font-serif text-lg text-ink-muted">
          {lang === "en"
            ? "A site-wide petition — not a comment on one mosque. Add your name if you want this public record to stand."
            : "पूरी साइट की याचिका — एक मस्जिद पर टिप्पणी नहीं। यदि आप इस सार्वजनिक अभिलेख को खड़ा रखना चाहते हैं, नाम लिखें।"}
        </p>
        <Link
          href="/voice"
          className="mt-6 inline-flex items-center gap-2 bg-gold px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-ink"
        >
          {lang === "en" ? "Add my voice" : "मेरी आवाज़ जोड़ें"}
          <LuArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
