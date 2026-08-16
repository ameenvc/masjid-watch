import { Suspense } from "react";
import { RegistryExplorer } from "@/components/RegistryExplorer";

export const metadata = {
  title: "Registry",
  description: "All masjid records — demolished, under notice, at risk, under stay, and standing.",
};

export default function RegistryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">Ledger</p>
      <h1 className="mt-2 font-display text-5xl leading-tight sm:text-6xl">The registry.</h1>
      <p className="mt-4 max-w-2xl font-serif text-lg text-ink-muted">
        Search every file in the Postgres ledger. Dummy rows are marked. Community submissions appear
        at the top after they are filed.
      </p>
      <p className="mt-3 max-w-2xl font-serif text-sm text-ink-muted">
        Each card has two readings: <em>present</em> (what the building is now) and{" "}
        <em>outlook</em> (how much pressure is on it). A demolished mosque is a closed record, not a
        hotter bar.
      </p>
      <div className="mt-8">
        <Suspense fallback={<p className="font-serif text-ink-muted">Opening the ledger…</p>}>
          <RegistryExplorer />
        </Suspense>
      </div>
    </div>
  );
}
