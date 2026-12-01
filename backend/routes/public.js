const express = require("express");
const { pool, checkDatabase, getDbStatus } = require("../db");
const { createRateLimiter } = require("../middleware/security");

const router = express.Router();
const formRateLimit = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 15 });
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ALLOWED_SOURCES = new Set([
  "waitlist_page",
  "homepage_newsletter",
  "footer_newsletter",
  "manual",
]);
const ALLOWED_DEVICES = new Set(["desktop", "mobile", "tablet"]);

function normalizePagePath(rawPath) {
  if (typeof rawPath !== "string" || !rawPath.trim()) return "/";
  let p = rawPath.split("?")[0].split("#")[0].trim();
  if (!p.startsWith("/")) p = `/${p}`;
  if (p.endsWith("/index.html")) {
    p = p.slice(0, -"/index.html".length) || "/";
  }
  if (p.length > 1 && p.endsWith("/")) {
    p = p.slice(0, -1);
  }
  return p.slice(0, 200) || "/";
}

async function ensureDb(res) {
  let status = getDbStatus();
  if (!status.connected) {
    status = await checkDatabase();
  }
  if (!status.connected) {
    res.status(503).json({
      error: "PostgreSQL database is not connected.",
      details: status.error,
    });
    return false;
  }
  return true;
}

router.get("/health/db", async (_req, res) => {
  const status = await checkDatabase();
  if (status.connected) {
    return res.status(200).json({
      connected: true,
      database: "PostgreSQL",
    });
  }
  return res.status(503).json({
    connected: false,
    database: "PostgreSQL",
    error: "Database connection failed",
  });
});

router.get("/health", async (_req, res) => {
  const status = await checkDatabase();
  res.status(status.connected ? 200 : 503).json({
    ok: status.connected,
    connected: status.connected,
    database: "PostgreSQL",
    db: status,
  });
});

router.post("/contact", formRateLimit, async (req, res) => {
  if (!(await ensureDb(res))) return;

  const name = String(req.body?.name || "").trim();
  const email = String(req.body?.email || "").trim().toLowerCase();
  const message = String(req.body?.message || "").trim();

  if (name.length < 2 || name.length > 120) {
    return res.status(400).json({ error: "Please provide a valid name (2–120 characters)." });
  }
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return res.status(400).json({ error: "Please provide a valid email address." });
  }
  if (message.length < 10 || message.length > 1000) {
    return res.status(400).json({ error: "Message must be between 10 and 1000 characters." });
  }

  try {
    const result = await pool.query(
      `INSERT INTO contact_messages (name, email, message)
       VALUES ($1, $2, $3)
       RETURNING id, status, created_at`,
      [name, email, message]
    );
    res.status(201).json({
      ok: true,
      message: "Thank you! Your message has been received.",
      item: result.rows[0],
    });
  } catch (err) {
    console.error("POST /api/contact error:", err);
    res.status(500).json({ error: "Failed to save contact message." });
  }
});

router.post("/waitlist", formRateLimit, async (req, res) => {
  if (!(await ensureDb(res))) return;

  const email = String(req.body?.email || "").trim().toLowerCase();
  const rawSource = String(req.body?.source || "waitlist_page").trim();
  const source = ALLOWED_SOURCES.has(rawSource) ? rawSource : "waitlist_page";

  if (!EMAIL_RE.test(email) || email.length > 254) {
    return res.status(400).json({ error: "Please enter a valid email address." });
  }

  try {
    const insertRes = await pool.query(
      `INSERT INTO waitlist_subscribers (email, source)
       VALUES ($1, $2)
       ON CONFLICT (email) DO NOTHING
       RETURNING id, email, source, status, created_at`,
      [email, source]
    );

    const countRes = await pool.query(
      `SELECT COUNT(*)::int AS total
       FROM waitlist_subscribers
       WHERE status != 'unsubscribed'`
    );
    const total = countRes.rows[0]?.total || 0;
    const alreadyJoined = insertRes.rowCount === 0;

    res.status(alreadyJoined ? 200 : 201).json({
      ok: true,
      alreadyJoined,
      totalWaitlist: total,
      message: alreadyJoined
        ? "You're already on the waitlist! We'll notify you at launch."
        : "You're on the waitlist! We'll notify you at launch.",
    });
  } catch (err) {
    console.error("POST /api/waitlist error:", err);
    res.status(500).json({ error: "Failed to join waitlist." });
  }
});

router.post("/analytics/pageview", async (req, res) => {
  const status = getDbStatus();
  if (!status.connected) {
    return res.status(202).json({ ok: false, skipped: true });
  }

  const pagePath = normalizePagePath(req.body?.page_path);
  if (pagePath.startsWith("/admin")) {
    return res.status(200).json({ ok: true, skipped: true });
  }

  const pageTitle = String(req.body?.page_title || "").trim().slice(0, 200);
  const referrer = String(req.body?.referrer || "").trim().slice(0, 500);
  const sessionId = String(req.body?.session_id || "").trim().slice(0, 100) || "anon";
  const visitorId = String(req.body?.visitor_id || "").trim().slice(0, 100) || sessionId;
  const rawDevice = String(req.body?.device_type || "desktop").trim().toLowerCase();
  const deviceType = ALLOWED_DEVICES.has(rawDevice) ? rawDevice : "desktop";
  const userAgent = String(req.headers["user-agent"] || "").slice(0, 400);

  try {
    const result = await pool.query(
      `INSERT INTO page_views (
         page_path, page_title, referrer, session_id, visitor_id, device_type, user_agent
       )
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id`,
      [pagePath, pageTitle, referrer, sessionId, visitorId, deviceType, userAgent]
    );
    res.status(201).json({ ok: true, viewId: result.rows[0]?.id });
  } catch (err) {
    console.error("POST /api/analytics/pageview error:", err);
    res.status(500).json({ error: "Failed to record pageview." });
  }
});

router.post("/analytics/duration", async (req, res) => {
  const status = getDbStatus();
  if (!status.connected) {
    return res.status(202).json({ ok: false, skipped: true });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }

  const viewId = Number(body?.viewId);
  const durationMs = Math.min(Math.max(Math.round(Number(body?.duration_ms) || 0), 0), 3600000);
  if (!Number.isInteger(viewId) || viewId <= 0 || durationMs <= 0) {
    return res.status(204).end();
  }

  try {
    await pool.query(
      `UPDATE page_views SET duration_ms = GREATEST(duration_ms, $1) WHERE id = $2`,
      [durationMs, viewId]
    );
    res.status(204).end();
  } catch (err) {
    console.error("POST /api/analytics/duration error:", err);
    res.status(500).end();
  }
});

module.exports = router;
