document.addEventListener("DOMContentLoaded", () => {
  const loginView = document.getElementById("admin-login-view");
  const appShell = document.getElementById("admin-app");
  const loginForm = document.getElementById("admin-login-form");
  const passwordInput = document.getElementById("admin-password");
  const loginError = document.getElementById("admin-login-error");
  const loginDbIndicator = document.getElementById("login-db-indicator");
  const sidebarDbStatus = document.getElementById("sidebar-db-status");
  const dbWarningBanner = document.getElementById("db-warning-banner");
  const dbWarningDetail = document.getElementById("db-warning-detail");

  const sidebar = document.getElementById("admin-sidebar");
  const sidebarBackdrop = document.getElementById("admin-sidebar-backdrop");
  const pageTitle = document.getElementById("admin-page-title");
  const pageSubtitle = document.getElementById("admin-page-subtitle");

  const TAB_META = {
    overview: {
      title: "Overview",
      subtitle: "Real-time snapshot of Montrack activity",
    },
    contacts: {
      title: "Contact Messages",
      subtitle: "View, triage, and track user inquiries",
    },
    waitlist: {
      title: "Waitlist Subscribers",
      subtitle: "Track early-access signups and newsletter leads",
    },
    analytics: {
      title: "Page Analytics",
      subtitle: "Traffic, unique visitors, and engagement across every page",
    },
  };

  let activeTab = "overview";
  let contactState = { status: "all", q: "", items: [] };
  let waitlistState = { status: "all", source: "all", q: "" };
  let analyticsRange = "30d";
  let activeContactId = null;

  const esc = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const formatDate = (iso) => {
    if (!iso) return "—";
    const d = new Date(iso);
    return d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatDuration = (ms) => {
    const sec = Math.round((Number(ms) || 0) / 1000);
    if (sec < 60) return `${sec}s`;
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}m ${s}s`;
  };

  const api = async (url, options = {}) => {
    const res = await fetch(url, {
      credentials: "same-origin",
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
      ...options,
    });
    if (res.status === 401) {
      showLogin();
      throw new Error("Unauthorized");
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `Request failed (${res.status})`);
    }
    return data;
  };

  function updateDbPills(db, state = null) {
    const connected = Boolean(db?.connected);
    let label = connected ? "PostgreSQL connected" : "PostgreSQL disconnected";
    let pillClass = connected ? "db-pill--ok" : "db-pill--error";
    if (state === "checking") {
      label = "Checking PostgreSQL...";
      pillClass = "db-pill--checking";
    } else if (state === "unavailable") {
      label = "Unable to verify database status";
      pillClass = "db-pill--error";
    }

    [loginDbIndicator, sidebarDbStatus].forEach((el) => {
      if (!el) return;
      el.textContent = label;
      el.classList.remove("db-pill--checking", "db-pill--ok", "db-pill--error");
      el.classList.add(pillClass);
    });

    if (dbWarningBanner) {
      dbWarningBanner.hidden = connected || state === "checking";
      if (!connected && dbWarningDetail) {
        dbWarningDetail.textContent = db?.error
          ? `(${db.error}) Set DATABASE_URL in Vercel or .env.`
          : "Database status could not be verified. Check /api/health/db and DATABASE_URL.";
      }
    }
  }

  function showLogin() {
    loginView.hidden = false;
    appShell.hidden = true;
  }

  function showApp() {
    loginView.hidden = true;
    appShell.hidden = false;
  }

  function closeMobileSidebar() {
    sidebar.classList.remove("is-open");
    sidebarBackdrop.hidden = true;
  }

  function switchTab(tab) {
    if (!TAB_META[tab]) return;
    activeTab = tab;
    document.querySelectorAll(".admin-nav-item").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.tab === tab);
    });
    document.querySelectorAll(".admin-tab-panel").forEach((panel) => {
      const isMatch = panel.id === `tab-${tab}`;
      panel.hidden = !isMatch;
      panel.classList.toggle("is-active", isMatch);
    });
    pageTitle.textContent = TAB_META[tab].title;
    pageSubtitle.textContent = TAB_META[tab].subtitle;
    closeMobileSidebar();
    loadActiveTab();
  }

  function renderBarChart(container, rows, seriesKeys) {
    if (!container) return;
    if (!rows || !rows.length) {
      container.innerHTML = `<div class="empty-state">No data available yet.</div>`;
      return;
    }

    const width = 760;
    const height = 210;
    const padL = 36;
    const padR = 14;
    const padT = 14;
    const padB = 28;
    const chartW = width - padL - padR;
    const chartH = height - padT - padB;
    const maxVal = Math.max(
      1,
      ...rows.map((r) => seriesKeys.reduce((acc, k) => Math.max(acc, Number(r[k.key]) || 0), 0))
    );

    const groupW = chartW / rows.length;
    const barW = Math.max(4, Math.min(18, (groupW * 0.72) / seriesKeys.length));

    let barsSvg = "";
    let labelsSvg = "";
    const step = rows.length > 16 ? Math.ceil(rows.length / 8) : 1;

    rows.forEach((row, idx) => {
      const gx = padL + idx * groupW + (groupW - barW * seriesKeys.length) / 2;
      seriesKeys.forEach((s, sIdx) => {
        const val = Number(row[s.key]) || 0;
        const barH = (val / maxVal) * chartH;
        const x = gx + sIdx * barW;
        const y = padT + chartH - barH;
        barsSvg += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(barW - 1, 2).toFixed(1)}" height="${Math.max(barH, 1).toFixed(1)}" rx="3" fill="${s.color}"><title>${esc(row.date)} — ${esc(s.label)}: ${val}</title></rect>`;
      });

      if (idx % step === 0 || idx === rows.length - 1) {
        const lx = padL + idx * groupW + groupW / 2;
        labelsSvg += `<text x="${lx.toFixed(1)}" y="${height - 6}" text-anchor="middle" font-size="10" fill="#70757E">${esc(row.date.slice(5))}</text>`;
      }
    });

    const gridLines = [0, 0.5, 1]
      .map((ratio) => {
        const y = padT + chartH - ratio * chartH;
        const label = Math.round(maxVal * ratio);
        return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="#E6E8EB" stroke-dasharray="3 3"/><text x="${padL - 6}" y="${(y + 3).toFixed(1)}" text-anchor="end" font-size="10" fill="#70757E">${label}</text>`;
      })
      .join("");

    container.innerHTML = `<svg class="chart-svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">${gridLines}${barsSvg}${labelsSvg}</svg>`;
  }

  async function loadOverview() {
    try {
      const data = await api("/api/admin/overview");
      const wl = data.waitlist || {};
      const ct = data.contacts || {};
      const an = data.analytics || {};

      document.getElementById("kpi-waitlist-total").textContent = wl.active_total ?? 0;
      document.getElementById("kpi-waitlist-sub").textContent = `${wl.last_7d ?? 0} in last 7 days`;

      document.getElementById("kpi-contacts-total").textContent = ct.total ?? 0;
      document.getElementById("kpi-contacts-sub").textContent = `${ct.new_count ?? 0} new unread`;

      document.getElementById("kpi-views-total").textContent = an.total_views ?? 0;
      document.getElementById("kpi-views-sub").textContent = `${an.views_24h ?? 0} in last 24h`;

      document.getElementById("kpi-visitors-total").textContent = an.unique_visitors ?? 0;
      document.getElementById("kpi-visitors-sub").textContent = `Avg. ${formatDuration(an.avg_duration_ms)} on page`;

      updateNavBadges(ct.new_count ?? 0, wl.active_total ?? 0);

      renderBarChart(document.getElementById("overview-chart-wrap"), data.dailySeries, [
        { key: "views", label: "Page Views", color: "#0170D1" },
        { key: "waitlist", label: "Waitlist", color: "#00A5FF" },
        { key: "contacts", label: "Contacts", color: "#8061DB" },
      ]);

      const recentEl = document.getElementById("overview-recent-contacts");
      if (!data.recentContacts?.length) {
        recentEl.innerHTML = `<div class="empty-state">No contact messages yet.</div>`;
      } else {
        recentEl.innerHTML = data.recentContacts
          .map(
            (m) => `
          <div class="mini-list-item mini-list-item--clickable" data-open-contact="${m.id}">
            <div style="min-width:0">
              <div class="cell-primary">${esc(m.name)} <span class="cell-sub">(${esc(m.email)})</span></div>
              <div class="cell-truncate">${esc(m.message)}</div>
            </div>
            <span class="status-badge status-badge--${esc(m.status)}">${esc(m.status.replace("_", " "))}</span>
          </div>`
          )
          .join("");
      }

      const topEl = document.getElementById("overview-top-pages");
      if (!data.topPages?.length) {
        topEl.innerHTML = `<div class="empty-state">No page views tracked yet.</div>`;
      } else {
        topEl.innerHTML = data.topPages
          .map(
            (p) => `
          <div class="mini-list-item">
            <div>
              <div class="cell-primary">${esc(p.page_path)}</div>
              <div class="cell-sub">${p.unique_visitors} unique · Avg ${formatDuration(p.avg_duration_ms)}</div>
            </div>
            <strong>${p.views} views</strong>
          </div>`
          )
          .join("");
      }
    } catch (_) {}
  }

  function updateNavBadges(newContacts, waitlistTotal) {
    const cBadge = document.getElementById("nav-badge-contacts");
    const wBadge = document.getElementById("nav-badge-waitlist");
    if (cBadge) {
      cBadge.textContent = newContacts;
      cBadge.hidden = newContacts <= 0;
    }
    if (wBadge) {
      wBadge.textContent = waitlistTotal;
      wBadge.hidden = waitlistTotal <= 0;
    }
  }

  async function loadContacts() {
    const params = new URLSearchParams({
      status: contactState.status,
      q: contactState.q,
    });
    try {
      const data = await api(`/api/admin/contacts?${params.toString()}`);
      contactState.items = data.items || [];

      const counts = data.counts || {};
      document.querySelectorAll("#contacts-filter-pills .filter-pill").forEach((pill) => {
        const st = pill.dataset.status;
        const countSpan = pill.querySelector(".pill-count");
        if (countSpan) countSpan.textContent = counts[st] ?? 0;
      });
      updateNavBadges(counts.new ?? 0, Number(document.getElementById("nav-badge-waitlist")?.textContent || 0));

      const tbody = document.getElementById("contacts-tbody");
      if (!contactState.items.length) {
        tbody.innerHTML = `<tr><td colspan="5" class="empty-state">No contact messages match this filter.</td></tr>`;
        return;
      }

      tbody.innerHTML = contactState.items
        .map(
          (item) => `
        <tr>
          <td>
            <div class="cell-primary">${esc(item.name)}</div>
            <div class="cell-sub">${esc(item.email)}</div>
          </td>
          <td><div class="cell-truncate">${esc(item.message)}</div></td>
          <td><span class="status-badge status-badge--${esc(item.status)}">${esc(item.status.replace("_", " "))}</span></td>
          <td class="cell-sub">${esc(formatDate(item.created_at))}</td>
          <td class="text-right">
            <button type="button" class="admin-btn admin-btn--outline admin-btn--sm" data-open-contact="${item.id}">Inspect</button>
          </td>
        </tr>`
        )
        .join("");
    } catch (_) {}
  }

  async function openContactModal(id) {
    let item = contactState.items.find((x) => x.id === Number(id));
    if (!item) {
      const res = await api("/api/admin/contacts?status=all");
      contactState.items = res.items || [];
      item = contactState.items.find((x) => x.id === Number(id));
    }
    if (!item) return;

    activeContactId = item.id;
    document.getElementById("contact-modal-title").textContent = `Message #${item.id}`;
    document.getElementById("contact-modal-meta").textContent = `Received ${formatDate(item.created_at)}`;
    document.getElementById("contact-detail-sender").textContent = item.name;
    const emailLink = document.getElementById("contact-detail-email");
    emailLink.textContent = item.email;
    emailLink.href = `mailto:${item.email}`;
    document.getElementById("contact-detail-message").textContent = item.message;
    document.getElementById("contact-detail-status").value = item.status;
    document.getElementById("contact-detail-notes").value = item.admin_notes || "";
    document.getElementById("contact-detail-reply").href =
      `mailto:${encodeURIComponent(item.email)}?subject=${encodeURIComponent("Re: Your Montrack inquiry")}`;

    document.getElementById("contact-modal").hidden = false;
  }

  function closeContactModal() {
    document.getElementById("contact-modal").hidden = true;
    activeContactId = null;
  }

  async function loadWaitlist() {
    const params = new URLSearchParams({
      status: waitlistState.status,
      source: waitlistState.source,
      q: waitlistState.q,
    });
    try {
      const data = await api(`/api/admin/waitlist?${params.toString()}`);
      const c = data.counts || {};
      const src = data.bySource || {};

      document.getElementById("wl-stat-all").textContent = c.all ?? 0;
      document.getElementById("wl-stat-pending").textContent = c.pending ?? 0;
      document.getElementById("wl-stat-invited").textContent = c.invited ?? 0;
      document.getElementById("wl-stat-joined").textContent = c.joined ?? 0;
      document.getElementById("wl-src-page").textContent = src.waitlist_page ?? 0;
      document.getElementById("wl-src-newsletter").textContent =
        (src.homepage_newsletter ?? 0) + (src.footer_newsletter ?? 0);

      const tbody = document.getElementById("waitlist-tbody");
      if (!data.items?.length) {
        tbody.innerHTML = `<tr><td colspan="6" class="empty-state">No waitlist subscribers found.</td></tr>`;
        return;
      }

      tbody.innerHTML = data.items
        .map(
          (row) => `
        <tr data-waitlist-id="${row.id}">
          <td class="cell-primary">${esc(row.email)}</td>
          <td><span class="cell-sub">${esc(row.source.replace(/_/g, " "))}</span></td>
          <td>
            <select class="admin-select admin-select--sm js-wl-status" data-id="${row.id}" aria-label="Status for ${esc(row.email)}">
              <option value="pending" ${row.status === "pending" ? "selected" : ""}>Pending</option>
              <option value="invited" ${row.status === "invited" ? "selected" : ""}>Invited</option>
              <option value="joined" ${row.status === "joined" ? "selected" : ""}>Joined</option>
              <option value="unsubscribed" ${row.status === "unsubscribed" ? "selected" : ""}>Unsubscribed</option>
            </select>
          </td>
          <td>
            <input type="text" class="admin-input admin-input--sm js-wl-notes" data-id="${row.id}" value="${esc(row.notes || "")}" placeholder="Add note..." />
          </td>
          <td class="cell-sub">${esc(formatDate(row.created_at))}</td>
          <td class="text-right">
            <button type="button" class="admin-btn admin-btn--danger admin-btn--sm js-wl-delete" data-id="${row.id}">Delete</button>
          </td>
        </tr>`
        )
        .join("");
    } catch (_) {}
  }

  async function loadAnalytics() {
    try {
      const data = await api(`/api/admin/analytics?range=${encodeURIComponent(analyticsRange)}`);
      const s = data.summary || {};

      document.getElementById("an-total-views").textContent = s.total_views ?? 0;
      document.getElementById("an-unique-visitors").textContent = s.unique_visitors ?? 0;
      document.getElementById("an-sessions").textContent = s.total_sessions ?? 0;
      document.getElementById("an-avg-duration").textContent = formatDuration(s.avg_duration_ms);

      renderBarChart(document.getElementById("analytics-chart-wrap"), data.daily, [
        { key: "views", label: "Page Views", color: "#0170D1" },
        { key: "unique_visitors", label: "Unique Visitors", color: "#00A5FF" },
      ]);

      const pagesTbody = document.getElementById("analytics-pages-tbody");
      pagesTbody.innerHTML = (data.pages || [])
        .map(
          (p) => `
        <tr>
          <td>
            <div class="cell-primary">${esc(p.page_title)}</div>
            <div class="cell-sub">${esc(p.page_path)}</div>
          </td>
          <td><strong>${p.views}</strong></td>
          <td>${p.unique_visitors}</td>
          <td>
            <div class="share-bar-wrap">
              <div class="share-bar-track"><div class="share-bar-fill" style="width:${p.share_pct}%"></div></div>
              <span class="cell-sub">${p.share_pct}%</span>
            </div>
          </td>
          <td>${formatDuration(p.avg_duration_ms)}</td>
          <td class="cell-sub">${p.desktop_views} / ${p.mobile_views} / ${p.tablet_views}</td>
        </tr>`
        )
        .join("");

      const d = data.devices || { desktop: 0, mobile: 0, tablet: 0 };
      const dTotal = Math.max(1, (d.desktop || 0) + (d.mobile || 0) + (d.tablet || 0));
      document.getElementById("analytics-devices").innerHTML = [
        { label: "Desktop", count: d.desktop || 0 },
        { label: "Mobile", count: d.mobile || 0 },
        { label: "Tablet", count: d.tablet || 0 },
      ]
        .map((item) => {
          const pct = ((item.count / dTotal) * 100).toFixed(1);
          return `
          <div class="device-bar-row">
            <div class="device-bar-label">
              <span>${item.label}</span>
              <span class="cell-sub">${item.count} (${pct}%)</span>
            </div>
            <div class="share-bar-track"><div class="share-bar-fill" style="width:${pct}%"></div></div>
          </div>`;
        })
        .join("");

      const refEl = document.getElementById("analytics-referrers");
      if (!data.referrers?.length) {
        refEl.innerHTML = `<div class="empty-state">No referrers recorded yet.</div>`;
      } else {
        refEl.innerHTML = data.referrers
          .map(
            (r) => `
          <div class="mini-list-item">
            <div class="cell-truncate">${esc(r.referrer)}</div>
            <strong>${r.views}</strong>
          </div>`
          )
          .join("");
      }
    } catch (_) {}
  }

  function loadActiveTab() {
    if (activeTab === "overview") return loadOverview();
    if (activeTab === "contacts") return loadContacts();
    if (activeTab === "waitlist") return loadWaitlist();
    if (activeTab === "analytics") return loadAnalytics();
  }

  async function checkDbHealth() {
    updateDbPills(null, "checking");
    try {
      const res = await fetch("/api/health/db", { credentials: "same-origin" });
      const data = await res.json().catch(() => null);
      if (data && typeof data.connected === "boolean") {
        updateDbPills(data);
        return data;
      }
      updateDbPills(null, "unavailable");
    } catch (_) {
      updateDbPills(null, "unavailable");
    }
    return null;
  }

  async function bootstrap() {
    await checkDbHealth();

    try {
      const me = await api("/api/admin/me");
      if (me?.db) updateDbPills(me.db);
      showApp();
      loadActiveTab();
    } catch (_) {
      showLogin();
    }
  }

  // Event Listeners
  loginForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    loginError.hidden = true;
    try {
      await api("/api/admin/login", {
        method: "POST",
        body: JSON.stringify({ password: passwordInput.value }),
      });
      passwordInput.value = "";
      await bootstrap();
    } catch (err) {
      loginError.textContent = err.message || "Invalid password.";
      loginError.hidden = false;
    }
  });

  document.getElementById("admin-logout-btn")?.addEventListener("click", async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    showLogin();
  });

  document.querySelectorAll(".admin-nav-item").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll("[data-jump-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.jumpTab));
  });

  document.getElementById("admin-refresh-btn")?.addEventListener("click", loadActiveTab);
  document.getElementById("db-retry-btn")?.addEventListener("click", bootstrap);

  document.getElementById("admin-menu-btn")?.addEventListener("click", () => {
    sidebar.classList.add("is-open");
    sidebarBackdrop.hidden = false;
  });
  document.getElementById("admin-sidebar-close")?.addEventListener("click", closeMobileSidebar);
  sidebarBackdrop?.addEventListener("click", closeMobileSidebar);

  // Contacts filtering & modal
  document.querySelectorAll("#contacts-filter-pills .filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll("#contacts-filter-pills .filter-pill").forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");
      contactState.status = pill.dataset.status;
      loadContacts();
    });
  });

  let contactSearchTimer;
  document.getElementById("contacts-search")?.addEventListener("input", (e) => {
    clearTimeout(contactSearchTimer);
    contactSearchTimer = setTimeout(() => {
      contactState.q = e.target.value.trim();
      loadContacts();
    }, 250);
  });

  document.addEventListener("click", (e) => {
    const openBtn = e.target.closest("[data-open-contact]");
    if (openBtn) openContactModal(openBtn.dataset.openContact);
  });

  document.getElementById("contact-modal-close")?.addEventListener("click", closeContactModal);
  document.getElementById("contact-modal-backdrop")?.addEventListener("click", closeContactModal);

  document.getElementById("contact-detail-save")?.addEventListener("click", async () => {
    if (!activeContactId) return;
    await api(`/api/admin/contacts/${activeContactId}`, {
      method: "PATCH",
      body: JSON.stringify({
        status: document.getElementById("contact-detail-status").value,
        admin_notes: document.getElementById("contact-detail-notes").value,
      }),
    });
    closeContactModal();
    loadActiveTab();
  });

  document.getElementById("contact-detail-delete")?.addEventListener("click", async () => {
    if (!activeContactId) return;
    if (!confirm("Delete this contact message permanently?")) return;
    await api(`/api/admin/contacts/${activeContactId}`, { method: "DELETE" });
    closeContactModal();
    loadActiveTab();
  });

  // Waitlist actions
  document.getElementById("waitlist-status-filter")?.addEventListener("change", (e) => {
    waitlistState.status = e.target.value;
    loadWaitlist();
  });
  document.getElementById("waitlist-source-filter")?.addEventListener("change", (e) => {
    waitlistState.source = e.target.value;
    loadWaitlist();
  });

  let wlSearchTimer;
  document.getElementById("waitlist-search")?.addEventListener("input", (e) => {
    clearTimeout(wlSearchTimer);
    wlSearchTimer = setTimeout(() => {
      waitlistState.q = e.target.value.trim();
      loadWaitlist();
    }, 250);
  });

  const wlManualForm = document.getElementById("waitlist-manual-form");
  document.getElementById("waitlist-add-btn")?.addEventListener("click", () => {
    wlManualForm.hidden = !wlManualForm.hidden;
  });
  document.getElementById("waitlist-manual-cancel")?.addEventListener("click", () => {
    wlManualForm.hidden = true;
  });
  wlManualForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("waitlist-manual-email").value.trim();
    const notes = document.getElementById("waitlist-manual-notes").value.trim();
    await api("/api/admin/waitlist", {
      method: "POST",
      body: JSON.stringify({ email, notes }),
    });
    wlManualForm.reset();
    wlManualForm.hidden = true;
    loadWaitlist();
  });

  const wlTbody = document.getElementById("waitlist-tbody");
  wlTbody?.addEventListener("change", async (e) => {
    if (e.target.classList.contains("js-wl-status")) {
      await api(`/api/admin/waitlist/${e.target.dataset.id}`, {
        method: "PATCH",
        body: JSON.stringify({ status: e.target.value }),
      });
      loadWaitlist();
    } else if (e.target.classList.contains("js-wl-notes")) {
      await api(`/api/admin/waitlist/${e.target.dataset.id}`, {
        method: "PATCH",
        body: JSON.stringify({ notes: e.target.value }),
      });
    }
  });

  wlTbody?.addEventListener("click", async (e) => {
    if (e.target.classList.contains("js-wl-delete")) {
      if (!confirm("Remove this subscriber from the waitlist?")) return;
      await api(`/api/admin/waitlist/${e.target.dataset.id}`, { method: "DELETE" });
      loadWaitlist();
    }
  });

  // Analytics range pills
  document.querySelectorAll("#analytics-range-pills .filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll("#analytics-range-pills .filter-pill").forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");
      analyticsRange = pill.dataset.range;
      loadAnalytics();
    });
  });

  bootstrap();
});
