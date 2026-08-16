"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLang } from "@/context/LanguageContext";
import { RecordCard } from "@/components/RecordCard";
import { fetchMasjids } from "@/lib/api";
import type { MasjidRecord } from "@/lib/types";
import { LuArrowRight } from "react-icons/lu";

export function FeaturedCases() {
  const { lang } = useLang();
  const [records, setRecords] = useState<MasjidRecord[]>([]);

  useEffect(() => {
    fetchMasjids({ featured: true })
      .then((rows) => setRecords(rows.slice(0, 4)))
      .catch(() => undefined);
  }, []);

  return (
    <section className="bg-paper py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
              {lang === "en" ? "On the ledger" : "खाते पर"}
            </p>
            <h2 className="mt-2 font-display text-4xl leading-tight sm:text-5xl">
              {lang === "en" ? (
                <>
                  The registry, <span className="text-gold-ink">opened.</span>
                </>
              ) : (
                <span className="font-deva">पंजी, खुली हुई।</span>
              )}
            </h2>
            <p className="mt-3 max-w-xl font-serif text-lg text-ink-muted">
              {lang === "en"
                ? "Notices, stays, demolitions, and living buildings. Dummy files are marked. Historical files say so."
                : "नोटिस, स्थगन, गिराई, और जीवित भवन। काल्पनिक फ़ाइलें चिह्नित हैं। ऐतिहासिक फ़ाइलें स्वयं कहती हैं।"}
            </p>
          </div>
          <Link
            href="/registry"
            className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em]"
          >
            {lang === "en" ? "All records" : "सभी प्रविष्टियाँ"}
            <LuArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {records.map((record) => (
            <RecordCard key={record.id} record={record} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
}
