const crypto = require("crypto");

const COOKIE_NAME = "montrack_admin_token";
const TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || "montrack-admin-2026";
}

function getSessionSecret() {
  if (process.env.ADMIN_SESSION_SECRET) {
    return process.env.ADMIN_SESSION_SECRET;
  }
  return crypto
    .createHash("sha256")
    .update(`${getAdminPassword()}:montrack-admin-session`)
    .digest("hex");
}

function sha256(value) {
  return crypto.createHash("sha256").update(String(value)).digest();
}

function verifyPassword(inputPassword) {
  if (typeof inputPassword !== "string" || !inputPassword.length) {
    return false;
  }
  return crypto.timingSafeEqual(sha256(inputPassword), sha256(getAdminPassword()));
}

function createSessionToken() {
  const payload = Buffer.from(
    JSON.stringify({ sub: "admin", exp: Date.now() + TOKEN_TTL_MS })
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

function verifySessionToken(token) {
  if (!token || typeof token !== "string" || !token.includes(".")) {
    return false;
  }
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;

  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return parsed && parsed.sub === "admin" && Number(parsed.exp) > Date.now();
  } catch {
    return false;
  }
}

function parseCookies(cookieHeader) {
  const cookies = {};
  if (!cookieHeader) return cookies;
  cookieHeader.split(";").forEach((part) => {
    const idx = part.indexOf("=");
    if (idx === -1) return;
    const key = part.slice(0, idx).trim();
    const val = decodeURIComponent(part.slice(idx + 1).trim());
    cookies[key] = val;
  });
  return cookies;
}

function requireAdmin(req, res, next) {
  const cookies = parseCookies(req.headers.cookie);
  const authHeader = req.headers.authorization || "";
  const bearerToken = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : null;
  const token = cookies[COOKIE_NAME] || bearerToken;

  if (!verifySessionToken(token)) {
    return res.status(401).json({ error: "Unauthorized. Please sign in." });
  }
  return next();
}

module.exports = {
  COOKIE_NAME,
  TOKEN_TTL_MS,
  verifyPassword,
  createSessionToken,
  requireAdmin,
};
