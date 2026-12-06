import { ConditionPanel } from "@/components/ConditionMeter";
import { MasjidPhotoFigure, MasjidPhotoThumbnail } from "@/components/MasjidPhotoFigure";
import { getRegistryPhoto } from "@/data/masjid-archive-media";
import { indiaMasjidDisputes } from "@/data/india-masjid-disputes";

export const indiaDisputeCount = indiaMasjidDisputes.length;

export function IndiaMasjidDisputes() {
  return (
    <section id="india-disputes" aria-labelledby="india-disputes-heading" className="mt-14 scroll-mt-4 border-t border-rule pt-8">
      <h2 id="india-disputes-heading" className="font-display text-3xl">Threats to mosques in India</h2>
      <p className="mt-2 max-w-3xl font-serif text-ink-muted">
        Documenting actions that threaten mosques and the communities that worship in them.
        {indiaDisputeCount} named cases with documented petitions or court proceedings.
        The records describe dated developments and whose claims were reported. The destruction heatmap counts separately verified physical damage.
      </p>

      <aside aria-labelledby="campaign-claim-heading" className="mt-5 rounded-sm border border-rule bg-paper-soft p-4">
        <h3 id="campaign-claim-heading" className="font-semibold">Where the 3,000 figure comes from</h3>
        <p className="mt-2 max-w-3xl text-sm text-ink-muted">
          In 2002, reports quoted a Bajrang Dal leader claiming the group had compiled a list of about 3,000 mosques.
          A 1991 parliamentary debate also recorded a member attributing a 3,000-mosque conversion demand to the VHP.
          The archive treats these as historical campaign claims. Each case below is supported by reporting on that specific mosque.
        </p>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          <a href="https://www.milligazette.com/Archives/15052002/1505200295.htm" className="text-tile underline underline-offset-4">The Milli Gazette · 2002</a>
          <a href="https://rsdebate.nic.in/bitstream/123456789/247941/1/PD_160_12091991_13_p368_p527_19.pdf#page=70" className="text-tile underline underline-offset-4">Rajya Sabha debate · 1991</a>
        </div>
      </aside>

      <div className="mt-5 grid gap-3">
        {indiaMasjidDisputes.map((record) => {
          const photo = record.registrySlug ? getRegistryPhoto(record.registrySlug, record.name) : undefined;
          return (
            <details key={record.id} id={`dispute-${record.id}`} className="rounded-sm border border-rule bg-paper">
              <summary className="cursor-pointer px-4 py-3 hover:bg-paper-soft">
                <span className="inline-flex max-w-[calc(100%-1.25rem)] items-center gap-3 align-middle">
                  <MasjidPhotoThumbnail photo={photo} />
                  <span className="min-w-0">
                    <span className="block font-semibold">{record.name}</span>
                    <span className="block text-sm text-ink-muted">{record.place}</span>
                  </span>
                </span>
              </summary>
              <div className="border-t border-rule px-4 py-4">
                <dl className="grid max-w-3xl gap-3 text-sm text-ink-muted">
                  <div><dt className="font-semibold text-ink">Who raised the case</dt><dd>{record.raisedBy}</dd></div>
                  <div><dt className="font-semibold text-ink">Petitioners’ request or claim</dt><dd>{record.request}</dd></div>
                </dl>
                <ConditionPanel present={record.milestone} outlook="Current outlook unverified" />
                <MasjidPhotoFigure photo={photo} />
                <ul aria-label="Case sources" className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  {record.sources.map(({ label, url }) => (
                    <li key={url}><a href={url} className="text-tile underline underline-offset-4">{label}</a></li>
                  ))}
                </ul>
              </div>
            </details>
          );
        })}
      </div>
    </section>
  );
}
