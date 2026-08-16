import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { researchedMasjids } from "../src/db/records.js";
import { mapsPlaceUrl, wikiTitles } from "../src/db/wiki-map.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, "../../public/images/masjids");
const mapOut = path.resolve(__dirname, "../src/db/photo-map.json");

fs.mkdirSync(outDir, { recursive: true });

const UA = "MasjidIndiaArchive/1.0 (civic heritage documentation; contact: record@masjidindia.org)";

async function wikiThumb(title) {
  const url = new URL("https://en.wikipedia.org/w/api.php");
  url.searchParams.set("action", "query");
  url.searchParams.set("titles", title);
  url.searchParams.set("prop", "pageimages");
  url.searchParams.set("pithumbsize", "1600");
  url.searchParams.set("piprop", "thumbnail|original|name");
  url.searchParams.set("format", "json");
  url.searchParams.set("redirects", "1");
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) return null;
  const data = await res.json();
  const page = Object.values(data.query?.pages || {})[0];
  if (!page || page.missing) return null;
  return page.original?.source || page.thumbnail?.source || null;
}

async function commonsSearch(query) {
  const url = new URL("https://commons.wikimedia.org/w/api.php");
  url.searchParams.set("action", "query");
  url.searchParams.set("generator", "search");
  url.searchParams.set("gsrsearch", `${query} mosque filetype:bitmap`);
  url.searchParams.set("gsrnamespace", "6");
  url.searchParams.set("gsrlimit", "8");
  url.searchParams.set("prop", "imageinfo");
  url.searchParams.set("iiprop", "url|mime|size");
  url.searchParams.set("iiurlwidth", "1600");
  url.searchParams.set("format", "json");
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) return null;
  const data = await res.json();
  const pages = Object.values(data.query?.pages || {});
  const hit = pages.find((p) => {
    const info = p.imageinfo?.[0];
    if (!info) return false;
    const mime = info.mime || "";
    return mime.startsWith("image/") && !mime.includes("svg");
  });
  return hit?.imageinfo?.[0]?.thumburl || hit?.imageinfo?.[0]?.url || null;
}

async function download(url, dest) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`download ${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 4000) throw new Error("tiny file");
  fs.writeFileSync(dest, buf);
}

const results = {};

for (const item of researchedMasjids) {
  const maps = mapsPlaceUrl(item.nameEn, item.cityEn, item.lat, item.lng);
  const dest = path.join(outDir, `${item.slug}.jpg`);
  let photo = null;
  let source = null;

  if (!item.dummy) {
    const title = wikiTitles[item.slug];
    try {
      if (title) {
        photo = await wikiThumb(title);
        if (photo) source = `wikipedia:${title}`;
      }
      if (!photo) {
        photo = await commonsSearch(`${item.nameEn} ${item.cityEn} India`);
        if (photo) source = "commons-search";
      }
      if (photo) {
        await download(photo, dest);
      }
    } catch (error) {
      console.warn("fail", item.slug, error.message);
      photo = null;
    }
  }

  const local = fs.existsSync(dest) ? `/images/masjids/${item.slug}.jpg` : item.image;
  results[item.slug] = {
    image: local,
    maps,
    photoSource: source,
    fetched: Boolean(photo && fs.existsSync(dest)),
  };
  console.log(item.slug, results[item.slug].fetched ? "OK" : "FALLBACK", source || "-");
  await new Promise((r) => setTimeout(r, 180));
}

fs.writeFileSync(mapOut, JSON.stringify(results, null, 2));
const ok = Object.values(results).filter((r) => r.fetched).length;
console.log(`Wrote ${ok}/${Object.keys(results).length} photos to ${outDir}`);
