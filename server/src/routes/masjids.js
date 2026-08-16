import { Router } from "express";
import { query } from "../db/pool.js";
import { mapMasjid, slugifyName } from "../lib/map.js";

export const masjidRouter = Router();

masjidRouter.get("/", async (req, res) => {
  const { status, q, featured } = req.query;
  const clauses = [];
  const params = [];

  if (status && status !== "all") {
    params.push(status);
    clauses.push(`status = $${params.length}`);
  }
  if (featured === "true") {
    clauses.push("featured = TRUE");
  }
  if (q) {
    params.push(`%${q}%`);
    const i = params.length;
    clauses.push(
      `(name_en ILIKE $${i} OR name_hi ILIKE $${i} OR city_en ILIKE $${i} OR state_en ILIKE $${i} OR id ILIKE $${i})`
    );
  }

  const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
  const { rows } = await query(
    `SELECT * FROM masjids ${where}
     ORDER BY submitted DESC, featured DESC, year_event DESC NULLS LAST, name_en ASC`,
    params
  );
  res.json(rows.map(mapMasjid));
});

masjidRouter.get("/stats", async (_req, res) => {
  const { rows } = await query(`
    SELECT
      COUNT(*)::int AS total,
      COUNT(*) FILTER (WHERE status = 'demolished')::int AS demolished,
      COUNT(*) FILTER (WHERE status IN ('at-risk','notice-issued','demolition-underway','legal-dispute'))::int AS "atRisk",
      COUNT(*) FILTER (WHERE status IN ('court-stay','legal-dispute'))::int AS stays,
      COUNT(DISTINCT state_code)::int AS states
    FROM masjids
  `);
  res.json(rows[0]);
});

masjidRouter.get("/pulse", async (_req, res) => {
  const { rows } = await query(`
    SELECT id, name_en AS name, city_en AS city, state_code, status
    FROM masjids
    WHERE status IN ('demolished','legal-dispute','court-stay','notice-issued','demolition-underway','at-risk')
    ORDER BY
      CASE status
        WHEN 'demolished' THEN 1
        WHEN 'demolition-underway' THEN 2
        WHEN 'legal-dispute' THEN 3
        WHEN 'court-stay' THEN 4
        ELSE 5
      END,
      year_event DESC NULLS LAST
    LIMIT 16
  `);
  res.json(
    rows.map((row) => ({
      id: row.id,
      name: row.name,
      place: `${row.city}, ${row.state_code}`,
      status: row.status,
    }))
  );
});

masjidRouter.get("/:slug", async (req, res) => {
  const { rows } = await query("SELECT * FROM masjids WHERE slug = $1", [req.params.slug]);
  if (!rows[0]) return res.status(404).json({ error: "Not found" });
  const record = mapMasjid(rows[0]);
  const related = await query(
    `SELECT * FROM masjids WHERE state_code = $1 AND slug <> $2 ORDER BY featured DESC, name_en LIMIT 3`,
    [rows[0].state_code, rows[0].slug]
  );
  res.json({ ...record, related: related.rows.map(mapMasjid) });
});

masjidRouter.post("/", async (req, res) => {
  const body = req.body || {};
  const name = String(body.name || "").trim();
  const city = String(body.city || "").trim();
  const state = String(body.state || "").trim();
  const summary = String(body.summary || "").trim();
  const submitterName = String(body.submitterName || "").trim();
  const submitterEmail = String(body.submitterEmail || "").trim();
  const status = body.status || "at-risk";

  if (!name || !city || !state || !summary || !submitterName || !submitterEmail) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const count = await query("SELECT COUNT(*)::int AS n FROM masjids WHERE submitted = TRUE");
  const id = `MI-S${String((count.rows[0]?.n || 0) + 1).padStart(3, "0")}`;
  const slug = `${slugifyName(name) || "community-masjid"}-${id.toLowerCase()}`;

  const { rows } = await query(
    `INSERT INTO masjids (
      id, slug, name_en, name_hi, city_en, city_hi, district_en, district_hi,
      state_en, state_hi, state_code, status, year_built, year_event,
      summary_en, summary_hi, story_en, story_hi, history_en, history_hi,
      issues_en, issues_hi, source_note_en, source_note_hi, image, images,
      maps_url, lat, lng, featured, dummy, submitted, submitter_name, submitter_email, source_url
    ) VALUES (
      $1,$2,$3,$3,$4,$4,$5,$5,
      $6,$6,$7,$8,$9,$10,
      $11,$11,$12,$12,$11,$11,
      $13,$13,$14,$14,$15,ARRAY[$15],
      $19,22.97,78.65,FALSE,FALSE,TRUE,$16,$17,$18
    ) RETURNING *`,
    [
      id,
      slug,
      name,
      city,
      body.district || city,
      state,
      state.slice(0, 2).toUpperCase(),
      status,
      body.yearBuilt || "—",
      String(new Date().getFullYear()),
      summary,
      `${summary}\n\nSubmitted by ${submitterName}. Source: ${body.sourceUrl || "not provided"}.`,
      "Community submission. Treat as unverified until a source is checked.",
      body.sourceUrl
        ? `Community submission. Source given: ${body.sourceUrl}`
        : "Community submission. No source URL given — treat as unverified.",
      "/images/courtyard.jpg",
      submitterName,
      submitterEmail,
      body.sourceUrl || "",
      `https://www.google.com/maps/search/${encodeURIComponent(`${name} ${city}`)}`,
    ]
  );

  res.status(201).json(mapMasjid(rows[0]));
});
