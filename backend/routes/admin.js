const express = require("express");
const { pool, checkDatabase, getDbStatus } = require("../db");
const { createRateLimiter } = require("../middleware/security");
const {
  COOKIE_NAME,
  TOKEN_TTL_MS,
  verifyPassword,
  createSessionToken,
  requireAdmin,
} = require("../middleware/auth");

const router = express.Router();
const loginRateLimit = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 20 });

const KNOWN_PAGES = [
  { path: "/", title: "Home" },
  { path: "/about-us", title: "About Us" },
  { path: "/contact-us", title: "Contact Us" },
  { path: "/waitlist", title: "Join Waitlist" },
  { path: "/faqs", title: "FAQs" },
  { path: "/help-centre", title: "Help Centre" },
  { path: "/terms-and-conditions", title: "Terms & Conditions" },
  { path: "/cookie-policy", title: "Cookie Policy" },
  { path: "/privacy-policy", title: "Privacy Policy" },
];

const CONTACT_STATUSES = new Set(["new", "in_progress", "resolved", "archived"]);
const WAITLIST_STATUSES = new Set(["pending", "invited", "joined", "unsubscribed"]);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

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

function escapeCsvCell(value) {
  let str = String(value ?? "");
  if (/^[=+\-@]/.test(str)) {
    str = `'${str}`;
  }
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function parseRangeDays(range) {
  switch (range) {
    case "7d":
      return 7;
    case "30d":
      return 30;
    case "90d":
      return 90;
    case "all":
      return null;
    default:
      return 30;
  }
}

router.post("/login", loginRateLimit, (req, res) => {
  const password = String(req.body?.password || "");
  if (!verifyPassword(password)) {
    return res.status(401).json({ error: "Invalid admin password." });
  }

  const isHttps = req.secure || req.headers["x-forwarded-proto"] === "https";
  const token = createSessionToken();
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps,
    path: "/",
    maxAge: TOKEN_TTL_MS,
  });
  return res.json({ ok: true });
});

router.post("/logout", (req, res) => {
  const isHttps = req.secure || req.headers["x-forwarded-proto"] === "https";
  res.clearCookie(COOKIE_NAME, { path: "/", secure: isHttps, sameSite: "lax" });
  return res.json({ ok: true });
});

router.get("/me", requireAdmin, async (_req, res) => {
  const status = await checkDatabase();
  return res.json({
    ok: true,
    authenticated: true,
    db: status,
  });
});

