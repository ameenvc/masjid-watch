import { ConditionPanel } from "@/components/ConditionMeter";
import { MasjidActionAttribution } from "@/components/MasjidActionAttribution";
import { MasjidPhotoFigure } from "@/components/MasjidPhotoFigure";
import { masjidConversions } from "@/data/masjid-conversions";

const countries = [...Map.groupBy(masjidConversions, (entry) => entry.country)]
  .sort(([a, entriesA], [b, entriesB]) => entriesB.length - entriesA.length || a.localeCompare(b));

export function conversionCountryAnchor(country: string) {
  return `conversions-${country.toLowerCase().replaceAll(" ", "-")}`;
}

export function MasjidConversions() {
  return (
    <section id="mosque-conversions" aria-labelledby="mosque-conversions-heading" className="mt-14 scroll-mt-4 border-t border-rule pt-8">
      <h2 id="mosque-conversions-heading" className="font-display text-3xl">Mosque conversions and reuse</h2>
      <p className="mt-2 max-w-3xl font-serif text-ink-muted">
        Selected historical examples of mosques converted after conquest or during military occupation.
        The records describe changes of use at the building level. The map marks countries with conversion records and shows destruction counts separately.
      </p>

      {countries.map(([country, entries]) => (
        <section key={country} id={conversionCountryAnchor(country)} tabIndex={-1} className="mt-7 scroll-mt-4">
          <h3 className="mb-3 border-b border-rule pb-2 font-display text-2xl">
            {country}
            <span className="ml-3 font-sans text-xs font-semibold tracking-normal text-ink-muted">
              {entries.length} {entries.length === 1 ? "record" : "records"}
            </span>
          </h3>
          <div className="grid gap-4">
            {entries.map((entry) => (
              <article key={entry.id} id={`conversion-${entry.id}`} className="scroll-mt-4 rounded-sm border border-rule bg-paper p-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                  <p className="text-ink-muted">{entry.place}</p>
                  <span className="rounded-sm border border-rule bg-paper-soft px-2 py-0.5 text-xs font-semibold text-ink">
                    {entry.context}
                  </span>
                </div>
                <h4 className="mt-1 font-serif text-xl font-semibold">{entry.name}</h4>
                <ConditionPanel present={entry.use} outlook="Current outlook unverified" />
                <MasjidActionAttribution attribution={entry.attribution} source={entry.source} />
                <MasjidPhotoFigure photo={entry.photo} />
                <div className="grid max-w-3xl gap-2 font-serif text-ink-muted">
                  <p>{entry.history}</p>
                  <p><strong className="text-ink">What survives</strong> {entry.remains}</p>
                </div>
                <a href={entry.source.url} className="mt-3 inline-block text-sm font-semibold text-tile underline underline-offset-4">
                  {entry.source.label}
                </a>
              </article>
            ))}
          </div>
        </section>
      ))}
    </section>
  );
}
