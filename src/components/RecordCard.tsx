import Image from "next/image";
import Link from "next/link";
import type { Lang, MasjidRecord } from "@/lib/types";
import { ConditionMeter } from "@/components/ConditionMeter";
import { StatusBadge } from "@/components/StatusBadge";
import { LuArrowUpRight, LuMapPin } from "react-icons/lu";

type RecordCardProps = {
  record: MasjidRecord;
  lang: Lang;
};

export function RecordCard({ record, lang }: RecordCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden border border-rule bg-paper">
      <Link href={`/registry/${record.slug}`} className="relative block aspect-[16/10] overflow-hidden">
        <Image
          src={record.image}
          alt=""
          fill
          sizes="(min-width: 640px) 50vw, 100vw"
          className="img-crop-wm object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <StatusBadge status={record.status} lang={lang} />
          {record.dummy ? (
            <span className="rounded-sm bg-paper/90 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
              {lang === "en" ? "Dummy" : "काल्पनिक"}
            </span>
          ) : null}
          {record.submitted ? (
            <span className="rounded-sm bg-gold px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
              {lang === "en" ? "Community" : "समुदाय"}
            </span>
          ) : null}
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="font-mono text-[10px] tracking-wider text-ink-muted">{record.id}</p>
        <h3 className="mt-1 font-display text-xl leading-tight">
          <Link href={`/registry/${record.slug}`} className="hover:text-gold-ink">
            {record.name[lang]}
          </Link>
        </h3>
        <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-ink-muted">
          <LuMapPin className="h-3.5 w-3.5" aria-hidden />
          {record.city[lang]}, {record.state[lang]}
        </p>
        <p className="mt-3 flex-1 font-serif text-[15px] leading-6 text-ink-soft">
          {record.summary[lang]}
        </p>
        <ConditionMeter record={record} lang={lang} />
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] uppercase tracking-[0.16em] text-gold-ink">
            {record.yearBuilt} · {record.yearEvent}
          </p>
          {record.mapsUrl ? (
            <a
              href={record.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-tile"
              onClick={(event) => event.stopPropagation()}
            >
              Maps
              <LuArrowUpRight className="h-3 w-3" aria-hidden />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
