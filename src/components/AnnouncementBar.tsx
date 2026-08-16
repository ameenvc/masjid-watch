"use client";

import { announcement } from "@/data/copy";
import { useLang } from "@/context/LanguageContext";
import { LuScrollText } from "react-icons/lu";

export function AnnouncementBar() {
  const { lang } = useLang();
  return (
    <div className="bg-ink text-paper">
      <p className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-2 text-center text-[12px] leading-5 tracking-wide text-paper/90">
        <LuScrollText className="hidden h-3.5 w-3.5 shrink-0 text-gold sm:block" aria-hidden />
        {announcement[lang]}
      </p>
    </div>
  );
}
