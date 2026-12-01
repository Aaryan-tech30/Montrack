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

const { checkDatabase, pool } = require("./index");

(async () => {
  const status = await checkDatabase();
  if (status.connected) {
    console.log("PostgreSQL schema initialized successfully.");
    await pool.end();
    process.exit(0);
  } else {
    console.error("Failed to connect to PostgreSQL:", status.error);
    await pool.end();
    process.exit(1);
  }
})();
