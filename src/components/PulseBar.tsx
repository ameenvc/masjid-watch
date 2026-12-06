"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/context/LanguageContext";
import { Marquee } from "@/components/Marquee";
import { StatusBadge } from "@/components/StatusBadge";
import { fetchPulse, fetchStats } from "@/lib/api";
import type { PulseReport } from "@/lib/types";
import { LuActivity } from "react-icons/lu";

export function PulseBar() {
  const { lang } = useLang();
  const [stats, setStats] = useState({ total: 0, atRisk: 0 });
  const [pulse, setPulse] = useState<PulseReport[]>([]);

  useEffect(() => {
    fetchStats()
      .then((row) => setStats({ total: row.total, atRisk: row.atRisk }))
      .catch(() => undefined);
    fetchPulse().then(setPulse).catch(() => undefined);
  }, []);

  if (stats.total === 0 && pulse.length === 0) {
    return null;
  }

  const items = pulse.map((report) => (
    <div
      key={report.id}
      className="flex items-center gap-3 border-r border-rule px-4 py-2"
    >
      <span className="font-mono text-[10px] tracking-wider text-ink-muted">
        {report.id}
      </span>
      <span>
        <span className="block text-[13px] font-medium text-ink">{report.name}</span>
        <span className="block text-[11px] text-ink-muted">{report.place}</span>
      </span>
      <StatusBadge status={report.status} lang={lang} />
    </div>
  ));

  return (
    <section
      className="border-b border-rule bg-paper"
      aria-label={lang === "en" ? "Live pulse of the archive" : "अभिलेख की नाड़ी"}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 md:grid-cols-[200px_1fr]">
        <div className="flex items-center justify-between gap-4 border-b border-rule px-4 py-3 md:border-b-0 md:border-r">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-ink">
            <LuActivity className="h-4 w-4" aria-hidden />
            {lang === "en" ? "Pulse" : "नाड़ी"}
          </div>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-right">
            <div>
              <dt className="text-[10px] uppercase tracking-wider text-ink-muted">
                {lang === "en" ? "Records" : "प्रविष्टियाँ"}
              </dt>
              <dd className="font-display text-lg leading-none">{stats.total}</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-wider text-ink-muted">
                {lang === "en" ? "At risk" : "खतरे में"}
              </dt>
              <dd className="font-display text-lg leading-none">{stats.atRisk}</dd>
            </div>
          </dl>
        </div>
        <Marquee items={items} className="bg-paper-soft/50" />
      </div>
    </section>
  );
}
