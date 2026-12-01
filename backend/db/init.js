const fs = require("fs");
const path = require("path");
const dotenv = require("dotenv");

const rootEnv = path.resolve(__dirname, "..", "..", ".env");
const backendEnv = path.resolve(__dirname, "..", ".env");
if (fs.existsSync(rootEnv)) {
  dotenv.config({ path: rootEnv });
} else if (fs.existsSync(backendEnv)) {
  dotenv.config({ path: backendEnv });
} else {
  dotenv.config();
}

const { pool, initSchema } = require("./index");

const REQUIRED_TABLES = ["contact_messages", "waitlist_subscribers", "page_views"];

(async () => {
  try {
    await pool.query("SELECT 1");
    await initSchema();

    const check = await pool.query(
      `SELECT
         to_regclass('public.contact_messages') AS contact_messages,
         to_regclass('public.waitlist_subscribers') AS waitlist_subscribers,
         to_regclass('public.page_views') AS page_views`
    );
    const row = check.rows[0] || {};
    const missing = REQUIRED_TABLES.filter((t) => !row[t]);
    if (missing.length > 0) {
      throw new Error(`Missing required tables after migration: ${missing.join(", ")}`);
    }

    console.log("PostgreSQL connected and schema verified:", REQUIRED_TABLES.join(", "));
    await pool.end();
    process.exit(0);
  } catch (err) {
    console.error("Database initialization failed:", err.message || err);
    await pool.end().catch(() => {});
    process.exit(1);
  }
})();
