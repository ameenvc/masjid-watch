export const IMG = {
  delhi: "/images/hero.jpg",
  marble: "/images/marble.jpg",
  courtyard: "/images/courtyard.jpg",
  jali: "/images/jali.jpg",
  kerala: "/images/kerala.jpg",
  deccan: "/images/deccan.jpg",
  ruins: "/images/ruins.jpg",
};

export function rec(item) {
  const nameHi = item.nameHi || item.name;
  const cityHi = item.cityHi || item.city;
  const district = item.district || item.city;
  const districtHi = item.districtHi || cityHi;
  const stateHi = item.stateHi || item.state;
  return {
    id: item.id,
    slug: item.slug,
    nameEn: item.name,
    nameHi,
    cityEn: item.city,
    cityHi,
    districtEn: district,
    districtHi,
    stateEn: item.state,
    stateHi,
    stateCode: item.code,
    status: item.status,
    yearBuilt: item.yearBuilt || "—",
    yearEvent: item.yearEvent || "—",
    summaryEn: item.summary,
    summaryHi: item.summaryHi || item.summary,
    storyEn: item.history,
    storyHi: item.historyHi || item.history,
    historyEn: item.history,
    historyHi: item.historyHi || item.history,
    issuesEn: item.issues || "",
    issuesHi: item.issuesHi || item.issues || "",
    sourceNoteEn: item.source,
    sourceNoteHi: item.sourceHi || item.source,
    image: item.image,
    images: item.images || [item.image],
    lat: item.lat,
    lng: item.lng,
    featured: Boolean(item.featured),
    dummy: Boolean(item.dummy),
    submitted: false,
  };
}
