const fs = require("fs");
const path = require("path");
const dotenv = require("dotenv");

const localEnv = path.resolve(__dirname, ".env");
const rootEnv = path.resolve(__dirname, "..", ".env");
if (fs.existsSync(localEnv)) {
  dotenv.config({ path: localEnv });
} else if (fs.existsSync(rootEnv)) {
  dotenv.config({ path: rootEnv });
} else {
  dotenv.config();
}

const express = require("express");
const { checkDatabase } = require("./db");
const adminRoutes = require("./routes/admin");

const app = express();
const PORT = Number(process.env.PORT || 3001);
const STATIC_DIR = path.resolve(__dirname, "src");

app.set("trust proxy", 1);
app.disable("x-powered-by");
app.use(express.json({ limit: "100kb" }));

app.get("/api/health", async (_req, res) => {
  const status = await checkDatabase();
  res.status(status.connected ? 200 : 503).json({
    ok: status.connected,
    db: status,
  });
});

app.use("/api/admin", adminRoutes);

app.use(
  express.static(STATIC_DIR, {
    extensions: ["html"],
  })
);

async function start() {
  const db = await checkDatabase();
  if (db.connected) {
    console.log("PostgreSQL connected and schema verified.");
  } else {
    console.warn("PostgreSQL not connected yet:", db.error);
  }

  app.listen(PORT, () => {
    console.log(`Montrack Admin Panel listening on http://localhost:${PORT}`);
  });
}

if (require.main === module) {
  start();
}

module.exports = app;
