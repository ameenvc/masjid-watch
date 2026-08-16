import { Router } from "express";
import { query } from "../db/pool.js";

export const commentRouter = Router({ mergeParams: true });

function mapComment(row) {
  return {
    id: row.id,
    slug: row.masjid_slug,
    name: row.author_name,
    body: row.body,
    createdAt: row.created_at,
  };
}

commentRouter.get("/", async (req, res) => {
  const { rows } = await query(
    `SELECT id, masjid_slug, author_name, body, created_at
     FROM comments WHERE masjid_slug = $1
     ORDER BY created_at DESC LIMIT 200`,
    [req.params.slug]
  );
  res.json(rows.map(mapComment));
});

commentRouter.post("/", async (req, res) => {
  const name = String(req.body?.name || "").trim();
  const body = String(req.body?.body || "").trim();
  if (!name || !body) {
    return res.status(400).json({ error: "Name and comment are required" });
  }
  if (name.length > 80 || body.length > 2000) {
    return res.status(400).json({ error: "Comment is too long" });
  }

  const exists = await query("SELECT slug FROM masjids WHERE slug = $1", [req.params.slug]);
  if (!exists.rows[0]) return res.status(404).json({ error: "Not found" });

  const { rows } = await query(
    `INSERT INTO comments (masjid_slug, author_name, body)
     VALUES ($1, $2, $3)
     RETURNING id, masjid_slug, author_name, body, created_at`,
    [req.params.slug, name, body]
  );
  res.status(201).json(mapComment(rows[0]));
});
