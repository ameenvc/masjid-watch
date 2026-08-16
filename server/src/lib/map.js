export function mapMasjid(row) {
  if (!row) return null;
  return {
    id: row.id,
    slug: row.slug,
    name: { en: row.name_en, hi: row.name_hi },
    city: { en: row.city_en, hi: row.city_hi },
    district: { en: row.district_en, hi: row.district_hi },
    state: { en: row.state_en, hi: row.state_hi },
    stateCode: row.state_code,
    status: row.status,
    yearBuilt: row.year_built || "—",
    yearEvent: row.year_event || "—",
    summary: { en: row.summary_en, hi: row.summary_hi },
    story: { en: row.story_en, hi: row.story_hi },
    history: { en: row.history_en || row.story_en, hi: row.history_hi || row.story_hi },
    issues: { en: row.issues_en || "", hi: row.issues_hi || "" },
    sourceNote: { en: row.source_note_en || "", hi: row.source_note_hi || "" },
    image: row.image,
    images: row.images || [],
    mapsUrl: row.maps_url || "",
    lat: row.lat,
    lng: row.lng,
    featured: Boolean(row.featured),
    dummy: Boolean(row.dummy),
    submitted: Boolean(row.submitted),
    sourceUrl: row.source_url || "",
  };
}

export function mapHeritage(row) {
  if (!row) return null;
  return {
    id: row.id,
    slug: row.slug,
    title: { en: row.title_en, hi: row.title_hi },
    place: { en: row.place_en, hi: row.place_hi },
    century: { en: row.century_en || "", hi: row.century_hi || "" },
    year: row.year,
    excerpt: { en: row.excerpt_en, hi: row.excerpt_hi },
    body: (row.body_en || []).map((en, i) => ({
      en,
      hi: (row.body_hi || [])[i] || en,
    })),
    image: row.image,
    featured: Boolean(row.featured),
    masjidSlug: row.masjid_slug,
  };
}

export function slugifyName(value) {
  return String(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 70);
}
