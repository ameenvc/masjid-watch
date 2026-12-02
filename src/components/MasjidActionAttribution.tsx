type AttributionSource = { label: string; url: string };

export type ActionAttribution = {
  name: string;
  note?: string;
  sources?: readonly AttributionSource[];
};

export function MasjidActionAttribution({ attribution, source }: {
  attribution: ActionAttribution;
  source: AttributionSource;
}) {
  const sources = attribution.sources ?? [source];

  return (
    <div className="mt-3 max-w-3xl border-l-2 border-tile/40 pl-3 text-sm text-ink-muted">
      <p>
        <strong className="text-ink">Reported actor</strong>
        {" · "}{attribution.name}
      </p>
      {attribution.note && <p className="mt-1">{attribution.note}</p>}
      <ul aria-label="Attribution sources" className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
        {sources.map(({ label, url }) => (
          <li key={url}><a href={url} className="text-tile underline underline-offset-4">{label}</a></li>
        ))}
      </ul>
    </div>
  );
}
