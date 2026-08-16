import Link from "next/link";
import { principles } from "@/data/faq";

export const metadata = {
  title: "About",
  description: "What Masjid India is, how records are kept, and how to write to the archive.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">The archive</p>
      <h1 className="mt-2 font-display text-5xl leading-none">About Masjid India.</h1>
      <div className="mt-8 space-y-6 font-serif text-lg leading-8 text-ink-soft">
        <p>
          Masjid India is an independent civic archive. It keeps a public record of masjids in India
          that have been demolished, are under notice, are at risk, sit under a court stay, or still
          stand as heritage. It also publishes stories of ancient mosques — how they were built, who
          prayed in them, and why the architecture matters.
        </p>
        <p>
          The site is modelled on a newspaper desk, not a ministry. It is not a government portal, not
          a waqf board, and not a political party. A record here is a starting file, not a court
          finding.
        </p>
        <p>
          This first edition ships with a mix of historical public records and clearly marked dummy
          files so the desk can be designed, searched, and submitted to. A later edition should
          require two independent sources and a document scan before a row is unmarked.
        </p>
      </div>

      <section id="method" className="mt-14 scroll-mt-24">
        <h2 className="font-display text-3xl">How we record</h2>
        <ol className="mt-6 divide-y divide-rule border-y border-rule">
          {principles.map((item) => (
            <li key={item.n} className="py-5">
              <p className="font-display text-gold">{item.n}</p>
              <h3 className="mt-1 font-display text-2xl">{item.title.en}</h3>
              <p className="mt-2 font-serif text-ink-muted">{item.body.en}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14">
        <h2 className="font-display text-3xl">Write to us</h2>
        <p className="mt-4 font-serif text-lg text-ink-muted">
          Corrections, documents, and heritage essays:{" "}
          <a className="text-gold-ink" href="mailto:record@masjidindia.org">
            record@masjidindia.org
          </a>
          . Or use the{" "}
          <Link href="/submit" className="text-gold-ink">
            submit form
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
