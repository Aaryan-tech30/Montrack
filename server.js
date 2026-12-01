require("dotenv").config();
const path = require("path");
const express = require("express");
const { checkDatabase } = require("./db");
const publicRoutes = require("./routes/public");
const adminRoutes = require("./routes/admin");

const app = express();
const PORT = Number(process.env.PORT || 8765);

app.disable("x-powered-by");
app.use(express.json({ limit: "100kb" }));
app.use(express.text({ type: "text/plain", limit: "16kb" }));

app.use("/api", publicRoutes);
app.use("/api/admin", adminRoutes);

app.use(
  express.static(path.resolve(__dirname), {
    extensions: ["html"],
  })
);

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
    console.log(`Admin Panel available at http://localhost:${PORT}/admin`);
  });
}

start();