router.get("/overview", requireAdmin, async (_req, res) => {
  if (!(await ensureDb(res))) return;

  try {
    const [waitlistRes, contactsRes, analyticsRes, dailyRes, recentRes, topPagesRes] =
      await Promise.all([
        pool.query(`
          SELECT
            COUNT(*) FILTER (WHERE status != 'unsubscribed')::int AS active_total,
            COUNT(*)::int AS total,
            COUNT(*) FILTER (WHERE status = 'pending')::int AS pending,
            COUNT(*) FILTER (WHERE status = 'invited')::int AS invited,
            COUNT(*) FILTER (WHERE status = 'joined')::int AS joined,
            COUNT(*) FILTER (WHERE created_at >= NOW() - INTERVAL '7 days')::int AS last_7d,
            COUNT(*) FILTER (
              WHERE created_at >= NOW() - INTERVAL '14 days'
              AND created_at < NOW() - INTERVAL '7 days'
            )::int AS prev_7d
          FROM waitlist_subscribers
        `),
        pool.query(`
          SELECT
            COUNT(*)::int AS total,
            COUNT(*) FILTER (WHERE status = 'new')::int AS new_count,
            COUNT(*) FILTER (WHERE status = 'in_progress')::int AS in_progress_count,
            COUNT(*) FILTER (WHERE status = 'resolved')::int AS resolved_count,
            COUNT(*) FILTER (WHERE created_at >= NOW() - INTERVAL '7 days')::int AS last_7d
          FROM contact_messages
        `),
        pool.query(`
          SELECT
            COUNT(*)::int AS total_views,
            COUNT(DISTINCT visitor_id)::int AS unique_visitors,
            COUNT(*) FILTER (WHERE created_at >= NOW() - INTERVAL '24 hours')::int AS views_24h,
            COUNT(*) FILTER (WHERE created_at >= NOW() - INTERVAL '7 days')::int AS views_7d,
            COALESCE(ROUND(AVG(NULLIF(duration_ms, 0))), 0)::int AS avg_duration_ms
          FROM page_views
        `),
        pool.query(`
          WITH days AS (
            SELECT generate_series(
              CURRENT_DATE - INTERVAL '13 days',
              CURRENT_DATE,
              INTERVAL '1 day'
            )::date AS day
          ),
          v AS (
            SELECT DATE(created_at) AS day, COUNT(*)::int AS views
            FROM page_views
            WHERE created_at >= CURRENT_DATE - INTERVAL '13 days'
            GROUP BY 1
          ),
          w AS (
            SELECT DATE(created_at) AS day, COUNT(*)::int AS waitlist
            FROM waitlist_subscribers
            WHERE created_at >= CURRENT_DATE - INTERVAL '13 days'
            GROUP BY 1
          ),
          c AS (
            SELECT DATE(created_at) AS day, COUNT(*)::int AS contacts
            FROM contact_messages
            WHERE created_at >= CURRENT_DATE - INTERVAL '13 days'
            GROUP BY 1
          )
          SELECT
            TO_CHAR(days.day, 'YYYY-MM-DD') AS date,
            COALESCE(v.views, 0)::int AS views,
            COALESCE(w.waitlist, 0)::int AS waitlist,
            COALESCE(c.contacts, 0)::int AS contacts
          FROM days
          LEFT JOIN v ON v.day = days.day
          LEFT JOIN w ON w.day = days.day
          LEFT JOIN c ON c.day = days.day
          ORDER BY days.day ASC
        `),
        pool.query(`
          SELECT id, name, email, message, status, created_at
          FROM contact_messages
          ORDER BY created_at DESC
          LIMIT 5
        `),
        pool.query(`
          SELECT
            page_path,
            COUNT(*)::int AS views,
            COUNT(DISTINCT visitor_id)::int AS unique_visitors,
            COALESCE(ROUND(AVG(NULLIF(duration_ms, 0))), 0)::int AS avg_duration_ms
          FROM page_views
          GROUP BY page_path
          ORDER BY views DESC
          LIMIT 6
        `),
      ]);

    res.json({
      waitlist: waitlistRes.rows[0],
      contacts: contactsRes.rows[0],
      analytics: analyticsRes.rows[0],
      dailySeries: dailyRes.rows,
      recentContacts: recentRes.rows,
      topPages: topPagesRes.rows,
    });
  } catch (err) {
    console.error("GET /api/admin/overview error:", err);
    res.status(500).json({ error: "Failed to load overview metrics." });
  }
});

/* ---------------- Contact Messages ---------------- */

