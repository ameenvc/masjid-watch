import pg from "pg";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });
dotenv.config();

const { Pool } = pg;

const connectionString =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  "postgres://masjid:masjid@localhost:5433/masjid_india";

function shouldUseSsl(url) {
  if (url.includes("sslmode=disable")) return false;
  if (url.includes("sslmode=require") || url.includes("sslmode=verify")) return true;
  try {
    const parsed = new URL(url);
    return parsed.hostname !== "localhost" && parsed.hostname !== "127.0.0.1";
  } catch {
    return process.env.NODE_ENV === "production";
  }
}

export const pool = new Pool({
  connectionString,
  ssl: shouldUseSsl(connectionString) ? { rejectUnauthorized: false } : undefined,
});

export async function query(text, params) {
  const result = await pool.query(text, params);
  return result;
}
