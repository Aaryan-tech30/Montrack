require("dotenv").config();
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
