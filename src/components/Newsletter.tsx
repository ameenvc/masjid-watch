"use client";

import { FormEvent, useState } from "react";
import { useLang } from "@/context/LanguageContext";
import { LuMail } from "react-icons/lu";

export function Newsletter() {
  const { lang } = useLang();
  const [done, setDone] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setDone(true);
  };

  return (
    <section className="border-y border-rule bg-paper-soft">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
            <LuMail className="h-4 w-4" aria-hidden />
            {lang === "en" ? "One email. When it matters." : "एक पत्र। जब ज़रूरत हो।"}
          </p>
          <h2 className="mt-3 font-display text-4xl">
            {lang === "en" ? "Connect with us." : <span className="font-deva">हमसे जुड़ें।</span>}
          </h2>
          <p className="mt-3 max-w-lg font-serif text-lg text-ink-muted">
            {lang === "en"
              ? "Occasional notes when a record is added, a stay is lifted, or a heritage essay is published. No slogans by the kilo."
              : "जब प्रविष्टि जुड़े, स्थगन उठे, या विरासत निबंध छपे। नारे थोक में नहीं।"}
          </p>
        </div>
        {done ? (
          <p className="rounded-sm border border-rule bg-paper p-6 font-serif text-lg">
            {lang === "en"
              ? "Noted. This prototype keeps the address in this browser only."
              : "दर्ज। यह प्रोटोटाइप पता इसी ब्राउज़र में रखता है।"}
          </p>
        ) : (
          <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
            <label className="sr-only" htmlFor="newsletter-email">
              Email
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              required
              placeholder={lang === "en" ? "Your email" : "आपका ईमेल"}
              className="h-12 flex-1 rounded-sm border border-rule-strong bg-paper px-3"
            />
            <button
              type="submit"
              className="h-12 rounded-sm bg-ink px-6 text-[12px] font-semibold uppercase tracking-[0.16em] text-paper"
            >
              {lang === "en" ? "Join" : "जुड़ें"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
