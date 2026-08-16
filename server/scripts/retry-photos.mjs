import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { mapsPlaceUrl } from "../src/db/wiki-map.js";
import { researchedMasjids } from "../src/db/records.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, "../../public/images/masjids");
const mapOut = path.resolve(__dirname, "../src/db/photo-map.json");
const photoMap = JSON.parse(fs.readFileSync(mapOut, "utf8"));
const UA = "MasjidIndiaArchive/1.0 (civic heritage documentation; contact: record@masjidindia.org)";

const retries = {
  "shahi-idgah-mathura": ["Shahi Idgah Mathura mosque", "Shahi Eidgah Mathura"],
  "akbarabadi-mosque-delhi": ["Akbarabadi Mosque Delhi"],
  "masjid-akhonji-mehrauli": ["Akhoondji Mosque Mehrauli", "Akhonji Mosque Delhi"],
  "kale-khan-ki-masjid-delhi": ["Kale Khan ka Gumbad Delhi", "Kale Khan Gumbad"],
  "jamia-masjid-tughlaqabad": ["Tughlaqabad mosque", "Jami Masjid Tughlaqabad"],
  "shahi-masjid-shahabad-rajasthan": ["Shahi Jama Masjid Shahabad Baran", "Shahabad Rajasthan mosque"],
  "ukha-mosque-bayana": ["Ukha Masjid Bayana", "Ukha Mosque Bayana"],
  "jama-masjid-bayana": ["Jama Masjid Bayana", "Bayana mosque"],
  "jama-masjid-vijayapura": ["Jama Masjid Bijapur", "Jama Masjid Vijayapura"],
  "asar-mahal-vijayapura": ["Asar Mahal Bijapur", "Asar Mahal Vijayapura"],
  "odathil-palli-thalassery": ["Odathil Palli Thalassery", "Odathil Mosque"],
  "madayi-mosque": ["Madayi Mosque Pazhayangadi", "Madayi Palli"],
  "chempittapally-mattancherry": ["Chempittapally Kochi", "Chembittapally mosque"],
  "jama-masjid-hapur": ["Jama Masjid Hapur"],
  "jama-masjid-pali": ["Jama Masjid Pali Rajasthan mosque"],
  "nabi-qadi-hamiduddin-masjid-pali": ["mosque Pali Rajasthan"],
  "jama-masjid-nagaur": ["Jama Masjid Nagaur", "Akbari Masjid Nagaur"],
  "jama-masjid-jodhpur": ["Jama Masjid Jodhpur", "Jodhpur clock tower mosque"],
  "jama-masjid-bikaner": ["Jama Masjid Bikaner mosque"],
  "jama-masjid-chittorgarh": ["mosque Chittorgarh", "Jama Masjid Chittor"],
  "jama-masjid-dharwad": ["Jama Masjid Dharwad", "Jumma Masjid Dharwad"],
  "kottai-mosque-madurai": ["Kottai Mosque Madurai", "Kazimar Mosque Madurai"],
  "jama-masjid-arcot": ["Jama Masjid Arcot", "Nawab mosque Arcot"],
  "jama-masjid-tiruchirappalli": ["Jama Masjid Trichy", "Makkah Masjid Tiruchirappalli"],
  "jama-masjid-vellore": ["Vellore Fort mosque", "mosque inside Vellore Fort"],
  "jama-masjid-meerut": ["Jama Masjid Meerut mosque"],
  "jama-masjid-etawah": ["Jama Masjid Etawah", "Jami Masjid Etawah"],
  "jama-masjid-kannauj": ["Jama Masjid Kannauj mosque"],
  "jama-masjid-kalpi": ["Jama Masjid Kalpi mosque"],
  "jama-masjid-kara": ["Kara Manikpur mosque"],
  "jama-masjid-firozabad": ["Jama Masjid Firozabad mosque"],
  "jama-masjid-modhera": ["mosque Modhera Gujarat"],
  "jama-masjid-patan-gujarat": ["Jami Masjid Patan Gujarat", "Adina Masjid Patan"],
  "jama-masjid-ajmer": ["Shah Jahan mosque Ajmer dargah", "Jama Masjid Ajmer marble"],
  "akbari-mosque-ajmer": ["Akbari Mosque Ajmer dargah"],
};

async function commonsSearch(query) {
  const url = new URL("https://commons.wikimedia.org/w/api.php");
  url.searchParams.set("action", "query");
  url.searchParams.set("generator", "search");
  url.searchParams.set("gsrsearch", query);
  url.searchParams.set("gsrnamespace", "6");
  url.searchParams.set("gsrlimit", "12");
  url.searchParams.set("prop", "imageinfo");
  url.searchParams.set("iiprop", "url|mime|size");
  url.searchParams.set("iiurlwidth", "1600");
  url.searchParams.set("format", "json");
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) return null;
  const data = await res.json();
  const pages = Object.values(data.query?.pages || {});
  for (const page of pages) {
    const title = (page.title || "").toLowerCase();
    const info = page.imageinfo?.[0];
    if (!info) continue;
    const mime = info.mime || "";
    if (!mime.startsWith("image/") || mime.includes("svg")) continue;
    if (title.includes("map") || title.includes("logo") || title.includes("coa")) continue;
    return info.thumburl || info.url;
  }
  return null;
}

async function download(url, dest) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`download ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 5000) throw new Error("tiny");
  fs.writeFileSync(dest, buf);
}

let gained = 0;
for (const [slug, queries] of Object.entries(retries)) {
  const dest = path.join(outDir, `${slug}.jpg`);
  let photo = null;
  for (const q of queries) {
    photo = await commonsSearch(q);
    if (photo) break;
    await new Promise((r) => setTimeout(r, 120));
  }
  const item = researchedMasjids.find((m) => m.slug === slug);
  if (photo) {
    try {
      await download(photo, dest);
      photoMap[slug] = {
        image: `/images/masjids/${slug}.jpg`,
        maps: item ? mapsPlaceUrl(item.nameEn, item.cityEn, item.lat, item.lng) : photoMap[slug]?.maps,
        photoSource: "commons-retry",
        fetched: true,
      };
      gained += 1;
      console.log("RETRY OK", slug);
    } catch (error) {
      console.log("RETRY FAIL", slug, error.message);
    }
  } else {
    console.log("RETRY NONE", slug);
  }
  await new Promise((r) => setTimeout(r, 150));
}

fs.writeFileSync(mapOut, JSON.stringify(photoMap, null, 2));
console.log("gained", gained);
