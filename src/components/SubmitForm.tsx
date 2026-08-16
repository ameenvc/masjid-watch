"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/context/LanguageContext";
import { INDIAN_STATES, statusLabel } from "@/lib/status";
import { submitMasjid } from "@/lib/api";
import type { RecordStatus } from "@/lib/types";
import { LuCircleCheck } from "react-icons/lu";

const statuses: RecordStatus[] = [
  "at-risk",
  "notice-issued",
  "legal-dispute",
  "demolition-underway",
  "demolished",
  "court-stay",
  "heritage",
];

export function SubmitForm() {
  const { lang } = useLang();
  const router = useRouter();
  const [error, setError] = useState("");
  const [doneSlug, setDoneSlug] = useState<string | null>(null);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const city = String(data.get("city") || "").trim();
    const state = String(data.get("state") || "").trim();
    const summary = String(data.get("summary") || "").trim();
    const submitterName = String(data.get("submitterName") || "").trim();
    const submitterEmail = String(data.get("submitterEmail") || "").trim();
    const status = String(data.get("status") || "at-risk") as RecordStatus;

    if (!name || !city || !state || !summary || !submitterName || !submitterEmail) {
      setError(lang === "en" ? "Please fill every required field." : "कृपया सभी आवश्यक फ़ील्ड भरें।");
      return;
    }

    try {
      const record = await submitMasjid({
        name,
        city,
        district: String(data.get("district") || city),
        state,
        status,
        yearBuilt: String(data.get("yearBuilt") || ""),
        summary,
        sourceUrl: String(data.get("sourceUrl") || ""),
        submitterName,
        submitterEmail,
      });
      setDoneSlug(record.slug);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submit failed");
    }
  };

  if (doneSlug) {
    return (
      <div className="rounded-sm border border-rule bg-paper-soft p-8">
        <LuCircleCheck className="h-10 w-10 text-ok" aria-hidden />
        <h2 className="mt-4 font-display text-3xl">
          {lang === "en" ? "The file is on the desk." : "फ़ाइल डेस्क पर है।"}
        </h2>
        <p className="mt-3 font-serif text-lg text-ink-muted">
          {lang === "en"
            ? "This prototype stored the record in your browser. It now appears in the registry as a community file."
            : "इस प्रोटोटाइप ने प्रविष्टि आपके ब्राउज़र में रखी। यह अब पंजी में सामुदायिक फ़ाइल के रूप में दिखेगी।"}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => router.push(`/registry/${doneSlug}`)}
            className="rounded-sm bg-ink px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-paper"
          >
            {lang === "en" ? "Open the record" : "प्रविष्टि खोलें"}
          </button>
          <button
            type="button"
            onClick={() => router.push("/registry")}
            className="rounded-sm border border-rule-strong px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.16em]"
          >
            {lang === "en" ? "Back to registry" : "पंजी पर लौटें"}
          </button>
        </div>
      </div>
    );
  }

  const field = "w-full rounded-sm border border-rule-strong bg-paper px-3 py-3";

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-ink">
            {lang === "en" ? "Masjid name" : "मस्जिद का नाम"} *
          </span>
          <input name="name" required className={`${field} mt-2`} />
        </label>
        <label className="block">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-ink">
            {lang === "en" ? "City / town" : "शहर / कस्बा"} *
          </span>
          <input name="city" required className={`${field} mt-2`} />
        </label>
        <label className="block">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-ink">
            {lang === "en" ? "District" : "ज़िला"}
          </span>
          <input name="district" className={`${field} mt-2`} />
        </label>
        <label className="block">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-ink">
            {lang === "en" ? "State" : "राज्य"} *
          </span>
          <select name="state" required defaultValue="" className={`${field} mt-2`}>
            <option value="" disabled>
              {lang === "en" ? "Select" : "चुनें"}
            </option>
            {INDIAN_STATES.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-ink">
            {lang === "en" ? "Status" : "स्थिति"} *
          </span>
          <select name="status" defaultValue="notice-issued" className={`${field} mt-2`}>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {statusLabel[status][lang]}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-ink">
            {lang === "en" ? "Year built, if known" : "निर्माण वर्ष, यदि ज्ञात"}
          </span>
          <input name="yearBuilt" placeholder="c. 1890" className={`${field} mt-2`} />
        </label>
      </div>

      <label className="block">
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-ink">
          {lang === "en" ? "What is happening" : "क्या हो रहा है"} *
        </span>
        <textarea name="summary" required rows={5} className={`${field} mt-2`} />
      </label>

      <label className="block">
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-ink">
          {lang === "en" ? "Source URL or citation" : "स्रोत यूआरएल या उद्धरण"}
        </span>
        <input
          name="sourceUrl"
          placeholder="https://..."
          className={`${field} mt-2`}
        />
      </label>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-ink">
            {lang === "en" ? "Your name" : "आपका नाम"} *
          </span>
          <input name="submitterName" required className={`${field} mt-2`} />
        </label>
        <label className="block">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-ink">
            {lang === "en" ? "Your email" : "आपका ईमेल"} *
          </span>
          <input name="submitterEmail" type="email" required className={`${field} mt-2`} />
        </label>
      </div>

      {error ? <p className="text-sm text-danger">{error}</p> : null}

      <button
        type="submit"
        className="rounded-sm bg-gold px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-ink"
      >
        {lang === "en" ? "File the record" : "प्रविष्टि दर्ज करें"}
      </button>
    </form>
  );
}
