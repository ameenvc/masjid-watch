"use client";

import { FormEvent, useEffect, useState } from "react";
import { useLang } from "@/context/LanguageContext";
import { fetchVoices, registerVoice } from "@/lib/api";
import type { VoiceRoll } from "@/lib/types";
import { LuCircleCheck } from "react-icons/lu";

export function VoiceForm() {
  const { lang } = useLang();
  const [roll, setRoll] = useState<VoiceRoll | null>(null);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    fetchVoices().then((next) => setRoll((current) => current ?? next)).catch(() => undefined);
  }, []);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const note = String(data.get("note") || "").trim();
    if (!name || !email) {
      setError(lang === "en" ? "Name and email are required." : "नाम और ईमेल आवश्यक हैं।");
      return;
    }
    try {
      const result = await registerVoice({ name, email, phone, note });
      setDone(true);
      setRoll((current) => ({
        count: Math.max(current?.count ?? 0, result.count),
        recent: current?.recent ?? [],
      }));
      const next = await fetchVoices().catch(() => null);
      if (next) {
        setRoll((current) => current && current.count > next.count ? current : next);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not register");
    }
  };

  const field = "w-full border border-rule-strong bg-paper px-3 py-3";

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      {done ? (
        <div className="border border-rule bg-paper-soft p-8">
          <LuCircleCheck className="h-10 w-10 text-ok" aria-hidden />
          <h2 className="mt-4 font-display text-3xl">
            {lang === "en" ? "Your name is on the roll." : "आपका नाम पंजी पर है।"}
          </h2>
          <p className="mt-3 font-serif text-lg text-ink-muted">
            {lang === "en"
              ? "This is a public count of people who want this archive to stand. We do not publish your email or phone."
              : "यह उन लोगों की सार्वजनिक गिनती है जो इस अभिलेख को खड़ा रखना चाहते हैं। ईमेल या फ़ोन प्रकाशित नहीं होते।"}
          </p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-5">
          <label className="block">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-ink">
              {lang === "en" ? "Your name" : "आपका नाम"} *
            </span>
            <input name="name" required maxLength={80} className={`${field} mt-2`} />
          </label>
          <label className="block">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-ink">
              {lang === "en" ? "Email" : "ईमेल"} *
            </span>
            <input name="email" type="email" required className={`${field} mt-2`} />
          </label>
          <label className="block">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-ink">
              {lang === "en" ? "Phone (optional)" : "फ़ोन (वैकल्पिक)"}
            </span>
            <input name="phone" type="tel" maxLength={24} className={`${field} mt-2`} />
          </label>
          <label className="block">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-ink">
              {lang === "en" ? "A note, if you wish" : "एक नोट, यदि चाहें"}
            </span>
            <textarea name="note" rows={4} maxLength={1000} className={`${field} mt-2`} />
          </label>
          {error ? <p className="text-sm text-danger">{error}</p> : null}
          <button
            type="submit"
            className="bg-gold px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-ink"
          >
            {lang === "en" ? "Add my voice" : "मेरी आवाज़ जोड़ें"}
          </button>
        </form>
      )}

      <aside className="h-fit border border-rule bg-paper-soft p-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-ink">
          {lang === "en" ? "The roll" : "पंजी"}
        </p>
        <p aria-live="polite" className="mt-2 font-display text-5xl text-tile">{roll?.count ?? "—"}</p>
        <p className="mt-1 text-sm text-ink-muted">
          {lang === "en" ? "voices registered" : "आवाज़ें दर्ज"}
        </p>
        <ul className="mt-6 divide-y divide-rule border-t border-rule">
          {roll?.recent.map((item) => (
            <li key={`${item.name}-${item.createdAt}`} className="py-3">
              <p className="font-medium">{item.name}</p>
              <p className="text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                {new Date(item.createdAt).toLocaleDateString()}
              </p>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
