import type { Lang, MasjidRecord } from "@/lib/types";
import { assessThreat, outlookCaption } from "@/lib/threat";

type ConditionMeterProps = {
  record: MasjidRecord;
  lang: Lang;
  size?: "card" | "panel";
};

const pipFill = [
  "bg-ok",
  "bg-tile",
  "bg-gold",
  "bg-warn",
  "bg-danger",
] as const;

export function ConditionMeter({ record, lang, size = "card" }: ConditionMeterProps) {
  const reading = assessThreat(record);
  const compact = size === "card";

  if (reading.closed) {
    return (
      <div
        className={`border border-rule bg-paper-soft ${compact ? "mt-4 px-3 py-2.5" : "px-4 py-4"}`}
        aria-label={lang === "en" ? "Condition: demolished" : "स्थिति: गिरी हुई"}
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
          {lang === "en" ? "Present" : "वर्तमान"}
        </p>
        <p className={`font-display ${compact ? "text-base" : "text-xl"} text-danger`}>
          {lang === "en" ? "Demolished" : "गिरी हुई"}
          {reading.year ? ` · ${reading.year}` : ""}
        </p>
        <div className="mt-2 h-1.5 w-full bg-ink/10">
          <div className="h-full w-full bg-ink/35" />
        </div>
        <p className="mt-1.5 text-[11px] uppercase tracking-[0.14em] text-ink-muted">
          {outlookCaption(reading, lang)}
        </p>
      </div>
    );
  }

  return (
    <ConditionPanel present={reading.present[lang]} outlook={outlookCaption(reading, lang)} level={reading.level} outlookDetail={reading.ahead[lang]} lang={lang} size={size} />
  );
}

type ConditionPanelProps = {
  present: string;
  outlook: string;
  level?: 0 | 1 | 2 | 3 | 4;
  outlookDetail?: string;
  lang?: Lang;
  size?: "card" | "panel";
};

export function ConditionPanel({ present, outlook, level, outlookDetail, lang = "en", size = "card" }: ConditionPanelProps) {
  const compact = size === "card";

  return (
    <div className={`border border-rule bg-paper-soft ${compact ? "mt-4 px-3 py-2.5" : "px-4 py-4"}`}>
      <div className={`grid gap-3 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
            {lang === "en" ? "Present" : "वर्तमान"}
          </p>
          <p className={`mt-0.5 font-medium ${compact ? "text-sm" : "text-base"}`}>{present}</p>
        </div>
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
              {lang === "en" ? "Outlook" : "आगे"}
            </p>
            <p className="text-right text-[11px] uppercase tracking-[0.14em] text-gold-ink">{outlook}{outlookDetail && <span className="sr-only">. {outlookDetail}</span>}</p>
          </div>
          <div className="mt-1.5 flex gap-1" aria-hidden="true">
            {pipFill.map((_, pip) => (
              <span key={pip} className={`h-1.5 flex-1 ${level !== undefined && pip <= level ? pipFill[level] : "bg-ink/10"}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
