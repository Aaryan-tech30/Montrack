const fs = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const landingSrc = path.join(rootDir, "landing-page", "src");
const adminSrc = path.join(rootDir, "admin-panel", "src");
const publicDir = path.join(rootDir, "public");
const publicAdminDir = path.join(publicDir, "admin");

fs.rmSync(publicDir, { recursive: true, force: true });
fs.mkdirSync(publicDir, { recursive: true });

fs.cpSync(landingSrc, publicDir, { recursive: true });
fs.mkdirSync(publicAdminDir, { recursive: true });
fs.cpSync(adminSrc, publicAdminDir, { recursive: true });

console.log("Built Vercel public/ directory from landing-page/src and admin-panel/src.");
