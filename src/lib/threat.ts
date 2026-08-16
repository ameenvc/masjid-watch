import type { Lang, MasjidRecord, RecordStatus } from "@/lib/types";

export type OutlookLevel = 0 | 1 | 2 | 3 | 4;

export type ThreatReading = {
  closed: boolean;
  present: { en: string; hi: string };
  ahead: { en: string; hi: string };
  level: OutlookLevel;
  year?: string;
};

const readings: Record<RecordStatus, Omit<ThreatReading, "year">> = {
  active: {
    closed: false,
    present: { en: "Standing · in use", hi: "खड़ी · उपयोग में" },
    ahead: { en: "Quiet", hi: "शांत" },
    level: 0,
  },
  protected: {
    closed: false,
    present: { en: "Standing · listed", hi: "खड़ी · सूचीबद्ध" },
    ahead: { en: "Watch", hi: "निगरानी" },
    level: 1,
  },
  heritage: {
    closed: false,
    present: { en: "Standing · historic", hi: "खड़ी · ऐतिहासिक" },
    ahead: { en: "Watch", hi: "निगरानी" },
    level: 1,
  },
  "court-stay": {
    closed: false,
    present: { en: "Standing · stay in force", hi: "खड़ी · स्थगन लागू" },
    ahead: { en: "Contested", hi: "विवादित" },
    level: 2,
  },
  "legal-dispute": {
    closed: false,
    present: { en: "Standing · in court", hi: "खड़ी · न्यायालय में" },
    ahead: { en: "Uncertain", hi: "अनिश्चित" },
    level: 3,
  },
  "at-risk": {
    closed: false,
    present: { en: "Standing · under pressure", hi: "खड़ी · दबाव में" },
    ahead: { en: "Threatened", hi: "संकट में" },
    level: 3,
  },
  "notice-issued": {
    closed: false,
    present: { en: "Standing · notice served", hi: "खड़ी · नोटिस जारी" },
    ahead: { en: "Threatened", hi: "संकट में" },
    level: 3,
  },
  "demolition-underway": {
    closed: false,
    present: { en: "Being taken down", hi: "गिराई चल रही है" },
    ahead: { en: "Imminent loss", hi: "तुरंत क्षति" },
    level: 4,
  },
  demolished: {
    closed: true,
    present: { en: "Gone", hi: "नहीं रही" },
    ahead: { en: "Record closed", hi: "फ़ाइल बंद" },
    level: 4,
  },
};

export function assessThreat(record: Pick<MasjidRecord, "status" | "yearEvent">): ThreatReading {
  const base = readings[record.status];
  const year =
    record.status === "demolished" && record.yearEvent && record.yearEvent !== "—"
      ? record.yearEvent
      : undefined;
  return { ...base, year };
}

export function outlookCaption(reading: ThreatReading, lang: Lang) {
  if (reading.closed) {
    return reading.year
      ? `${reading.ahead[lang]} · ${reading.year}`
      : reading.ahead[lang];
  }
  return reading.ahead[lang];
}
