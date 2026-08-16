import { Router } from "express";
import { query } from "../db/pool.js";
import { mapHeritage } from "../lib/map.js";

export const heritageRouter = Router();

heritageRouter.get("/", async (_req, res) => {
  const { rows } = await query(
    "SELECT * FROM heritage_stories ORDER BY featured DESC, year ASC"
  );
  res.json(rows.map(mapHeritage));
});

heritageRouter.get("/:slug", async (req, res) => {
  const { rows } = await query("SELECT * FROM heritage_stories WHERE slug = $1", [
    req.params.slug,
  ]);
  if (!rows[0]) return res.status(404).json({ error: "Not found" });
  res.json(mapHeritage(rows[0]));
});
