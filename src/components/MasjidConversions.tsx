import { MasjidPhotoFigure } from "@/components/MasjidPhotoFigure";
import { masjidConversions } from "@/data/masjid-conversions";

const countries = Map.groupBy(masjidConversions, (entry) => entry.country);

export function MasjidConversions() {
  return (
    <section id="mosque-conversions" aria-labelledby="mosque-conversions-heading" className="mt-14 scroll-mt-4 border-t border-rule pt-8">
      <h2 id="mosque-conversions-heading" className="font-display text-3xl">Mosque conversions and reuse</h2>
      <p className="mt-2 max-w-3xl font-serif text-ink-muted">
        Selected historical examples of mosques adapted as churches or incorporated into later buildings.
        Each entry describes the change of use and what survives today. The heatmap tracks destruction cases.
      </p>

      {[...countries].map(([country, entries]) => (
        <section key={country} className="mt-7">
          <h3 className="mb-3 border-b border-rule pb-2 font-display text-2xl">{country}</h3>
          <div className="grid gap-4">
            {entries.map((entry) => (
              <article key={entry.id} id={`conversion-${entry.id}`} className="scroll-mt-4 rounded-sm border border-rule bg-paper p-5">
                <p className="text-sm text-ink-muted">{entry.place}</p>
                <h4 className="mt-1 font-serif text-xl font-semibold">{entry.name}</h4>
                <p className="mt-1 text-sm font-semibold text-gold-ink">{entry.use}</p>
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
