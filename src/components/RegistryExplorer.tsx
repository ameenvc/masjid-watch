"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLang } from "@/context/LanguageContext";
import { RecordCard } from "@/components/RecordCard";
import { fetchMasjids } from "@/lib/api";
import { statusLabel } from "@/lib/status";
import type { MasjidRecord, RecordStatus } from "@/lib/types";
import { useEffect } from "react";
import { LuSearch } from "react-icons/lu";

const allStatuses: Array<RecordStatus | "all"> = [
  "all",
  "demolished",
  "legal-dispute",
  "demolition-underway",
  "notice-issued",
  "at-risk",
  "court-stay",
  "protected",
  "active",
  "heritage",
];

export function RegistryExplorer() {
  const { lang } = useLang();
  const params = useSearchParams();
  const initial = (params.get("status") as RecordStatus | null) ?? "all";
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<RecordStatus | "all">(
    allStatuses.includes(initial) ? initial : "all"
  );
  const [records, setRecords] = useState<MasjidRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    fetchMasjids({ status: status === "all" ? undefined : status, q: query || undefined })
      .then((rows) => {
        if (alive) setRecords(rows);
      })
      .catch(() => {
        if (alive) setRecords([]);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [query, status]);

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-rule pb-6 md:flex-row md:items-center md:justify-between">
        <label className="relative block flex-1">
          <LuSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={lang === "en" ? "Search name, city, state, file id" : "नाम, शहर, राज्य, फ़ाइल आईडी"}
            className="h-12 w-full rounded-sm border border-rule-strong bg-paper pl-10 pr-3"
          />
        </label>
        <p className="text-sm text-ink-muted">
          {records.length} {lang === "en" ? "files" : "फ़ाइलें"}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 py-5">
        {allStatuses.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setStatus(item)}
            className={`rounded-sm px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] ${
              status === item ? "bg-ink text-paper" : "border border-rule text-ink-muted"
            }`}
          >
            {item === "all"
              ? lang === "en"
                ? "All"
                : "सभी"
              : statusLabel[item][lang]}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="py-16 text-center font-serif text-lg text-ink-muted">
          {lang === "en" ? "Opening the ledger…" : "पंजी खुल रही है…"}
        </p>
      ) : records.length === 0 ? (
        <p className="py-16 text-center font-serif text-lg text-ink-muted">
          {lang === "en" ? "No files match that search." : "कोई फ़ाइल नहीं मिली।"}
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          {records.map((record) => (
            <RecordCard key={record.id} record={record} lang={lang} />
          ))}
        </div>
      )}
    </div>
  );
}
