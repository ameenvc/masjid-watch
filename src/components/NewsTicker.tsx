"use client";

import { breakingLines, sloganLines, tickerLines } from "@/data/copy";
import { useLang } from "@/context/LanguageContext";
import { Marquee } from "@/components/Marquee";

function Row({
  lines,
  dark = false,
  slow = false,
}: {
  lines: string[];
  dark?: boolean;
  slow?: boolean;
}) {
  const items = lines.map((line, i) => (
    <span
      key={`${line}-${i}`}
      className="inline-flex items-center gap-3 px-4 text-[11px] font-semibold uppercase tracking-[0.18em]"
    >
      <span className="star-mark" aria-hidden />
      {line}
    </span>
  ));
  return (
    <Marquee
      items={items}
      slow={slow}
      className={dark ? "bg-ink text-paper" : "border-y border-rule bg-paper-soft text-ink"}
    />
  );
}

export function TopTicker() {
  const { lang } = useLang();
  return <Row lines={tickerLines[lang]} />;
}

export function SloganTicker() {
  const { lang } = useLang();
  return <Row lines={sloganLines[lang]} />;
}

export function BreakingTicker() {
  const { lang } = useLang();
  const items = breakingLines[lang].map((line, i) => (
    <span
      key={`${line}-${i}`}
      className="inline-flex items-center gap-3 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-paper"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />
      {line}
    </span>
  ));
  return <Marquee items={items} className="bg-ink-soft" />;
}
