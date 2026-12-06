import Image from "next/image";
import { LuActivity } from "react-icons/lu";
import { NewsGrid } from "@/components/NewsGrid";
import { HeritagePreview } from "@/components/HeritagePreview";
import { ConditionPanel } from "@/components/ConditionMeter";
import { Faq } from "@/components/Faq";
import { WhatWeDocument } from "@/components/WhatWeDocument";
import { IndiaMasjidDisputes, indiaDisputeCount } from "@/components/IndiaMasjidDisputes";
import { DestructionActorAnalysis } from "@/components/DestructionActorAnalysis";
import { MasjidActionAttribution } from "@/components/MasjidActionAttribution";
import Script from "next/script";
import { MasjidConversions, conversionCountryAnchor } from "@/components/MasjidConversions";
import { masjidConversions } from "@/data/masjid-conversions";
import { MasjidPhotoFigure } from "@/components/MasjidPhotoFigure";
import { getIncidentPhoto } from "@/data/masjid-archive-media";
import type { Metadata } from "next";
import { IndiaMasjidDirectory, indiaDirectoryCount } from "@/components/IndiaMasjidDirectory";
import worldCountryPaths from "@/data/world-country-paths.json";
import { worldwideIncidents, type WorldwideIncident } from "@/data/worldwide-incidents";

export const metadata: Metadata = {
  title: { absolute: "Masjid Watch" },
  description: "Explore documented mosque destruction, historic conversions, and the India masjid directory.",
};

const heatScale = [
  { label: "No records in this archive", color: "#d2ded7" },
  { label: "1–5 destruction cases or conversion records only", color: "#e9be45" },
  { label: "6 or more destruction cases", color: "#703028" },
];

const dateFormatter = new Intl.DateTimeFormat("en", {
  dateStyle: "long",
  timeZone: "UTC",
});

