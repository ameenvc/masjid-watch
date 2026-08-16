"use client";

import { faqs } from "@/data/faq";
import { useLang } from "@/context/LanguageContext";

export function Faq() {
  const { lang } = useLang();
  return (
    <section className="bg-paper py-16" id="faq">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
          {lang === "en" ? "Questions" : "प्रश्न"}
        </p>
        <h2 className="mt-2 text-center font-display text-4xl sm:text-5xl">
          {lang === "en" ? "About the archive." : <span className="font-deva">अभिलेख के बारे में।</span>}
        </h2>
        <div className="mx-auto mt-10 max-w-3xl divide-y divide-rule border-y border-rule">
          {faqs.map((item) => (
            <details key={item.q.en} className="group py-5">
              <summary className="cursor-pointer list-none font-display text-xl leading-snug [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-4">
                  {item.q[lang]}
                  <span className="mt-1 text-gold-ink group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-3 font-serif text-[16px] leading-7 text-ink-muted">{item.a[lang]}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
