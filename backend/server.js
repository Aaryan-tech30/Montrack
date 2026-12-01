const fs = require("fs");
const path = require("path");
const dotenv = require("dotenv");

const rootEnv = path.resolve(__dirname, "..", ".env");
const localEnv = path.resolve(__dirname, ".env");
if (fs.existsSync(rootEnv)) {
  dotenv.config({ path: rootEnv });
} else if (fs.existsSync(localEnv)) {
  dotenv.config({ path: localEnv });
} else {
  dotenv.config();
}

const express = require("express");
const { checkDatabase } = require("./db");
const { corsMiddleware } = require("./middleware/security");
const publicRoutes = require("./routes/public");
const adminRoutes = require("./routes/admin");

const app = express();
const PORT = Number(process.env.PORT || 8765);
const ADMIN_HOST = (process.env.ADMIN_HOST || "admin.montrack.cfd").toLowerCase();

const LANDING_DIR = path.resolve(__dirname, "..", "landing-page", "src");
const ADMIN_DIR = path.resolve(__dirname, "..", "admin-panel", "src");
const ASSETS_DIR = path.join(LANDING_DIR, "Assets");

const serveLanding = express.static(LANDING_DIR, { extensions: ["html"] });
const serveAdmin = express.static(ADMIN_DIR, { extensions: ["html"] });
const serveAssets = express.static(ASSETS_DIR);

app.set("trust proxy", 1);
app.disable("x-powered-by");
app.use(express.json({ limit: "100kb" }));
app.use(express.text({ type: "text/plain", limit: "16kb" }));

app.use("/api", corsMiddleware);
app.use("/api", publicRoutes);
app.use("/api/admin", adminRoutes);

// Shared Assets (used by both landing page and admin panel)
app.use("/Assets", serveAssets);

// Host-based routing for admin.montrack.cfd
app.use((req, res, next) => {
  const host = (req.hostname || "").toLowerCase();
  if (host === ADMIN_HOST) {
    return serveAdmin(req, res, next);
  }
  return next();
});

// Path-based routing for local development (/admin/)
app.use("/admin", serveAdmin);

// Landing page static site
app.use(serveLanding);

async function start() {
  const db = await checkDatabase();
  if (db.connected) {
    console.log("PostgreSQL connected and schema verified.");
  } else {
    console.warn("PostgreSQL not connected yet:", db.error);
    console.warn("Set DATABASE_URL in .env and start PostgreSQL to enable persistence.");
  }

  app.listen(PORT, () => {
    console.log(`Montrack server listening on http://localhost:${PORT}`);
    console.log(`Admin Panel available at http://localhost:${PORT}/admin/`);
  });
}

if (require.main === module) {
  start();
}

module.exports = app;
