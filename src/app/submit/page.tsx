import { SubmitForm } from "@/components/SubmitForm";

export const metadata = {
  title: "Submit a record",
  description: "File information about a masjid that has been demolished or is at risk in India.",
};

export default function SubmitPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">Field desk</p>
      <h1 className="mt-2 font-display text-5xl leading-none">Submit a record.</h1>
      <p className="mt-4 font-serif text-lg leading-8 text-ink-muted">
        Use this form for a masjid that is at risk, under notice, being demolished, already gone, or
        standing as heritage. In this prototype the file is stored in your browser and listed in the
        registry. Give a source if you have one.
      </p>
      <div className="mt-10">
        <SubmitForm />
      </div>
    </div>
  );
}
