const fs = require("fs");
const path = require("path");
const { Pool } = require("pg");

const connectionString = process.env.DATABASE_URL;
const hasDiscreteDbVars = Boolean(process.env.DB_NAME || process.env.DB_PASSWORD);

const pool = new Pool(
  hasDiscreteDbVars
    ? {
        host: process.env.DB_HOST || "localhost",
        port: Number(process.env.DB_PORT || 5432),
        user: process.env.DB_USER || "postgres",
        password: (process.env.DB_PASSWORD || "").trim(),
        database: process.env.DB_NAME || "montrack",
        ssl:
          process.env.PGSSL === "true"
            ? { rejectUnauthorized: false }
            : false,
      }
    : connectionString
    ? {
        connectionString,
        ssl:
          process.env.PGSSL === "true"
            ? { rejectUnauthorized: false }
            : false,
      }
    : {
        host: process.env.PGHOST || "localhost",
        port: Number(process.env.PGPORT || 5432),
        user: process.env.PGUSER || "postgres",
        password: process.env.PGPASSWORD || "postgres",
        database: process.env.PGDATABASE || "montrack",
      }
);

let dbStatus = {
  connected: false,
  error: null,
  lastCheckedAt: null,
};

async function initSchema() {
  const schemaPath = path.join(__dirname, "schema.sql");
  const sql = fs.readFileSync(schemaPath, "utf8");
  await pool.query(sql);
}

async function checkDatabase() {
  try {
    await pool.query("SELECT 1");
    await initSchema();
    dbStatus = {
      connected: true,
      error: null,
      lastCheckedAt: new Date().toISOString(),
    };
  } catch (err) {
    dbStatus = {
      connected: false,
      error: err.message || String(err),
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
