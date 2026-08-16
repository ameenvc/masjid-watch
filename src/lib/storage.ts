import type { MasjidRecord, SubmissionInput } from "@/lib/types";

const KEY = "masjid-india-submissions-v1";

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 60);
}

export function readSubmissions(): MasjidRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as MasjidRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSubmission(input: SubmissionInput): MasjidRecord {
  const existing = readSubmissions();
  const id = `MI-S${String(existing.length + 1).padStart(3, "0")}`;
  const baseSlug = slugify(input.name) || "community-masjid";
  const slug = `${baseSlug}-${id.toLowerCase()}`;
  const record: MasjidRecord = {
    id,
    slug,
    name: { en: input.name, hi: input.name },
    city: { en: input.city, hi: input.city },
    district: { en: input.district || input.city, hi: input.district || input.city },
    state: { en: input.state, hi: input.state },
    stateCode: input.state.slice(0, 2).toUpperCase(),
    status: input.status,
    yearBuilt: input.yearBuilt || "—",
    yearEvent: new Date().getFullYear().toString(),
    summary: { en: input.summary, hi: input.summary },
    story: {
      en: `${input.summary}\n\nSubmitted by ${input.submitterName}. Source: ${input.sourceUrl || "not provided"}.`,
      hi: `${input.summary}\n\nप्रस्तुतकर्ता: ${input.submitterName}। स्रोत: ${input.sourceUrl || "नहीं दिया"}।`,
    },
    sourceNote: {
      en: input.sourceUrl
        ? `Community submission. Source given: ${input.sourceUrl}`
        : "Community submission. No source URL given — treat as unverified.",
      hi: input.sourceUrl
        ? `सामुदायिक प्रविष्टि। स्रोत: ${input.sourceUrl}`
        : "सामुदायिक प्रविष्टि। स्रोत नहीं — असत्यापित मानें।",
    },
    image: "/images/courtyard.jpg",
    lat: 22.97,
    lng: 78.65,
    dummy: false,
    submitted: true,
  };
  window.localStorage.setItem(KEY, JSON.stringify([record, ...existing]));
  return record;
}
