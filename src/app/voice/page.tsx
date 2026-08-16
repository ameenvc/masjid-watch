import { VoiceForm } from "@/components/VoiceForm";

export const metadata = {
  title: "Register your voice",
  description:
    "Add your name to the public roll for this archive — a site-wide vote for memory, not a comment on one mosque.",
};

export default function VoicePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
        Site-wide petition
      </p>
      <h1 className="mt-2 font-display text-5xl leading-tight">Register your voice.</h1>
      <p className="mt-4 max-w-2xl font-serif text-lg leading-8 text-ink-muted">
        This is not a comment on one masjid. It is a count of people who want this public record to
        exist — of what was demolished, what is under notice, and what still stands. We ask for a
        name and email. Phone and a note are optional. Email and phone stay off the public page.
      </p>
      <div className="mt-10">
        <VoiceForm />
      </div>
    </div>
  );
}
