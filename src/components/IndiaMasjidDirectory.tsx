import { MasjidPhotoFigure, MasjidPhotoThumbnail } from "@/components/MasjidPhotoFigure";
import { getRegistryPhoto } from "@/data/masjid-archive-media";
import { researchedMasjids } from "../../server/src/db/records.js";
import { labelStatus } from "@/lib/status";
import type { RecordStatus } from "@/lib/types";

const directoryRecords = researchedMasjids
  .filter((record) => !record.dummy)
  .sort((a, b) => a.nameEn.localeCompare(b.nameEn, "en"));

const states = [...Map.groupBy(directoryRecords, (record) => record.stateEn)]
  .sort(([a], [b]) => a.localeCompare(b, "en"));

export const indiaDirectoryCount = directoryRecords.length;

export function IndiaMasjidDirectory() {
  return (
    <section id="india-directory" aria-labelledby="india-directory-heading" className="mt-14 scroll-mt-4 border-t border-rule pt-8">
      <h2 id="india-directory-heading" className="font-display text-3xl">India masjid directory</h2>
      <p className="mt-2 max-w-3xl font-serif text-ink-muted">
        {indiaDirectoryCount} researched registry records across {states.length} states and union territories.
        Open a state to browse its mosques, then open a record for its history and source notes.
      </p>

      <div className="mt-6 grid gap-3">
        {states.map(([state, records]) => (
          <details key={state} name="india-directory-state" className="rounded-sm border border-rule bg-paper">
            <summary className="cursor-pointer px-4 py-3 font-semibold text-ink hover:bg-paper-soft sm:px-5">
              {state}
              <span className="ml-3 text-sm font-normal text-ink-muted">
                {records.length} {records.length === 1 ? "record" : "records"}
              </span>
            </summary>
            <ul className="grid gap-2 border-t border-rule px-4 py-3 sm:px-5">
              {records.map((record) => {
                const photo = getRegistryPhoto(record.slug, record.nameEn);
                return (
                  <li key={record.slug}>
                    <details className="rounded-sm border border-rule">
                      <summary className="cursor-pointer px-3 py-3 hover:bg-paper-soft">
                        <span className="inline-flex max-w-[calc(100%-1.25rem)] items-center gap-3 align-middle">
                          <MasjidPhotoThumbnail photo={photo} />
                          <span className="min-w-0">
                            <span className="block font-semibold">{record.nameEn}</span>
                            <span className="block text-sm text-ink-muted">{record.cityEn}</span>
                            <span className="block text-sm text-gold-ink">{labelStatus(record.status as RecordStatus, "en")}</span>
                          </span>
                        </span>
                      </summary>
                      <div className="grid max-w-3xl gap-3 px-4 pb-4 font-serif text-ink-muted">
                        <MasjidPhotoFigure photo={photo} />
                        <p>{record.summaryEn}</p>
                        {record.yearBuilt !== "—" && <p>Built {record.yearBuilt}</p>}
                        {record.historyEn && (
                          <div>
                            <h3 className="font-semibold text-ink">History</h3>
                            <p>{record.historyEn}</p>
                          </div>
                        )}
                        <p><strong className="text-ink">Registry notes</strong> {record.issuesEn}</p>
                        <p className="text-sm"><strong className="text-ink">Sources</strong> {record.sourceNoteEn}</p>
                      </div>
                    </details>
                  </li>
                );
              })}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
