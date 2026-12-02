import type { Administration, WorldwideIncident } from "@/data/worldwide-incidents";

const governmentContext = {
  "uttar-pradesh": {
    label: "Uttar Pradesh",
    detail: "The cases occurred under the BJP-led state government of Chief Minister Yogi Adityanath.",
    url: "https://indianexpress.com/article/cities/lucknow/yogi-adityanath-sworn-up-cm-keshav-maurya-brajesh-pathak-his-deputies-7836181/",
  },
  uttarakhand: {
    label: "Uttarakhand",
    detail: "The cases occurred under the BJP-led state government of Chief Minister Pushkar Singh Dhami.",
    url: "https://udd.uk.gov.in/whoswho/pushkar-singh-dhami/",
  },
  gujarat: {
    label: "Gujarat",
    detail: "The cases occurred under the BJP-led state government of Chief Minister Bhupendra Patel.",
    url: "https://www.pmindia.gov.in/en/news_updates/pm-congratulates-bhupendra-patel-on-taking-oath-as-cm-of-gujarat/",
  },
  "delhi-development-authority": {
    label: "Delhi Development Authority",
    detail: "The authority is an autonomous body under India’s Union Ministry of Housing and Urban Affairs.",
    url: "https://dda.gov.in/about-us",
  },
  ningxia: {
    label: "Ningxia",
    detail: "Human Rights Watch links the regional consolidation policy to the Chinese Communist Party’s national policy on religion. Its Liaoqiao case studies document the demolitions through imagery.",
    url: "https://www.hrw.org/news/2023/11/22/china-mosques-shuttered-razed-altered-muslim-areas",
  },
} satisfies Record<Administration, { label: string; detail: string; url: string }>;

export function DestructionActorAnalysis({ incidents }: { incidents: readonly WorldwideIncident[] }) {
  const kinds = [...Map.groupBy(incidents, ({ attribution }) => attribution.kind)]
    .sort(([, a], [, b]) => b.length - a.length);
  const babriMasjid = incidents.find(({ id }) => id === "babri-masjid");
  const administrations = [...Map.groupBy(incidents, ({ attribution }) => attribution.administration)]
    .sort(([, a], [, b]) => b.length - a.length);

  return (
    <details className="mb-3 rounded-sm border border-rule bg-paper">
      <summary className="cursor-pointer px-4 py-3 font-semibold text-tile">Who carried out the recorded actions?</summary>
      <div className="grid gap-4 border-t border-rule px-4 py-4 text-sm text-ink-muted">
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {kinds.map(([kind, records]) => (
            <li key={kind}>
              <details>
                <summary className="cursor-pointer font-semibold text-tile">
                  {kind} <strong className="text-ink">· {records.length} {records.length === 1 ? "case" : "cases"}</strong>
                </summary>
                <ul className="mt-2 grid gap-2">
                  {records.map((incident) => (
                    <li key={incident.id}>
                      <a href={`#incident-${incident.id}`} className="text-tile underline underline-offset-4">
                        {incident.title}
                      </a>
                      <p>{incident.attribution.name}</p>
                      <a href={incident.source.url} className="text-tile underline underline-offset-4">
                        {incident.source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
              {kind === "Mobilized crowd" && babriMasjid && (
                <a href={`#incident-${babriMasjid.id}`} className="mt-1 block text-tile underline underline-offset-4">
                  Babri Masjid · RSS and BJP attribution
                </a>
              )}
            </li>
          ))}
        </ul>
        {administrations.map(([administration, records]) => {
          if (!administration) return null;
          const context = governmentContext[administration];
          return (
            <div key={administration}>
              <h4 className="font-semibold text-ink">{context.label} · {records.length} {records.length === 1 ? "case" : "cases"}</h4>
              <p className="mt-1">{context.detail}</p>
              <p className="mt-1">{[...new Set(records.map(({ attribution }) => attribution.name))].join(" · ")}</p>
              <a href={context.url} className="mt-1 inline-block text-tile underline underline-offset-4">Governance source</a>
            </div>
          );
        })}
        {administrations.some(([administration]) => administration) && (
          <p>Ruling-party details identify the government in office. A party’s specific role requires evidence in the case record.</p>
        )}
      </div>
    </details>
  );
}
