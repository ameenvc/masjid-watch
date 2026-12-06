"use client";

import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { nav } from "@/data/copy";
import { useLang } from "@/context/LanguageContext";
import { LuLanguages } from "react-icons/lu";

const links = [
  { href: "/", key: "home" as const },
  { href: "/registry", key: "registry" as const },
  { href: "/india", key: "india" as const },
  { href: "/heritage", key: "heritage" as const },
  { href: "/submit", key: "submit" as const },
  { href: "/voice", key: "voice" as const },
  { href: "/about", key: "about" as const },
];

export function SiteHeader() {
  const { lang, toggle } = useLang();
  const pathname = usePathname();
  const labels = nav[lang];
  const isWorldwide = pathname === "/" || pathname === "/worldwide";

  useEffect(() => {
    if (!isWorldwide) {
      const main = document.getElementById("main-content");
      main?.removeAttribute("lang");
      main?.removeAttribute("dir");
    }
  }, [isWorldwide]);

  return (
    <header className="border-b border-rule bg-paper">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/emblem.jpg"
            alt="Masjid Watch emblem"
            width={56}
            height={56}
            className="h-12 w-12 rounded-full border border-tile/50 object-cover sm:h-14 sm:w-14"
            priority
          />
          <span className="leading-none">
            <span className="block font-display text-[20px] tracking-[0.18em] text-ink sm:text-[24px]">
              MASJID
            </span>
            <span className="block font-display text-[20px] tracking-[0.18em] text-tile sm:text-[24px]">
              WATCH
            </span>
            <span className="mt-1 block font-deva text-[11px] tracking-wide text-ink-muted">
              मस्जिद वॉच · Est. 2026
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-sm px-3 py-2 text-[12px] font-semibold uppercase tracking-[0.16em] ${
                  active ? "bg-ink text-paper" : "text-ink-muted hover:text-ink"
                }`}
              >
                {labels[link.key]}
              </Link>
            );
          })}
        </nav>

        {isWorldwide ? (
          <label className="inline-flex items-center gap-2 rounded-sm border border-rule-strong bg-paper-soft px-3 py-2 text-sm font-semibold">
            <LuLanguages className="h-4 w-4 text-gold-ink" aria-hidden />
            <span className="sr-only">Page language / भाषा / اللغة</span>
            <select data-watch-language className="bg-transparent">
              <option value="en" lang="en">English</option>
              <option value="hi" lang="hi">हिन्दी</option>
              <option value="ar" lang="ar">العربية</option>
            </select>
            <Script
              key={pathname}
              src="/watch-language.js"
              strategy="afterInteractive"
              onReady={() => { window.dispatchEvent(new Event("masjid-watch:language-ready")); }}
            />
          </label>
        ) : (
          <button
            type="button"
            onClick={toggle}
            className="inline-flex items-center gap-2 rounded-sm border border-rule-strong bg-paper-soft px-3 py-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink"
            aria-label={lang === "en" ? "Switch to Hindi" : "अंग्रेज़ी पर जाएँ"}
          >
            <LuLanguages className="h-4 w-4 text-gold-ink" aria-hidden />
            {lang === "en" ? "English" : "हिन्दी"}
          </button>
        )}
      </div>
    </header>
  );
}
