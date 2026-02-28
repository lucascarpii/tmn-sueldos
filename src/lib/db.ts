import mysql, { Pool, PoolConnection, RowDataPacket, ResultSetHeader } from "mysql2/promise";

// mysql2 does not export ExecuteValues directly – use this local alias
type ExecParams = string | number | boolean | null | Buffer | Date | (string | number | boolean | null | Buffer | Date)[];

// ─── Connection Pool ─────────────────────────────────────────────────────────
let pool: Pool | null = null;

export function getPool(): Pool {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DB_HOST || "localhost",
      port: Number(process.env.DB_PORT) || 3306,
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME || "tmn_sueldos",
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      timezone: "-03:00", // Argentina (ART)
    });
  }
  return pool;
}

// ─── Query Helpers ───────────────────────────────────────────────────────────
export async function query<T extends RowDataPacket[]>(
  sql: string,
  params?: ExecParams[]
): Promise<T> {
  const conn = getPool();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [rows] = await conn.execute<T>(sql, params as any);
  return rows;
}

export async function execute(
  sql: string,
  params?: ExecParams[]
): Promise<ResultSetHeader> {
  const conn = getPool();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [result] = await conn.execute<ResultSetHeader>(sql, params as any);
  return result;
}

export async function withTransaction<T>(
  callback: (conn: PoolConnection) => Promise<T>
): Promise<T> {
  const conn = await getPool().getConnection();
  try {
    await conn.beginTransaction();
    const result = await callback(conn);
    await conn.commit();
    return result;
  } catch (error) {
    await conn.rollback();
    throw error;
  } finally {
    conn.release();
  }
}
