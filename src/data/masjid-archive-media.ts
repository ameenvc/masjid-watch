import photoMap from "../../server/src/db/photo-map.json";

export type MasjidPhoto = {
  src: string;
  caption: string;
  sourceUrl: string;
  credit?: string;
  license?: { label: string; url: string };
};

const incidentPhotos: Record<string, MasjidPhoto> = {
  "shahi-masjid-saidabad": {
    src: "/images/masjid-archive/shahi-masjid-saidabad.webp",
    caption: "Video stills showing the January 2023 partial demolition of Shahi Masjid in Saidabad, Prayagraj",
    sourceUrl: "https://www.thequint.com/news/webqoof/mosque-demolished-saidabad-prayagraj-pakistan-flag-fact-check",
    credit: "Published by The Quint’s WebQoof",
  },
  "akbarabadi-mosque": {
    src: "/images/masjid-archive/akbarabadi-mosque.jpg",
    caption: "Akbarabadi Mosque is marked in blue in this annotated 1858 view from Jama Masjid, Delhi",
    sourceUrl: "https://www.heritagetimes.in/indian-mutiny-and-akbarabadi-mosque",
    credit: "Historical photograph attributed to Felice Beato, annotated image published by Heritage Times",
  },
  "gareeb-nawaz-masjid": {
    src: "/images/masjid-archive/gareeb-nawaz-masjid.jpg",
    caption: "The Gareeb Nawaz Masjid site in Barabanki before and after demolition",
    sourceUrl: "https://www.theguardian.com/world/2021/jun/01/india-mosque-demolition-officials-accused-of-filing-false-report-on-muslim-leaders",
    credit: "Published by The Guardian",
  },
  "mariyam-mosque": {
    src: "/images/masjid-archive/mariyam-mosque.jpg",
    caption: "Damage at the mosque and madrasa demolition site in Banbhoolpura, Haldwani",
    sourceUrl: "https://www.livelaw.in/high-court/uttarakhand-high-court/uttarakhand-high-court-banbhoolpura-haldwani-violence-demolition-madrasa-mosque-may-8-notice-govt-249582",
    credit: "Published by LiveLaw",
  },
  "prabhas-patan-mosques": {
    src: "/images/masjid-archive/prabhas-patan-mosques.jpg",
    caption: "Excavators and rubble during the wider Prabhas Patan demolition operation in Gujarat",
    sourceUrl: "https://www.hindustantimes.com/india-news/nine-shrines-demolished-during-anti-encroachment-drive-in-gujarat-101727549150666.html",
    credit: "Published by Hindustan Times",
  },
  "takiya-masjid-ujjain": {
    src: "/images/masjid-archive/takiya-masjid-ujjain.jpg",
    caption: "Takiya Masjid during demolition in Ujjain on January 11, 2025",
    sourceUrl: "https://www.amarujala.com/photo-gallery/madhya-pradesh/ujjain/ujjain-mahakal-lok-expansion-jcb-bulldozer-action-on-nizamuddin-colony-257-houses-takiya-masjid-2025-01-11",
    credit: "Amar Ujala",
  },
  "raza-e-mustafa-masjid": {
    src: "/images/masjid-archive/raza-e-mustafa-masjid.jpg",
    caption: "Demolition work at Raza-e-Mustafa Masjid in Chandausi, Sambhal",
    sourceUrl: "https://www.hindustantimes.com/cities/lucknow-news/mosque-razed-in-sambhal-over-illegal-construction-101750775074733.html",
    credit: "Published by Hindustan Times",
  },
  "mubarakpur-mosque-sambhal": {
    src: "/images/masjid-archive/mubarakpur-mosque-sambhal.jpg",
    caption: "A crane at the mosque minaret during the Mubarakpur demolition operation in Sambhal",
    sourceUrl: "https://maktoobmedia.com/post?id=115282&slug=bulldozer-drive-in-sambhal-demolishes-mosque-eidgah-imambara",
    credit: "Published by Maktoob Media",
  },
  "juna-kandla-mosque": {
    src: "/images/masjid-archive/juna-kandla-mosque.jpg",
    caption: "Nighttime demolition work at Juna Kandla Mosque in Kutch",
    sourceUrl: "https://maktoobmedia.com/post?id=115837&slug=30-structures-including-mosques-houses-demolished-in-gujarats-kutch-residents-allege-no-notice",
    credit: "Published by Maktoob Media",
  },
  "azgaib-shaheed-mosque-varanasi": {
    src: "/images/masjid-archive/azgaib-shaheed-mosque-varanasi.jpg",
    caption: "Overnight demolition at the Azgaib Shaheed shrine and mosque site near Kashi railway station",
    sourceUrl: "https://sanmarg.in/up-news-hindi/bulldozers-demolished-200-year-old-shrine-and-mosque-in-kashi",
    credit: "Published by Sanmarg",
  },
  "raya-buzurg-mosque": {
    src: "/images/masjid-archive/raya-buzurg-mosque.jpg",
    caption: "Demolition debris in NDTV’s coverage of the Raya Buzurg operation in Sambhal",
    sourceUrl: "https://www.ndtv.com/india-news/in-uttar-pradesh-sambhal-crackdown-illegal-religious-structures-razed-power-theft-plugged-10327027",
    credit: "Published by NDTV",
  },
  "akhoondji-masjid": {
    src: "/images/masjid-archive/akhoondji-masjid.jpg",
    caption: "Barricades and rubble at the Akhoondji Masjid demolition site in Mehrauli, Delhi",
    sourceUrl: "https://indianexpress.com/article/cities/delhi/explain-600-year-old-mosque-razed-hc-dda-9139550/",
    credit: "Published by The Indian Express",
  },
  "madni-masjid": {
    src: "/images/masjid-archive/madni-masjid.jpg",
    caption: "Demolition work at Madni Masjid in Kushinagar",
    sourceUrl: "https://indianexpress.com/article/india/sc-contempt-notice-to-up-govt-demolition-9840648/",
    credit: "ANI, published by The Indian Express",
  },
  "bogeenadi-muslim-camp-mosque": {
    src: "/images/masjid-archive/bogeenadi-muslim-camp-mosque.jpg",
    caption: "Demolition work during the Bogeenadi Muslim Camp eviction drive in Lakhimpur, Assam",
    sourceUrl: "https://maktoobmedia.com/post?id=116969&slug=ghost-of-83-haunts-victims-of-latest-demolitions-in-assams-lakhimpur",
    credit: "Published by Maktoob Media",
  },
  "pipariya-mosque": {
    src: "/images/masjid-archive/pipariya-mosque.jpg",
    caption: "A man holds up a document in Maktoob’s report on the Pipariya mosque demolition",
    sourceUrl: "https://www.maktoobmedia.com/post?id=112798&slug=mosque-demolished-in-ups-bareilly-village-despite-pending-hc-hearing",
    credit: "Published by Maktoob Media",
  },
  "mustafa-qadri-mosque": {
    src: "/images/masjid-archive/mustafa-qadri-mosque.jpg",
    caption: "Overnight demolition work at Mustafa Qadri Mosque in Kaserwa, Sambhal",
    sourceUrl: "https://www.abplive.com/states/up-uk/sambhal-bulldozer-ran-again-at-mustafa-qadri-mosque-remaining-part-demolished-ann-3150335",
    credit: "Published by ABP Live",
  },
  "mohamadi-masjid": {
    src: "/images/masjid-archive/mohamadi-masjid.jpg",
    caption: "Mohamadi Masjid demolition in Kutch, Gujarat",
    sourceUrl: "https://indianexpress.com/article/cities/ahmedabad/notice-reply-masjid-demolition-in-3-4-days-high-court-seeks-kutch-collectors-response-10920657/",
    credit: "Published by The Indian Express",
  },
  "al-khair-islamic-society-edinburg": {
    src: "/images/masjid-archive/al-khair-islamic-society-edinburg.jpg",
    caption: "Al Khair Islamic Society during the December 1, 2026 fire in Edinburg, Texas",
    sourceUrl: "https://texasmuslim.org/research/rio-grande-valley-mosque-fires-edinburg-weslaco",
    credit: "KVEO viewer footage, published by Texas Muslim",
  },
  "noori-jama-masjid-lalauli": {
    src: "/images/masjid-archive/noori-jama-masjid-lalauli.jpg",
    caption: "Noori Jama Masjid in Lalauli, Fatehpur, during the partial demolition operation",
    sourceUrl: "https://maktoobmedia.com/post?id=95900&slug=up-authorities-demolish-significant-part-of-180-year-old-noori-masjid",
    credit: "Published by Maktoob Media",
  },
  "noorani-masjid-jaipur": {
    src: "/images/masjid-archive/noorani-masjid-jaipur.jpg",
    caption: "Noorani Masjid in Jaipur before demolition",
    sourceUrl: "https://maktoobmedia.com/post?id=115664&slug=heavy-police-presence-internet-curbs-as-45-year-old-mosque-demolished-in-jaipur",
    credit: "Published by Maktoob Media",
  },
  "alamganj-rangamati-mosque": {
    src: "/images/masjid-archive/alamganj-rangamati-mosque.jpg",
    caption: "Rangamati Moti Masjid after demolition in Alomganj, Dhubri",
    sourceUrl: "https://foej.in/photo-story-plight-of-hundreds-of-bengali-speaking-muslim-families-following-the-eviction-drives-in-assam/",
    credit: "Published by FoEJ Media",
  },
  "mussoorie-funeral-prayer-site": {
    src: "/images/masjid-archive/mussoorie-funeral-prayer-site.webp",
    caption: "The Mussoorie funeral prayer site and the rubble after demolition",
    sourceUrl: "https://uttarakhandnews.com/uttarakhand-news/illegal-mosque-built-near-uttarakhand-cemetery-administration-demolished-waqf-property-after-notice-not-even-waqf-property/2026/08/01/",
    credit: "Published by Uttarakhand News",
  },
  "saharanpur-collectorate-mosque": {
    src: "/images/masjid-archive/saharanpur-collectorate-mosque.jpg",
    caption: "Excavators at the Saharanpur collectorate mosque demolition on September 5, 2026",
    sourceUrl: "https://maktoobmedia.com/post?id=116364&slug=outrage-after-150-year-old-saharanpur-mosque-demolished-at-5-am-opposition-calls-it-attack-on-constitution-religious-freedom",
    credit: "Published by Maktoob Media",
  },
  "shahi-masjid-ujjain": {
    src: "/images/masjid-archive/shahi-masjid-ujjain.jpg",
    caption: "Shahi Masjid at Chhatri Chowk in Ujjain",
    sourceUrl: "https://foej.in/mp-mosque-demolitions-notices-2026/",
    credit: "Published by FoEJ Media",
  },
  "madina-masjid-shalimar-bagh": {
    src: "/images/masjid-archive/madina-masjid-shalimar-bagh.jpg",
    caption: "Damage after the demolition drive at Madina Masjid and adjoining buildings in Shalimar Bagh, Delhi",
    sourceUrl: "https://maktoobmedia.com/post?id=116517&slug=parts-of-mosque-adjoining-homes-demolished-overnight-in-delhis-shalimar-bagh-amid-heavy-police-deployment",
    credit: "Published by Maktoob Media",
  },
  "masjid-qalandari-ujjain": {
    src: "/images/masjid-archive/masjid-qalandari-ujjain.webp",
    caption: "Demolition work near Madhav Nagar station, Ujjain, during the operation that razed Masjid Qalandari",
    sourceUrl: "https://foej.in/ujjain-mosque-demolition-simhastha-2028/",
    credit: "Published by FoEJ Media",
  },
  "karim-mosque": {
    src: "/images/masjid-archive/karim-mosque.jpg",
    caption: "Demolition work at Karim Mosque in Sambhal on November 12, 2026",
    sourceUrl: "https://www.indiatoday.in/india/story/uttar-pradesh-sambhal-mosque-demolition-mosque-missing-waqf-board-permission-3037729-2026-11-12",
    credit: "India Today",
  },
  "babri-masjid": {
    src: "/images/masjid-archive/babri-masjid.jpg",
    caption: "Babri Masjid before its demolition",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Babri_Masjid.jpg",
    credit: "Samuel Bourne · Resized",
    license: { label: "Public domain", url: "https://creativecommons.org/publicdomain/mark/1.0/" },
  },
  "ferhadija-mosque": {
    src: "/images/masjid-archive/ferhadija-mosque.jpg",
    caption: "Ferhadija Mosque in Banja Luka, 1912",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Ferhadija,_Banja_Luka_1912.jpg",
    credit: "Archives de la Planète · Resized",
    license: { label: "Public domain", url: "https://creativecommons.org/publicdomain/mark/1.0/" },
  },
  "great-omari-mosque": {
    src: "/images/masjid-archive/great-omari-mosque.jpg",
    caption: "Great Omari Mosque in Gaza City, 2015",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:المسجد_العمري_الكبير_في_مدينة_غزة.jpg",
    credit: "Alaa El halaby · Resized",
    license: { label: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
  "al-nouri-mosque": {
    src: "/images/masjid-archive/al-nouri-mosque.jpg",
    caption: "Al-Nouri Mosque and its leaning minaret, c. 1982",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Fonds_André_Raymond_(1925-2011)_-_Irak_-_Mossoul_-_Grande_Mosquée_(MédiHAL_4773130).jpg",
    credit: "André Raymond / Phonothèque de la MMSH · Resized",
    license: { label: "Licence Ouverte 2.0", url: "https://www.etalab.gouv.fr/licence-ouverte-open-licence" },
  },
};

const ambiguousPhotoSlugs = new Set([
  "bhadra-mosque-ahmedabad",
  "jama-masjid-kannauj",
  "jama-masjid-kara",
  "jama-masjid-meerut",
  "jama-masjid-modhera",
  "jama-masjid-pali",
  "jama-masjid-patan-gujarat",
  "jama-masjid-tiruchirappalli",
  "shahi-idgah-mathura",
]);

const registryPhotos = new Map(Object.entries(photoMap));

export function getRegistryPhoto(slug: string, name: string): MasjidPhoto | undefined {
  if (slug === "babri-masjid-ayodhya") return incidentPhotos["babri-masjid"];

  const photo = registryPhotos.get(slug);
  if (!photo?.fetched || !photo.photoSource || ambiguousPhotoSlugs.has(slug)) return undefined;

  const separator = photo.photoSource.indexOf(":");
  if (separator < 0) return undefined;
  const provider = photo.photoSource.slice(0, separator);
  const title = photo.photoSource.slice(separator + 1);
  if (!title || (provider !== "wikipedia" && provider !== "commons")) return undefined;

  const origin = provider === "wikipedia"
    ? "https://en.wikipedia.org/wiki/"
    : "https://commons.wikimedia.org/wiki/File:";

  return {
    src: photo.image,
    caption: name,
    sourceUrl: origin + encodeURIComponent(title.replaceAll(" ", "_")),
  };
}

export function getIncidentPhoto(id: string): MasjidPhoto | undefined {
  return Object.hasOwn(incidentPhotos, id) ? incidentPhotos[id] : undefined;
}
