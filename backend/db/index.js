const fs = require("fs");
const path = require("path");
const { Pool } = require("pg");

const connectionString = process.env.DATABASE_URL;
const isVercel = Boolean(process.env.VERCEL);
const isProduction = process.env.NODE_ENV === "production" || isVercel;
const hasDiscreteDbVars = Boolean(
  !isVercel && (process.env.DB_NAME || process.env.DB_PASSWORD)
);

function isLocalHostUrl(url) {
  if (!url) return true;
  return /@(localhost|127\.0\.0\.1)(:|\/|$)/i.test(url);
}

function resolveSslConfig(connStr) {
  if (process.env.PGSSL === "false") return false;
  if (process.env.PGSSL === "true") {
    return {
      rejectUnauthorized: process.env.PGSSL_REJECT_UNAUTHORIZED === "true",
    };
  }
  if (connStr && !isLocalHostUrl(connStr) && (isProduction || /sslmode=require/i.test(connStr))) {
    return {
      rejectUnauthorized: process.env.PGSSL_REJECT_UNAUTHORIZED === "true",
    };
  }
  return false;
}

function createPoolConfig() {
  const poolTuning = {
    max: isVercel ? 3 : 10,
    idleTimeoutMillis: 10000,
    connectionTimeoutMillis: 10000,
  };

  if (hasDiscreteDbVars) {
    return {
      host: process.env.DB_HOST || "localhost",
      port: Number(process.env.DB_PORT || 5432),
      user: process.env.DB_USER || "postgres",
      password: (process.env.DB_PASSWORD || "").trim(),
      database: process.env.DB_NAME || "montrack",
      ssl: resolveSslConfig(null),
      ...poolTuning,
    };
  }

  if (connectionString) {
    return {
      connectionString,
      ssl: resolveSslConfig(connectionString),
      ...poolTuning,
    };
  }

  return {
    host: process.env.PGHOST || "localhost",
    port: Number(process.env.PGPORT || 5432),
    user: process.env.PGUSER || "postgres",
    password: process.env.PGPASSWORD || "postgres",
    database: process.env.PGDATABASE || "montrack",
    ssl: resolveSslConfig(null),
    ...poolTuning,
  };
}

// Reuse pool across warm serverless invocations
const pool = globalThis.__montrackPgPool || new Pool(createPoolConfig());
if (!globalThis.__montrackPgPool) {
  globalThis.__montrackPgPool = pool;
}

let schemaInitialized = false;
let dbStatus = {
  connected: false,
  error: null,
  lastCheckedAt: null,
};

async function initSchema() {
  const schemaPath = path.join(__dirname, "schema.sql");
  const sql = fs.readFileSync(schemaPath, "utf8");
  await pool.query(sql);
  schemaInitialized = true;
}

async function checkDatabase() {
  try {
    await pool.query("SELECT 1");
    if (!schemaInitialized) {
      await initSchema();
    }
    dbStatus = {
      connected: true,
      error: null,
      lastCheckedAt: new Date().toISOString(),
    };
  } catch (err) {
    console.error("PostgreSQL connection failed:", err.message || String(err));
    dbStatus = {
      connected: false,
      error: isProduction ? "Database connection failed" : (err.message || String(err)),
      lastCheckedAt: new Date().toISOString(),
    };
  }
  return dbStatus;
}

function getDbStatus() {
  return dbStatus;
}

module.exports = {
  pool,
  initSchema,
  checkDatabase,
  getDbStatus,
};
