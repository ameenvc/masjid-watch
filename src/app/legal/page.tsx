export const metadata = {
  title: "Legal & method",
  description: "Disclaimer, dummy data policy, and how to treat records on Masjid Watch.",
};

export default function LegalPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">Notice</p>
      <h1 className="mt-2 font-display text-5xl leading-none">Legal & method.</h1>
      <div className="mt-8 space-y-6 font-serif text-lg leading-8 text-ink-soft">
        <p>
          Masjid Watch is an independent documentation website. It is not affiliated with the
          Government of India, any state government, any waqf board, or any political party. Nothing
          on this site is legal advice.
        </p>
        <p>
          Historical entries such as the 1992 demolition of Babri Masjid summarise widely published
          public record. Heritage essays summarise commonly published architectural and political
          history. They are not original archaeological reports.
        </p>
        <p>
          Many registry rows in this edition are illustrative dummy files, marked as such. They exist
          so the website can be used, searched, and designed. Do not copy a dummy status into a news
          report, a petition, or a court filing.
        </p>
        <p>
          Community submissions in this prototype are stored in the visitor&apos;s browser only. They
          are not reviewed by an editor. Treat them as unverified until a source is attached and
          checked.
        </p>
        <p>
          If you believe a record is wrong, write to record@masjidindia.org with the file id and the
          correction.
        </p>
      </div>
    </div>
  );
}
