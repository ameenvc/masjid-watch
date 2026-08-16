"use client";

import Image from "next/image";
import Link from "next/link";
import { nav } from "@/data/copy";
import { useLang } from "@/context/LanguageContext";

export function SiteFooter() {
  const { lang } = useLang();
  const labels = nav[lang];

  return (
    <footer className="jali-veil bg-ink pb-24 text-paper lg:pb-10">
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <Image
              src="/emblem.jpg"
              alt=""
              width={48}
              height={48}
              className="h-12 w-12 rounded-full object-cover"
            />
            <span className="font-display text-2xl tracking-[0.16em] leading-none">
              MASJID
              <span className="block text-gold">INDIA</span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm font-serif text-sm leading-6 text-paper/70">
            {lang === "en"
              ? "An independent civic archive of India's masjids. Not a government portal. Dummy records are marked. Verify before you quote."
              : "भारत की मस्जिदों का स्वतंत्र नागरिक अभिलेख। सरकारी पोर्टल नहीं। काल्पनिक प्रविष्टियाँ चिह्नित हैं। उद्धरण से पहले जाँचें।"}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
            {lang === "en" ? "Navigate" : "नेविगेट"}
          </p>
          <ul className="mt-3 space-y-2 text-sm text-paper/80">
            <li>
              <Link href="/">{labels.home}</Link>
            </li>
            <li>
              <Link href="/registry">{labels.registry}</Link>
            </li>
            <li>
              <Link href="/heritage">{labels.heritage}</Link>
            </li>
            <li>
              <Link href="/submit">{labels.submit}</Link>
            </li>
            <li>
              <Link href="/voice">{labels.voice}</Link>
            </li>
            <li>
              <Link href="/about">{labels.about}</Link>
            </li>
            <li>
              <Link href="/legal">{labels.legal}</Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
            {lang === "en" ? "Write" : "लिखें"}
          </p>
          <p className="mt-3 font-serif text-sm text-paper/80">record@masjidindia.org</p>
          <p className="mt-2 text-xs uppercase tracking-[0.16em] text-paper/45">
            {lang === "en" ? "A postal address, not a ministry." : "डाक पता, मंत्रालय नहीं।"}
          </p>
        </div>
      </div>
      <div className="border-t border-rule-on-ink">
        <p className="mx-auto max-w-6xl px-4 py-4 text-[11px] uppercase tracking-[0.16em] text-paper/45">
          © 2026 Masjid India · {lang === "en" ? "Independent civic archive" : "स्वतंत्र नागरिक अभिलेख"}
        </p>
      </div>
    </footer>
  );
}
