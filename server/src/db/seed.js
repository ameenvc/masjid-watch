import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { heritageStories } from "./heritage-records.js";
import { pool } from "./pool.js";
import { researchedMasjids } from "./records.js";
import { mapsPlaceUrl } from "./wiki-map.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const photoMapPath = path.join(__dirname, "photo-map.json");
const photoMap = fs.existsSync(photoMapPath)
  ? JSON.parse(fs.readFileSync(photoMapPath, "utf8"))
  : {};

async function seed() {
  await pool.query("ALTER TABLE masjids ADD COLUMN IF NOT EXISTS maps_url TEXT");
  await pool.query("TRUNCATE heritage_stories, masjids RESTART IDENTITY CASCADE");

  for (const item of researchedMasjids) {
    const extras = photoMap[item.slug] || {};
    const image = extras.image || item.image;
    const maps = extras.maps || mapsPlaceUrl(item.nameEn, item.cityEn, item.lat, item.lng);
    await pool.query(
      `INSERT INTO masjids (
        id, slug, name_en, name_hi, city_en, city_hi, district_en, district_hi,
        state_en, state_hi, state_code, status, year_built, year_event,
        summary_en, summary_hi, story_en, story_hi, history_en, history_hi,
        issues_en, issues_hi, source_note_en, source_note_hi, image, images,
        maps_url, lat, lng, featured, dummy, submitted
      ) VALUES (
        $1,$2,$3,$4,$5,$6,$7,$8,
        $9,$10,$11,$12,$13,$14,
        $15,$16,$17,$18,$19,$20,
        $21,$22,$23,$24,$25,$26,
        $27,$28,$29,$30,$31,FALSE
      )`,
      [
        item.id,
        item.slug,
        item.nameEn,
        item.nameHi,
        item.cityEn,
        item.cityHi,
        item.districtEn,
        item.districtHi,
        item.stateEn,
        item.stateHi,
        item.stateCode,
        item.status,
        item.yearBuilt,
        item.yearEvent,
        item.summaryEn,
        item.summaryHi,
        item.storyEn,
        item.storyHi,
        item.historyEn,
        item.historyHi,
        item.issuesEn,
        item.issuesHi,
        item.sourceNoteEn,
        item.sourceNoteHi,
        image,
        extras.image ? [extras.image] : item.images,
        maps,
        item.lat,
        item.lng,
        item.featured,
        item.dummy,
      ]
    );
  }

  for (const story of heritageStories) {
    await pool.query(
      `INSERT INTO heritage_stories (
        id, slug, title_en, title_hi, place_en, place_hi, century_en, century_hi,
        year, excerpt_en, excerpt_hi, body_en, body_hi, image, featured, masjid_slug
      ) VALUES (
        $1,$2,$3,$4,$5,$6,$7,$8,
        $9,$10,$11,$12,$13,$14,$15,$16
      )`,
      [
        story.id,
        story.slug,
        story.titleEn,
        story.titleHi,
        story.placeEn,
        story.placeHi,
        story.centuryEn,
        story.centuryHi,
        story.year,
        story.excerptEn,
        story.excerptHi,
        story.bodyEn,
        story.bodyHi,
        story.image,
        story.featured,
        story.masjidSlug,
      ]
    );
  }

  const count = await pool.query("SELECT COUNT(*)::int AS n FROM masjids");
  const researched = await pool.query(
    "SELECT COUNT(*)::int AS n FROM masjids WHERE dummy = FALSE"
  );
  console.log(
    `Seeded ${count.rows[0].n} masjids (${researched.rows[0].n} researched) and ${heritageStories.length} heritage essays.`
  );
  await pool.end();
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
