"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLang } from "@/context/LanguageContext";
import { CommentThread } from "@/components/CommentThread";
import { ConditionMeter } from "@/components/ConditionMeter";
import { StatusBadge } from "@/components/StatusBadge";
import { fetchMasjid } from "@/lib/api";
import { statusHelp } from "@/lib/status";
import type { MasjidRecord } from "@/lib/types";
import { LuArrowLeft, LuArrowUpRight, LuCalendar, LuMapPin, LuQuote } from "react-icons/lu";

export function RecordDetail({ slug }: { slug: string }) {
  const { lang } = useLang();
  const [record, setRecord] = useState<MasjidRecord | undefined>();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    setReady(false);
    fetchMasjid(slug)
      .then((row) => {
        if (alive) setRecord(row);
      })
      .catch(() => {
        if (alive) setRecord(undefined);
      })
      .finally(() => {
        if (alive) setReady(true);
      });
    return () => {
      alive = false;
    };
  }, [slug]);

  if (!ready) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 font-serif text-ink-muted">
        {lang === "en" ? "Opening the file…" : "फ़ाइल खुल रही है…"}
      </div>
    );
  }

  if (!record) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20">
        <h1 className="font-display text-4xl">
          {lang === "en" ? "This file is not on the desk." : "यह फ़ाइल डेस्क पर नहीं है।"}
        </h1>
        <Link href="/registry" className="mt-6 inline-flex items-center gap-2 text-gold-ink">
          <LuArrowLeft className="h-4 w-4" />
          {lang === "en" ? "Return to the registry" : "पंजी पर लौटें"}
        </Link>
      </div>
    );
  }

  const related = record.related || [];

  return (
    <article className="pb-16">
      <div className="relative h-[46vh] min-h-[280px] bg-ink">
        <Image src={record.image} alt="" fill sizes="100vw" className="img-crop-wm object-cover opacity-70" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 mx-auto max-w-6xl px-4 py-8 text-paper">
          <Link href="/registry" className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.16em] text-gold">
            <LuArrowLeft className="h-4 w-4" />
            {lang === "en" ? "Registry" : "पंजी"}
          </Link>
          <div className="mt-4 flex flex-wrap gap-2">
            <StatusBadge status={record.status} lang={lang} />
            {record.dummy ? (
              <span className="rounded-sm bg-paper px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
                {lang === "en" ? "Dummy file" : "काल्पनिक फ़ाइल"}
              </span>
            ) : null}
            {record.submitted ? (
              <span className="rounded-sm bg-gold px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
                {lang === "en" ? "Community file" : "सामुदायिक फ़ाइल"}
              </span>
            ) : null}
          </div>
          <h1 className="mt-3 font-display text-4xl leading-none sm:text-6xl">{record.name[lang]}</h1>
          <p className="mt-3 font-mono text-sm text-paper/70">{record.id}</p>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="font-serif text-xl leading-8 text-ink-soft">{record.summary[lang]}</p>
          <h2 className="mt-10 font-display text-2xl">
            {lang === "en" ? "History" : "इतिहास"}
          </h2>
          <div className="mt-3 whitespace-pre-line font-serif text-lg leading-8 text-ink-soft">
            {(record.history || record.story)[lang]}
          </div>
          {record.issues?.[lang] ? (
            <>
              <h2 className="mt-10 font-display text-2xl">
                {lang === "en" ? "Current issues & legal note" : "वर्तमान मुद्दे और कानूनी टिप्पणी"}
              </h2>
              <div className="mt-3 whitespace-pre-line font-serif text-lg leading-8 text-ink-soft">
                {record.issues[lang]}
              </div>
            </>
          ) : null}
          <blockquote className="mt-8 flex gap-3 border-l-2 border-gold bg-paper-soft p-5">
            <LuQuote className="mt-1 h-5 w-5 shrink-0 text-gold-ink" aria-hidden />
            <p className="font-serif text-[16px] leading-7 text-ink-muted">{record.sourceNote[lang]}</p>
          </blockquote>
        </div>
        <aside className="h-fit space-y-4">
          <ConditionMeter record={record} lang={lang} size="panel" />
          <dl className="space-y-4 border border-rule bg-paper-soft p-5 text-sm">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.16em] text-gold-ink">
                {lang === "en" ? "Place" : "स्थान"}
              </dt>
              <dd className="mt-1 inline-flex items-center gap-2">
                <LuMapPin className="h-4 w-4" aria-hidden />
                {record.city[lang]}, {record.district[lang]}, {record.state[lang]}
              </dd>
            </div>
            {record.mapsUrl ? (
              <div>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-gold-ink">
                  {lang === "en" ? "Google Maps" : "गूगल मैप"}
                </dt>
                <dd className="mt-1">
                  <a
                    href={record.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-tile hover:text-gold-ink"
                  >
                    {lang === "en" ? "Open this masjid on the map" : "मानचित्र पर खोलें"}
                    <LuArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </dd>
              </div>
            ) : null}
            <div>
              <dt className="text-[11px] uppercase tracking-[0.16em] text-gold-ink">
                {lang === "en" ? "Built / event" : "निर्माण / घटना"}
              </dt>
              <dd className="mt-1 inline-flex items-center gap-2">
                <LuCalendar className="h-4 w-4" aria-hidden />
                {record.yearBuilt} · {record.yearEvent}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.16em] text-gold-ink">
                {lang === "en" ? "What this status means" : "इस स्थिति का अर्थ"}
              </dt>
              <dd className="mt-1 font-serif text-[15px] leading-6">
                {statusHelp[record.status][lang]}
              </dd>
            </div>
          </dl>
          <Link
            href="/submit"
            className="mt-6 inline-flex w-full justify-center rounded-sm bg-ink px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-paper"
          >
            {lang === "en" ? "File a related record" : "संबंधित प्रविष्टि दर्ज करें"}
          </Link>
        </aside>
      </div>

      {related.length > 0 ? (
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-display text-2xl">
            {lang === "en" ? "Same state" : "उसी राज्य से"}
          </h2>
          <ul className="mt-4 grid gap-3 md:grid-cols-3">
            {related.map((item) => (
              <li key={item.id} className="rounded-sm border border-rule p-4">
                <StatusBadge status={item.status} lang={lang} />
                <Link href={`/registry/${item.slug}`} className="mt-2 block font-display text-lg hover:text-gold-ink">
                  {item.name[lang]}
                </Link>
                <p className="text-sm text-ink-muted">{item.city[lang]}</p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <CommentThread slug={record.slug} />
    </article>
  );
}
