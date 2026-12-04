import { Pool, type QueryResult, type QueryResultRow } from "pg";

const LOCAL_FALLBACK_URL = "postgres://masjid:masjid@localhost:5433/masjid_india";

function getConnectionString(): string {
  return (
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    LOCAL_FALLBACK_URL
  );
}

function shouldUseSsl(connectionString: string): boolean {
  if (connectionString.includes("sslmode=disable")) return false;
  if (connectionString.includes("sslmode=require") || connectionString.includes("sslmode=verify")) {
    return true;
  }
  try {
    const parsed = new URL(connectionString);
    return parsed.hostname !== "localhost" && parsed.hostname !== "127.0.0.1";
  } catch {
    return process.env.NODE_ENV === "production";
  }
}

const globalForDb = globalThis as typeof globalThis & {
  __masjidIndiaPool?: Pool;
};

function createPool(): Pool {
  const connectionString = getConnectionString();
  return new Pool({
    connectionString,
    ssl: shouldUseSsl(connectionString) ? { rejectUnauthorized: false } : undefined,
    max: 5,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
  });
}

export function getPool(): Pool {
  if (!globalForDb.__masjidIndiaPool) {
    globalForDb.__masjidIndiaPool = createPool();
  }
  return globalForDb.__masjidIndiaPool;
}

export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: unknown[]
): Promise<QueryResult<T>> {
  return getPool().query<T>(text, params);
}