router.get("/contacts", requireAdmin, async (req, res) => {
  if (!(await ensureDb(res))) return;

  const status = String(req.query.status || "all").trim();
  const q = String(req.query.q || "").trim();
  const limit = Math.min(Math.max(Number(req.query.limit) || 50, 1), 200);
  const offset = Math.max(Number(req.query.offset) || 0, 0);

  const conditions = [];
  const params = [];

  if (status !== "all" && CONTACT_STATUSES.has(status)) {
    params.push(status);
    conditions.push(`status = $${params.length}`);
  }
  if (q) {
    params.push(`%${q}%`);
    conditions.push(
      `(name ILIKE $${params.length} OR email ILIKE $${params.length} OR message ILIKE $${params.length})`
    );
  }

  const whereSql = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

  try {
    const [itemsRes, totalRes, countsRes] = await Promise.all([
      pool.query(
        `SELECT id, name, email, message, status, admin_notes, created_at, updated_at
         FROM contact_messages
         ${whereSql}
         ORDER BY created_at DESC
         LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
        [...params, limit, offset]
      ),
      pool.query(
        `SELECT COUNT(*)::int AS total FROM contact_messages ${whereSql}`,
        params
      ),
      pool.query(`
        SELECT
          COUNT(*)::int AS all,
          COUNT(*) FILTER (WHERE status = 'new')::int AS new,
          COUNT(*) FILTER (WHERE status = 'in_progress')::int AS in_progress,
          COUNT(*) FILTER (WHERE status = 'resolved')::int AS resolved,
          COUNT(*) FILTER (WHERE status = 'archived')::int AS archived
        FROM contact_messages
      `),
    ]);

    res.json({
      items: itemsRes.rows,
      total: totalRes.rows[0]?.total || 0,
      counts: countsRes.rows[0],
    });
  } catch (err) {
    console.error("GET /api/admin/contacts error:", err);
    res.status(500).json({ error: "Failed to load contact messages." });
  }
});

router.patch("/contacts/:id", requireAdmin, async (req, res) => {
  if (!(await ensureDb(res))) return;

  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Invalid contact ID." });
  }

  const updates = [];
  const params = [];

  if (req.body?.status !== undefined) {
    const status = String(req.body.status).trim();
    if (!CONTACT_STATUSES.has(status)) {
      return res.status(400).json({ error: "Invalid contact status." });
    }
    params.push(status);
    updates.push(`status = $${params.length}`);
  }

  if (req.body?.admin_notes !== undefined) {
    params.push(String(req.body.admin_notes).slice(0, 2000));
    updates.push(`admin_notes = $${params.length}`);
  }

  if (!updates.length) {
    return res.status(400).json({ error: "No valid fields to update." });
  }

  params.push(id);
  try {
    const result = await pool.query(
      `UPDATE contact_messages
       SET ${updates.join(", ")}, updated_at = NOW()
       WHERE id = $${params.length}
       RETURNING id, name, email, message, status, admin_notes, created_at, updated_at`,
      params
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Contact message not found." });
    }
    res.json({ ok: true, item: result.rows[0] });
  } catch (err) {
    console.error("PATCH /api/admin/contacts/:id error:", err);
    res.status(500).json({ error: "Failed to update contact message." });
  }
});

router.delete("/contacts/:id", requireAdmin, async (req, res) => {
  if (!(await ensureDb(res))) return;

  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Invalid contact ID." });
  }

  try {
    const result = await pool.query(`DELETE FROM contact_messages WHERE id = $1`, [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Contact message not found." });
    }
    res.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/admin/contacts/:id error:", err);
    res.status(500).json({ error: "Failed to delete contact message." });
  }
});

/* ---------------- Waitlist Subscribers ---------------- */

router.get("/waitlist", requireAdmin, async (req, res) => {
  if (!(await ensureDb(res))) return;

  const status = String(req.query.status || "all").trim();
  const source = String(req.query.source || "all").trim();
  const q = String(req.query.q || "").trim();
  const limit = Math.min(Math.max(Number(req.query.limit) || 50, 1), 200);
  const offset = Math.max(Number(req.query.offset) || 0, 0);

  const conditions = [];
  const params = [];

  if (status !== "all" && WAITLIST_STATUSES.has(status)) {
    params.push(status);
    conditions.push(`status = $${params.length}`);
  }
  if (source !== "all") {
    params.push(source);
    conditions.push(`source = $${params.length}`);
  }
  if (q) {
    params.push(`%${q}%`);
    conditions.push(`(email ILIKE $${params.length} OR notes ILIKE $${params.length})`);
  }

  const whereSql = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

  try {
    const [itemsRes, totalRes, countsRes, sourceRes] = await Promise.all([
      pool.query(
        `SELECT id, email, source, status, notes, created_at, updated_at
         FROM waitlist_subscribers
         ${whereSql}
         ORDER BY created_at DESC
         LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
        [...params, limit, offset]
      ),
      pool.query(
        `SELECT COUNT(*)::int AS total FROM waitlist_subscribers ${whereSql}`,
        params
      ),
      pool.query(`
        SELECT
          COUNT(*)::int AS all,
          COUNT(*) FILTER (WHERE status = 'pending')::int AS pending,
          COUNT(*) FILTER (WHERE status = 'invited')::int AS invited,
          COUNT(*) FILTER (WHERE status = 'joined')::int AS joined,
          COUNT(*) FILTER (WHERE status = 'unsubscribed')::int AS unsubscribed
        FROM waitlist_subscribers
      `),
      pool.query(`
        SELECT
          COUNT(*) FILTER (WHERE source = 'waitlist_page')::int AS waitlist_page,
          COUNT(*) FILTER (WHERE source = 'homepage_newsletter')::int AS homepage_newsletter,
          COUNT(*) FILTER (WHERE source = 'footer_newsletter')::int AS footer_newsletter,
          COUNT(*) FILTER (WHERE source = 'manual')::int AS manual
        FROM waitlist_subscribers
      `),
    ]);

    res.json({
      items: itemsRes.rows,
      total: totalRes.rows[0]?.total || 0,
      counts: countsRes.rows[0],
      bySource: sourceRes.rows[0],
    });
  } catch (err) {
    console.error("GET /api/admin/waitlist error:", err);
    res.status(500).json({ error: "Failed to load waitlist subscribers." });
  }
});

