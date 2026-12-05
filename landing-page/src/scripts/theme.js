(() => {
  const STORAGE_KEY = "montrack-theme";
  const root = document.documentElement;
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  const MOON_SVG =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
  const SUN_SVG =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';

  function getSavedPreference() {
    try {
      const val = localStorage.getItem(STORAGE_KEY);
      if (val === "light" || val === "dark" || val === "system") return val;
    } catch (_) {}
    return "system";
  }

  function resolveTheme(pref) {
    if (pref === "dark") return "dark";
    if (pref === "light") return "light";
    return mediaQuery.matches ? "dark" : "light";
  }

  function applyTheme(pref) {
    const resolved = resolveTheme(pref);
    root.setAttribute("data-theme", resolved);
    root.setAttribute("data-theme-pref", pref);
    root.style.colorScheme = resolved;
    syncButton(resolved);
    return resolved;
  }

  let fabBtn = null;
  let tooltipEl = null;
  let glitchOverlay = null;
  let glitchTimer = null;

  function triggerGlitch() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!glitchOverlay) {
      glitchOverlay = document.createElement("div");
      glitchOverlay.className = "theme-glitch-overlay";
      glitchOverlay.setAttribute("aria-hidden", "true");
      document.body.appendChild(glitchOverlay);
    }
    clearTimeout(glitchTimer);
    root.classList.remove("is-theme-glitching");
    void root.offsetWidth;
    root.classList.add("is-theme-glitching");
    glitchTimer = setTimeout(() => {
      root.classList.remove("is-theme-glitching");
    }, 360);
  }

  function syncButton(resolved) {
    if (!fabBtn || !tooltipEl) return;
    const isDark = resolved === "dark";
    const label = isDark ? "Switch to Light Mode" : "Switch to Dark Mode";
    fabBtn.innerHTML = isDark ? SUN_SVG : MOON_SVG;
    fabBtn.setAttribute("aria-label", label);
    fabBtn.setAttribute("aria-pressed", String(isDark));
    tooltipEl.textContent = label;
  }

  function setTheme(pref, withGlitch = false) {
    const nextPref = pref === "dark" || pref === "light" || pref === "system" ? pref : "system";
    if (withGlitch) triggerGlitch();
    try {
      localStorage.setItem(STORAGE_KEY, nextPref);
    } catch (_) {}
    return applyTheme(nextPref);
  }

  function toggleTheme() {
    const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    return setTheme(current === "dark" ? "light" : "dark", true);
  }

  window.MontrackTheme = {
    getTheme: () => (root.getAttribute("data-theme") === "dark" ? "dark" : "light"),
    getPreference: getSavedPreference,
    setTheme,
    toggleTheme,
  };

  window.setThemePreference = setTheme;

  // Live OS sync when set to system
  mediaQuery.addEventListener("change", () => {
    if (root.getAttribute("data-theme-pref") === "system") {
      applyTheme("system");
    }
  });

  // Cross-tab sync
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY && e.newValue) {
      applyTheme(e.newValue);
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    const wrap = document.createElement("div");
    wrap.className = "theme-switcher-wrap";

    fabBtn = document.createElement("button");
    fabBtn.type = "button";
    fabBtn.className = "theme-switcher-fab";
    fabBtn.addEventListener("click", toggleTheme);

    tooltipEl = document.createElement("span");
    tooltipEl.className = "theme-switcher-tooltip";
    tooltipEl.setAttribute("role", "tooltip");

    wrap.appendChild(fabBtn);
    wrap.appendChild(tooltipEl);
    document.body.appendChild(wrap);

    applyTheme(getSavedPreference());
    requestAnimationFrame(() => {
      root.classList.add("is-theme-ready");
    });
  });
})();
