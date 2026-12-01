# Montrack

Full-stack Montrack web platform with the marketing landing page, admin panel, and Node.js + PostgreSQL backend.

## Repository Structure

```text
montrack/
├── landing-page/
│   ├── package.json
│   └── src/                # Marketing site, legal, FAQ, help centre, contact & waitlist pages
│
├── admin-panel/
│   ├── package.json
│   └── src/                # Admin dashboard UI (Overview, Contact Messages, Waitlist, Page Analytics)
│
├── backend/
│   ├── package.json
│   ├── server.js           # Express server (API + host/path routing for landing & admin)
│   ├── db/                 # PostgreSQL pool, schema.sql, and init script
│   ├── middleware/         # Admin HMAC cookie auth middleware
│   └── routes/             # Public (/api/*) & Admin (/api/admin/*) endpoints
│
└── README.md
```

## Quick Start

1. **Configure `.env`** in the repository root:
   ```env
   PORT=8765
   ADMIN_HOST=admin.montrack.cfd

   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=admin_panel_db
   DB_USER=postgres
   DB_PASSWORD="your_password"

   ADMIN_PASSWORD=montrack-admin-2026
   ADMIN_SESSION_SECRET=change-this-to-a-long-random-secret
   ```

2. **Install backend dependencies & initialize PostgreSQL schema**:
   ```bash
   cd backend
   npm install
   npm run db:init
   ```

3. **Start the server**:
   ```bash
   cd backend
   npm start
   ```
   - Landing page: `http://localhost:8765/`
   - Admin panel: `http://localhost:8765/admin/` (or `https://admin.montrack.cfd/` via reverse proxy / Cloudflare Tunnel)