router.post("/waitlist", requireAdmin, async (req, res) => {
  if (!(await ensureDb(res))) return;

  const email = String(req.body?.email || "").trim().toLowerCase();
  const notes = String(req.body?.notes || "").trim().slice(0, 500);
  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ error: "Please provide a valid email address." });
  }

  try {
    const result = await pool.query(
      `INSERT INTO waitlist_subscribers (email, source, notes)
       VALUES ($1, 'manual', $2)
       ON CONFLICT (email) DO NOTHING
       RETURNING id, email, source, status, notes, created_at, updated_at`,
      [email, notes]
    );
    if (result.rowCount === 0) {
      return res.status(409).json({ error: "This email is already on the waitlist." });
    }
    res.status(201).json({ ok: true, item: result.rows[0] });
  } catch (err) {
    console.error("POST /api/admin/waitlist error:", err);
    res.status(500).json({ error: "Failed to add subscriber." });
  }
});

router.patch("/waitlist/:id", requireAdmin, async (req, res) => {
  if (!(await ensureDb(res))) return;

  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Invalid subscriber ID." });
  }

  const updates = [];
  const params = [];

  if (req.body?.status !== undefined) {
    const status = String(req.body.status).trim();
    if (!WAITLIST_STATUSES.has(status)) {
      return res.status(400).json({ error: "Invalid waitlist status." });
    }
    params.push(status);
    updates.push(`status = $${params.length}`);
  }

  if (req.body?.notes !== undefined) {
    params.push(String(req.body.notes).slice(0, 1000));
    updates.push(`notes = $${params.length}`);
  }

  if (!updates.length) {
    return res.status(400).json({ error: "No valid fields to update." });
  }

  params.push(id);
  try {
    const result = await pool.query(
      `UPDATE waitlist_subscribers
       SET ${updates.join(", ")}, updated_at = NOW()
       WHERE id = $${params.length}
       RETURNING id, email, source, status, notes, created_at, updated_at`,
      params
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Subscriber not found." });
    }
    res.json({ ok: true, item: result.rows[0] });
  } catch (err) {
    console.error("PATCH /api/admin/waitlist/:id error:", err);
    res.status(500).json({ error: "Failed to update subscriber." });
  }
});

router.delete("/waitlist/:id", requireAdmin, async (req, res) => {
  if (!(await ensureDb(res))) return;

  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Invalid subscriber ID." });
  }

  try {
    const result = await pool.query(`DELETE FROM waitlist_subscribers WHERE id = $1`, [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Subscriber not found." });
    }
    res.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/admin/waitlist/:id error:", err);
    res.status(500).json({ error: "Failed to delete subscriber." });
  }
});

router.get("/waitlist/export", requireAdmin, async (_req, res) => {
  if (!(await ensureDb(res))) return;

  try {
    const result = await pool.query(`
      SELECT id, email, source, status, notes, created_at
      FROM waitlist_subscribers
      ORDER BY created_at DESC
    `);

    const header = ["ID", "Email", "Source", "Status", "Notes", "Joined At"].join(",");
    const rows = result.rows.map((row) =>
      [
        escapeCsvCell(row.id),
        escapeCsvCell(row.email),
        escapeCsvCell(row.source),
        escapeCsvCell(row.status),
        escapeCsvCell(row.notes),
        escapeCsvCell(row.created_at?.toISOString?.() || row.created_at),
      ].join(",")
    );

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", 'attachment; filename="montrack-waitlist.csv"');
    res.send([header, ...rows].join("\n"));
  } catch (err) {
    console.error("GET /api/admin/waitlist/export error:", err);
    res.status(500).json({ error: "Failed to export waitlist." });
  }
});

/* ---------------- Website & Per-Page Analytics ---------------- */

