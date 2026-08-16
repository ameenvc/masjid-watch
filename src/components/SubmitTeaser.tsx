"use client";

import Link from "next/link";
import { useLang } from "@/context/LanguageContext";
import { LuClipboardPen, LuFileWarning, LuImage, LuMapPinned } from "react-icons/lu";

const checks = [
  {
    icon: LuMapPinned,
    en: "You can name the masjid, the lane, the city and the state.",
    hi: "आप मस्जिद, गली, शहर और राज्य का नाम बता सकते हैं।",
  },
  {
    icon: LuFileWarning,
    en: "You have seen a notice, a stay, a demolition, or a credible plan.",
    hi: "आपने नोटिस, स्थगन, गिराई या विश्वसनीय योजना देखी है।",
  },
  {
    icon: LuImage,
    en: "You can point to a photograph, a news link, or a court PDF.",
    hi: "आप चित्र, समाचार लिंक या न्यायालय पीडीएफ दे सकते हैं।",
  },
  {
    icon: LuClipboardPen,
    en: "You will sign the note with your name. Anonymous tips can wait.",
    hi: "आप नोट पर नाम लिखेंगे। गुमनाम सूचना बाद में।",
  },
];

export function SubmitTeaser() {
  const { lang } = useLang();
  return (
    <section className="bg-paper py-16">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
          {lang === "en" ? "Field desk" : "क्षेत्र डेस्क"}
        </p>
        <h2 className="mt-2 font-display text-4xl sm:text-5xl">
          {lang === "en" ? "Are you eligible to file?" : <span className="font-deva">क्या आप फ़ाइल कर सकते हैं?</span>}
        </h2>
        <ul className="mt-8 divide-y divide-rule border-y border-rule">
          {checks.map((item) => (
            <li key={item.en} className="flex items-start gap-4 py-5">
              <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-gold-ink" aria-hidden />
              <p className="font-serif text-lg text-ink-soft">{lang === "en" ? item.en : item.hi}</p>
            </li>
          ))}
        </ul>
        <Link
          href="/submit"
          className="mt-8 inline-flex rounded-sm bg-ink px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-paper"
        >
          {lang === "en" ? "Open the form" : "फ़ॉर्म खोलें"}
        </Link>
      </div>
    </section>
  );
}
