import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

export const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL || "postgres://masjid:masjid@localhost:5433/masjid_india",
});

export async function query(text, params) {
  const result = await pool.query(text, params);
  return result;
}
