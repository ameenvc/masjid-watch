"use client";

import Link from "next/link";
import { useLang } from "@/context/LanguageContext";

export function QuoteBand() {
  const { lang } = useLang();
  return (
    <section className="jali-veil ink-grain bg-ink py-20 text-paper">
      <div className="relative mx-auto max-w-4xl px-4 text-center">
        <p className="ornament justify-center text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
          {lang === "en" ? "On the record" : "अभिलेख पर"}
        </p>
        <blockquote className="mt-6 font-display text-3xl leading-[1.25] sm:text-5xl">
          {lang === "en" ? (
            <>
              The archive is not an argument.
              <span className="mt-2 block text-gold">It is a refusal to forget.</span>
            </>
          ) : (
            <span className="font-deva">
              अभिलेख कोई तर्क नहीं।
              <span className="mt-2 block text-gold">यह भूलने से इनकार है।</span>
            </span>
          )}
        </blockquote>
        <Link
          href="/about"
          className="mt-8 inline-flex rounded-sm border border-gold px-5 py-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-gold"
        >
          {lang === "en" ? "Read the method" : "विधि पढ़ें"}
        </Link>
      </div>
    </section>
  );
}