router.get("/analytics", requireAdmin, async (req, res) => {
  if (!(await ensureDb(res))) return;

  const rangeDays = parseRangeDays(String(req.query.range || "30d"));
  const whereClause = rangeDays
    ? `WHERE created_at >= NOW() - ($1::int * INTERVAL '1 day')`
    : "";
  const params = rangeDays ? [rangeDays] : [];
  const dailyDays = rangeDays ? Math.min(rangeDays, 90) : 30;

  try {
    const [summaryRes, pagesRes, dailyRes, devicesRes, referrersRes] = await Promise.all([
      pool.query(
        `SELECT
           COUNT(*)::int AS total_views,
           COUNT(DISTINCT visitor_id)::int AS unique_visitors,
           COUNT(DISTINCT session_id)::int AS total_sessions,
           COALESCE(ROUND(AVG(NULLIF(duration_ms, 0))), 0)::int AS avg_duration_ms
         FROM page_views
         ${whereClause}`,
        params
      ),
      pool.query(
        `SELECT
           page_path,
           MAX(NULLIF(page_title, '')) AS page_title,
           COUNT(*)::int AS views,
           COUNT(DISTINCT visitor_id)::int AS unique_visitors,
           COALESCE(ROUND(AVG(NULLIF(duration_ms, 0))), 0)::int AS avg_duration_ms,
           COUNT(*) FILTER (WHERE device_type = 'desktop')::int AS desktop_views,
           COUNT(*) FILTER (WHERE device_type = 'mobile')::int AS mobile_views,
           COUNT(*) FILTER (WHERE device_type = 'tablet')::int AS tablet_views,
           MAX(created_at) AS last_viewed_at
         FROM page_views
         ${whereClause}
         GROUP BY page_path
         ORDER BY views DESC`,
        params
      ),
      pool.query(
        `WITH days AS (
           SELECT generate_series(
             CURRENT_DATE - ($1::int - 1) * INTERVAL '1 day',
             CURRENT_DATE,
             INTERVAL '1 day'
           )::date AS day
         ),
         agg AS (
           SELECT
             DATE(created_at) AS day,
             COUNT(*)::int AS views,
             COUNT(DISTINCT visitor_id)::int AS unique_visitors
           FROM page_views
           WHERE created_at >= CURRENT_DATE - ($1::int - 1) * INTERVAL '1 day'
           GROUP BY 1
         )
         SELECT
           TO_CHAR(days.day, 'YYYY-MM-DD') AS date,
           COALESCE(agg.views, 0)::int AS views,
           COALESCE(agg.unique_visitors, 0)::int AS unique_visitors
         FROM days
         LEFT JOIN agg ON agg.day = days.day
         ORDER BY days.day ASC`,
        [dailyDays]
      ),
      pool.query(
        `SELECT
           COUNT(*) FILTER (WHERE device_type = 'desktop')::int AS desktop,
           COUNT(*) FILTER (WHERE device_type = 'mobile')::int AS mobile,
           COUNT(*) FILTER (WHERE device_type = 'tablet')::int AS tablet
         FROM page_views
         ${whereClause}`,
        params
      ),
      pool.query(
        `SELECT
           CASE WHEN referrer = '' THEN 'Direct / None' ELSE referrer END AS referrer,
           COUNT(*)::int AS views
         FROM page_views
         ${whereClause}
         GROUP BY 1
         ORDER BY views DESC
         LIMIT 8`,
        params
      ),
    ]);

    const summary = summaryRes.rows[0] || {
      total_views: 0,
      unique_visitors: 0,
      total_sessions: 0,
      avg_duration_ms: 0,
    };

    const byPath = new Map(pagesRes.rows.map((row) => [row.page_path, row]));
    const mergedPages = KNOWN_PAGES.map((kp) => {
      const existing = byPath.get(kp.path);
      byPath.delete(kp.path);
      const views = existing ? existing.views : 0;
      return {
        page_path: kp.path,
        page_title: existing?.page_title || kp.title,
        views,
        unique_visitors: existing ? existing.unique_visitors : 0,
        avg_duration_ms: existing ? existing.avg_duration_ms : 0,
        desktop_views: existing ? existing.desktop_views : 0,
        mobile_views: existing ? existing.mobile_views : 0,
        tablet_views: existing ? existing.tablet_views : 0,
        share_pct:
          summary.total_views > 0
            ? Number(((views / summary.total_views) * 100).toFixed(1))
            : 0,
        last_viewed_at: existing?.last_viewed_at || null,
      };
    });

    for (const extra of byPath.values()) {
      mergedPages.push({
        ...extra,
        page_title: extra.page_title || extra.page_path,
        share_pct:
          summary.total_views > 0
            ? Number(((extra.views / summary.total_views) * 100).toFixed(1))
            : 0,
      });
    }

    mergedPages.sort((a, b) => b.views - a.views);

    res.json({
      summary,
      pages: mergedPages,
      daily: dailyRes.rows,
      devices: devicesRes.rows[0] || { desktop: 0, mobile: 0, tablet: 0 },
      referrers: referrersRes.rows,
    });
  } catch (err) {
    console.error("GET /api/admin/analytics error:", err);
    res.status(500).json({ error: "Failed to load page analytics." });
  }
});

module.exports = router;
