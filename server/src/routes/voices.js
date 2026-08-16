import { Router } from "express";
import { query } from "../db/pool.js";

export const voiceRouter = Router();

voiceRouter.get("/", async (_req, res) => {
  const count = await query("SELECT COUNT(*)::int AS n FROM voices");
  const recent = await query(
    `SELECT name, created_at FROM voices ORDER BY created_at DESC LIMIT 24`
  );
  res.json({
    count: count.rows[0]?.n || 0,
    recent: recent.rows.map((row) => ({
      name: row.name,
      createdAt: row.created_at,
    })),
  });
});

voiceRouter.post("/", async (req, res) => {
  const name = String(req.body?.name || "").trim();
  const email = String(req.body?.email || "").trim().toLowerCase();
  const phone = String(req.body?.phone || "").trim();
  const note = String(req.body?.note || "").trim();

  if (!name || !email) {
    return res.status(400).json({ error: "Name and email are required" });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Enter a valid email" });
  }
  if (name.length > 80 || note.length > 1000 || phone.length > 24) {
    return res.status(400).json({ error: "A field is too long" });
  }

  try {
    const { rows } = await query(
      `INSERT INTO voices (name, email, phone, note)
       VALUES ($1, $2, $3, $4)
       RETURNING id, created_at`,
      [name, email, phone || null, note || null]
    );
    const count = await query("SELECT COUNT(*)::int AS n FROM voices");
    res.status(201).json({
      ok: true,
      id: rows[0].id,
      createdAt: rows[0].created_at,
      count: count.rows[0]?.n || 1,
    });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({ error: "This email is already on the roll" });
    }
    throw error;
  }
});