const monthFormatter = new Intl.DateTimeFormat("en", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const incidentsByDate = [...worldwideIncidents].sort((a, b) => b.date.localeCompare(a.date));
const incidentsByCountry = Map.groupBy(incidentsByDate, (incident) => incident.countryCode);
const countries = [...incidentsByCountry.entries()].sort(([, a], [, b]) =>
  b.length - a.length || a[0].country.localeCompare(b[0].country),
);

const conversionsByCountry = Map.groupBy(masjidConversions, (entry) => entry.country);

function countryAnchor(code: string) {
  return `country-${code.toLowerCase()}`;
}

function countLabel(count: number) {
  return `${count} ${count === 1 ? "case" : "cases"}`;
}

function incidentDateLabel(incident: WorldwideIncident) {
  const formatter = incident.date.length === 7 ? monthFormatter : dateFormatter;
  return incident.dateLabel ?? (
    incident.date.length === 4 ? incident.date : formatter.format(new Date(incident.date))
  );
}

const incidentCondition: Record<WorldwideIncident["category"], { present: string; loss?: true }> = {
  Demolition: { present: "Demolition documented", loss: true },
  "Partial demolition": { present: "Partial demolition documented" },
  "Destruction in conflict": { present: "Damage or loss documented in conflict" },
  "Destruction by arson": { present: "Arson damage or loss documented" },
  "Fire destruction": { present: "Destruction by fire documented", loss: true },
  "Severe fire damage": { present: "Severe fire damage documented" },
};

function IncidentCard({ incident }: { incident: WorldwideIncident }) {
  const condition = incidentCondition[incident.category];
  return (
    <article id={`incident-${incident.id}`} tabIndex={-1} className="h-full scroll-mt-4 rounded-sm border border-rule bg-paper p-5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-ink-muted">
        <time dateTime={incident.date}>{incidentDateLabel(incident)}</time>
        <span>{incident.place}</span>
        <span className="rounded-sm border border-rule bg-paper-soft px-2 py-0.5 text-xs font-semibold text-ink">
          {incident.category}
        </span>
      </div>
      <h4 className="mt-3 font-serif text-xl font-semibold">{incident.title}</h4>
      <MasjidPhotoFigure photo={getIncidentPhoto(incident.id)} />
      <p className="mt-2 max-w-3xl font-serif text-ink-muted">{incident.summary}</p>
      <ConditionPanel
        present={condition.present}
        outlook={condition.loss ? "Loss documented" : "Current outlook unverified"}
        level={condition.loss ? 4 : undefined}
      />
      <MasjidActionAttribution attribution={incident.attribution} source={incident.source} />
      {(incident.officialClaim || incident.response) && (
        <dl className="mt-3 grid max-w-3xl gap-3 rounded-sm bg-paper-soft p-3 text-sm text-ink-muted">
          {incident.officialClaim && (
            <div>
              <dt className="font-semibold text-ink">Authorities’ stated claim</dt>
              <dd className="mt-1">{incident.officialClaim}</dd>
            </div>
          )}
          {incident.response && (
            <div>
              <dt className="font-semibold text-ink">Community or court response</dt>
              <dd className="mt-1">{incident.response}</dd>
            </div>
          )}
        </dl>
      )}
      {incident.history && (
        <div className="mt-3 max-w-3xl font-serif text-ink-muted">
          <h5 className="font-semibold text-ink">History</h5>
          <p>{incident.history.text}</p>
          {incident.history.source && (
            <a href={incident.history.source.url} className="text-sm text-tile underline underline-offset-4">
              Historical source · {incident.history.source.label}
            </a>
          )}
        </div>
      )}
      <a href={incident.source.url} className="mt-3 inline-block text-sm font-semibold text-tile underline underline-offset-4">
        {incident.source.label}
      </a>
    </article>
  );
}

function CaseTicker() {
  const recent = incidentsByDate.slice(0, 6);

  return (
    <section data-case-ticker aria-label="Recent documented cases" className="border-b border-rule bg-paper-soft">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center px-4 sm:flex-nowrap">
        <div className="flex shrink-0 items-center gap-3 py-2 pr-4">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-widest text-gold-ink uppercase">
            <LuActivity className="h-4 w-4" aria-hidden="true" />
            Pulse
          </span>
          <span className="border-l border-rule pl-3">
            <span className="block text-[10px] tracking-wide text-ink-muted uppercase">Cases</span>
            <span className="block font-serif text-xl leading-none">{worldwideIncidents.length}</span>
          </span>
        </div>
        <input id="pause-case-ticker" type="checkbox" className="mr-1.5 accent-tile" />
        <label htmlFor="pause-case-ticker" className="mr-3 cursor-pointer text-xs text-ink">Pause</label>
        <div className="case-ticker-window min-w-0 basis-full overflow-hidden border-t border-rule sm:basis-auto sm:flex-1 sm:border-t-0 sm:border-l">
          <div className="case-ticker-track flex w-max">
            {[false, true].map((repeat) => (
              <ul key={String(repeat)} aria-hidden={repeat || undefined} className={`flex shrink-0 ${repeat ? "case-ticker-repeat" : ""}`}>
                {recent.map((incident) => (
                  <li key={incident.id} className="flex shrink-0 border-r border-rule">
                    <a href={`#incident-${incident.id}`} tabIndex={repeat ? -1 : undefined} className="flex items-center gap-3 px-4 py-2 text-sm hover:underline">
                      <span className="flex flex-col whitespace-nowrap">
                        <span className="font-semibold">{incident.title}</span>
                        <span className="text-xs text-ink-muted">{incident.place} · {incident.country}</span>
                      </span>
                      <span className={`rounded-sm px-2 py-1 text-[10px] font-semibold tracking-wide whitespace-nowrap uppercase ${incidentCondition[incident.category].loss ? "bg-danger text-white" : "bg-paper text-ink"}`}>
                        {incident.category}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function WorldwidePage() {
  const indiaDestructionCount = incidentsByCountry.get("IND")?.length ?? 0;

  return (
    <>
      <CaseTicker />
      <header data-worldwide-hero className="bg-ink text-paper">
        <div className="relative mx-auto max-w-6xl px-4 py-10 sm:py-14">
          <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
            <div>
              <p className="ornament text-xs font-semibold tracking-widest text-gold-soft uppercase">Civic archive</p>
              <h1 className="mt-4 font-display text-4xl leading-tight sm:text-6xl lg:text-7xl">
                Masjid Watch <span className="block text-gold">Worldwide</span>
              </h1>
              <p className="mt-5 max-w-xl font-serif text-lg leading-relaxed text-paper-edge">
                A record of mosque demolitions, damage, and historical conversions worldwide, alongside documented threats and stories of mosques that still stand in India.
              </p>
              <nav aria-label="Masjid Watch actions" className="mt-6 flex flex-wrap gap-3">
                <a href="#world-heatmap" className="rounded-sm bg-gold px-5 py-3 text-center font-semibold text-ink hover:bg-gold-soft">Explore the world map</a>
                <a href="#raise-your-voice" className="rounded-sm border border-rule-on-ink px-5 py-3 text-center font-semibold text-paper hover:underline">Raise your voice</a>
                <a href="#report-a-case" className="rounded-sm border border-rule-on-ink px-5 py-3 text-center font-semibold text-paper hover:underline">Report a mosque case</a>
              </nav>
              <a href="#method" className="mt-4 inline-block text-sm text-paper-edge underline underline-offset-4">How we record cases</a>
            </div>
            <div className="arch-frame grid grid-cols-2 gap-2 overflow-hidden">
              <figure className="min-w-0">
                <Image
                  src="/images/masjids/jama-masjid-delhi.jpg"
                  alt="Jama Masjid in Delhi"
                  width={450}
                  height={550}
                  sizes="(min-width: 1024px) 21vw, 50vw"
                  className="aspect-[4/5] w-full object-cover"
                />
                <figcaption className="px-2 py-2 text-sm text-paper-edge">
                  <a href="/heritage/jama-masjid-delhi" className="underline underline-offset-4">Jama Masjid, Delhi</a>
                </figcaption>
              </figure>
              <figure className="min-w-0">
                <Image
                  src="/images/masjid-archive/babri-masjid.jpg"
                  alt="Babri Masjid before its demolition"
                  width={450}
                  height={550}
                  sizes="(min-width: 1024px) 21vw, 50vw"
                  className="aspect-[4/5] w-full object-cover"
                />
                <figcaption className="px-2 py-2 text-sm text-paper-edge">
                  <a href="#incident-babri-masjid" className="underline underline-offset-4">Babri Masjid, Ayodhya</a>
                  <span className="block text-xs">Before demolition</span>
                </figcaption>
              </figure>
            </div>
          </div>
          <dl className="mt-8 grid grid-cols-2 border-t border-rule-on-ink sm:mt-12 sm:grid-cols-4">
            {[
              { label: "Destruction cases", value: worldwideIncidents.length, href: "#world-heatmap" },
              { label: "Countries with cases", value: countries.length, href: "#world-heatmap" },
              { label: "Cases in India", value: indiaDestructionCount, href: "#country-ind" },
              { label: "India threats and disputes", value: indiaDisputeCount, href: "#india-disputes" },
            ].map(({ label, value, href }) => (
              <div key={label} className="border-b border-rule-on-ink px-3 py-4 sm:border-r sm:last:border-r-0">
                <dt className="text-xs font-semibold tracking-wider text-paper-edge uppercase"><a href={href} className="hover:underline">{label}</a></dt>
                <dd className="mt-1 font-display text-3xl text-gold sm:text-4xl">{value}</dd>
              </div>
            ))}
          </dl>

          <nav aria-label="Explore Masjid Watch">
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <a href="#country-ind" className="rounded-sm border border-tile bg-paper-soft p-4 hover:underline">
                <span className="block font-semibold text-tile">Mosque destruction in India</span>
                <span className="mt-1 block text-sm text-ink-muted">View all {indiaDestructionCount} documented cases</span>
              </a>
              <a href="#mosque-conversions" className="rounded-sm border border-rule bg-paper p-4 hover:border-tile">
                <span className="block font-semibold text-tile">Mosque conversions</span>
                <span className="mt-1 block text-sm text-ink-muted">Explore former mosques and their later uses</span>
              </a>
              <a href="#india-disputes" className="rounded-sm border border-rule bg-paper p-4 hover:border-tile">
                <span className="block font-semibold text-tile">Threats to mosques in India</span>
                <span className="mt-1 block text-sm text-ink-muted">{indiaDisputeCount} named cases with documented proceedings</span>
              </a>
              <a href="#india-directory" className="rounded-sm border border-rule bg-paper p-4 hover:border-tile">
                <span className="block font-semibold text-tile">India masjid directory</span>
                <span className="mt-1 block text-sm text-ink-muted">{indiaDirectoryCount} researched records by state</span>
              </a>
            </div>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 pb-10 sm:pb-14">

        <section id="raise-your-voice" aria-labelledby="raise-voice-heading" data-raise-voice className="mt-8 scroll-mt-4 rounded-sm bg-ink-soft p-5 text-paper sm:p-7">
          <h2 id="raise-voice-heading" className="font-display text-3xl">Raise your voice against mosque destruction in India</h2>
          <dl className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-sm border border-rule bg-paper-soft p-4">
              <dt className="font-semibold text-ink-muted">Supporters</dt>
              <dd data-petition-count aria-live="polite" className="mt-1 font-display text-3xl text-tile">—</dd>
            </div>
            <div className="rounded-sm border border-rule bg-paper-soft p-4">
              <dt className="font-semibold text-ink-muted"><a href="#country-ind" className="underline underline-offset-4">Documented cases in India</a></dt>
              <dd className="mt-1 font-display text-3xl text-tile">{indiaDestructionCount}</dd>
            </div>
          </dl>
          <p className="mt-4 max-w-3xl text-paper-edge">
            Add your name to the statement of support calling on Indian authorities to protect mosques, investigate their destruction, and ensure due process for affected communities.
          </p>
          <div className="mt-3">
            <form data-petition-form hidden className="max-w-3xl rounded-sm border border-rule bg-paper-soft p-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block font-semibold text-ink">
                  Full name
                  <input name="name" autoComplete="name" required maxLength={80} className="mt-1 block w-full rounded-sm border border-rule bg-paper p-3" />
                </label>
                <label className="block font-semibold text-ink">
                  Email (optional)
                  <input name="email" type="email" autoComplete="email" maxLength={254} className="mt-1 block w-full rounded-sm border border-rule bg-paper p-3" />
                </label>
                <label className="block font-semibold text-ink">
                  Country (required)
                  <input name="country" autoComplete="country-name" required maxLength={80} className="mt-1 block w-full rounded-sm border border-rule bg-paper p-3" />
                </label>
                <label className="block font-semibold text-ink">
                  City (optional)
                  <input name="city" autoComplete="address-level2" maxLength={80} className="mt-1 block w-full rounded-sm border border-rule bg-paper p-3" />
                </label>
              </div>
              <p className="mt-3 text-sm text-ink-muted">Only the supporter count is displayed. Your name, email, country, and city stay private.</p>
              <button type="submit" data-petition-sign className="mt-3 rounded-sm bg-tile px-4 py-2 font-semibold text-paper">Add my name</button>
            </form>
            <a data-petition-fallback href="/voice" className="font-semibold text-tile underline underline-offset-4">Register your voice</a>
            <p data-petition-status role="status" className="mt-2 text-sm text-paper-edge" />
          </div>
          <p className="mt-2 max-w-3xl text-paper-edge">
            Edit this statement and share it with your community or send it to a representative.
          </p>
          <label htmlFor="voice-statement" className="mt-4 block font-semibold text-paper">Your statement</label>
          <textarea
            id="voice-statement"
            rows={4}
            maxLength={2000}
            className="mt-2 block w-full max-w-3xl rounded-sm border border-rule bg-paper-soft p-3 text-ink"
            defaultValue="I oppose the demolition and destruction of mosques in India. I urge Indian authorities to protect places of worship, investigate reported demolitions transparently, and ensure due process and meaningful consultation with affected communities."
          />
          <div className="mt-3 flex flex-wrap gap-3">
            <button type="button" data-voice-copy hidden className="rounded-sm border border-rule bg-paper px-4 py-2 font-semibold text-tile">Copy statement</button>
            <button type="button" data-voice-share hidden className="rounded-sm border border-rule bg-paper px-4 py-2 font-semibold text-tile">Share statement</button>
            <a href="https://wa.me/" data-voice-social="whatsapp" target="_blank" rel="noopener noreferrer" hidden className="rounded-sm border border-rule bg-paper px-4 py-2 font-semibold text-tile">Share on WhatsApp</a>
            <a href="https://x.com/intent/tweet" data-voice-social="x" target="_blank" rel="noopener noreferrer" hidden className="rounded-sm border border-rule bg-paper px-4 py-2 font-semibold text-tile">Share on X</a>
            <a href="mailto:?subject=Protect%20mosques%20in%20India" data-voice-email className="rounded-sm border border-rule bg-paper px-4 py-2 font-semibold text-tile">Open email draft</a>
          </div>
          <p className="mt-3 text-sm text-paper-edge">Sharing or copying includes a link back to this page.</p>
          <textarea data-voice-copy-fallback aria-label="Statement and link to copy" readOnly hidden rows={4} className="mt-2 w-full max-w-3xl rounded-sm border border-rule bg-paper-soft p-3 text-ink" />
          <p data-voice-status role="status" className="text-sm text-paper-edge" />
        </section>
        <Script src="/raise-voice.js" strategy="afterInteractive" />

        <section id="report-a-case" aria-labelledby="report-heading" className="mt-8 scroll-mt-4 rounded-sm border border-paper-edge bg-paper-soft p-5 sm:p-7">
          <h2 id="report-heading" className="font-display text-3xl">Report a mosque case</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-ink">
            <li>Include the mosque’s name, locality, city, and state.</li>
            <li>Describe what happened and when, including any notices or court orders.</li>
            <li>Provide a link to a photo, news report, or court document if available.</li>
          </ul>
          <a data-report-form href="/submit" className="mt-5 inline-block rounded-sm bg-ink px-5 py-3 font-semibold text-paper hover:bg-ink-soft">Open the form</a>
        </section>

        <figure id="world-heatmap" className="mt-8 scroll-mt-4 overflow-hidden rounded-sm border border-rule bg-paper">
          <div className="px-5 pt-5 sm:px-7">
            <h2 id="map-heading" className="font-display text-2xl">World heatmap</h2>
            <p className="mt-2 max-w-3xl text-sm text-ink-muted">
              Hover or focus to see the archive’s destruction and conversion counts. Select a highlighted country to browse its records. Coverage varies by country and period.
            </p>
          </div>
          <div data-country-map className="relative mt-4">
            <svg
              viewBox="0 0 360 142"
              aria-labelledby="map-heading"
              className="block h-auto w-full bg-paper-soft"
            >
              {worldCountryPaths.map(({ code, name, path }) => {
                const incidents = incidentsByCountry.get(code);
                const count = incidents?.length ?? 0;
                const countryName = incidents?.[0].country ?? name;
                const conversions = conversionsByCountry.get(countryName)?.length ?? 0;
                const conversionLabel = conversions
                  ? ` · ${conversions} conversion ${conversions === 1 ? "record" : "records"}`
                  : "";
                const label = `${countryName} · ${count} destruction ${count === 1 ? "case" : "cases"} in the archive${conversionLabel}`;
                const destination = incidents
                  ? countryAnchor(code)
                  : conversions ? conversionCountryAnchor(countryName) : undefined;
                const fill = heatScale[count >= 6 ? 2 : Math.min(count + conversions, 1)].color;
                const shape = (
                  <path
                    d={path}
                    fill={fill}
                    fillRule="evenodd"
                    stroke="var(--paper)"
                    strokeWidth="0.32"
                    className={destination ? "group-hover:stroke-ink group-focus-visible:stroke-ink" : undefined}
                    data-country-label={label}
                    aria-hidden="true"
                  />
                );

                return destination ? (
                  <a
                    key={code}
                    href={`#${destination}`}
                    aria-label={label}
                    className="group"
                  >
                    {shape}
                  </a>
                ) : (
                  <g key={code}>{shape}</g>
                );
              })}
            </svg>
            <div
              data-country-tooltip
              aria-hidden="true"
              hidden
              className="pointer-events-none absolute z-10 max-w-[calc(100%-1rem)] rounded-sm bg-ink px-3 py-2 text-sm font-semibold text-paper shadow-md"
            />
          </div>
          <Script src="/country-map-tooltip.js" strategy="afterInteractive" />
          <figcaption className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-xs text-ink-muted sm:px-7">
            <ul aria-label="Heatmap legend" className="flex flex-wrap gap-x-4 gap-y-2">
              {heatScale.map(({ label, color }) => (
                <li key={label} className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="h-3 w-3 rounded-sm border border-rule" style={{ backgroundColor: color }} />
                  {label}
                </li>
              ))}
            </ul>
            <a href="https://www.naturalearthdata.com/downloads/110m-cultural-vectors/110m-admin-0-countries/" className="underline underline-offset-2">
              Map boundaries by Natural Earth
            </a>
          </figcaption>
        </figure>

        <section aria-labelledby="recent-destruction" className="mt-10">
          <h2 id="recent-destruction" className="font-display text-3xl">Latest destruction cases by incident date</h2>
          <ul className="mt-4 grid gap-2">
            {incidentsByDate.slice(0, 6).map((incident) => (
              <li key={incident.id}>
                <a href={`#incident-${incident.id}`} className="font-semibold text-tile underline underline-offset-4">
                  {incident.title}
                </a>
                <span className="ml-2 text-sm text-ink-muted">
                  · {incident.country} · <time dateTime={incident.date}>{incidentDateLabel(incident)}</time>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="country-heading" className="mt-10">
          <h2 id="country-heading" className="font-display text-3xl">Destruction cases by country</h2>
          <nav aria-label="Jump to a country" className="mt-4">
            <ul className="flex flex-wrap gap-2">
              {countries.map(([code, incidents]) => (
                <li key={code}>
                  <a
                    href={`#${countryAnchor(code)}`}
                    className="inline-flex items-center gap-2 rounded-sm border border-rule bg-paper px-3 py-2 text-sm hover:border-tile"
                  >
                    {incidents[0].country}
                    <span className="font-semibold text-tile">({incidents.length})</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-7 grid gap-7">
            {countries.map(([code, incidents]) => (
              <section key={code} id={countryAnchor(code)} tabIndex={-1} aria-labelledby={`heading-${code}`} className="scroll-mt-4">
                <h3 id={`heading-${code}`} className="mb-3 flex flex-wrap items-baseline gap-x-3 border-b border-rule pb-2 font-display text-2xl">
                  {incidents[0].country}
                  <span className="font-sans text-xs font-semibold tracking-normal text-ink-muted">{countLabel(incidents.length)}</span>
                </h3>
                <DestructionActorAnalysis incidents={incidents} />
                {code === "IND" && (
                  <a href="#india-directory" className="mb-3 inline-block text-sm font-semibold text-tile underline underline-offset-4">
                    Browse the India masjid directory
                  </a>
                )}
                {code === "PSX" && (
                  <aside aria-labelledby="gaza-mosque-damage" className="mb-3 rounded-sm border border-rule bg-paper-soft p-5">
                    <h4 id="gaza-mosque-damage" className="font-serif text-xl font-semibold">Reported mosque destruction in Gaza</h4>
                    <p className="mt-2 max-w-3xl font-serif text-ink-muted">
                      Gaza’s Ministry of Awqaf reported that Israeli military operations had completely destroyed
                      <strong className="text-ink"> 1,076 mosques</strong> and partially damaged
                      <strong className="text-ink"> 166</strong>, out of 1,275 mosques in the Gaza Strip.
                      Reporting date: November 25, 2026. These figures cover the Gaza Strip. The heatmap total counts the individual cases listed below.
                    </p>
                    <a href="https://alquds.com/en/posts/278358-despite-the-destruction-of-mosques-and-the-targeting-of-scholars-how-has-gaza" className="mt-3 inline-block text-sm font-semibold text-tile underline underline-offset-4">
                      Al-Quds reporting on the ministry figures
                    </a>
                  </aside>
                )}
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {incidents.map((incident) => (
                    <li key={incident.id}><IncidentCard incident={incident} /></li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <MasjidConversions />
        <IndiaMasjidDisputes />
        <IndiaMasjidDirectory />
      </div>
      <HeritagePreview />
      <NewsGrid />
      <WhatWeDocument />
      <Faq />
    </>
  );
}
