(() => {
  const path = window.location.pathname || "/";
  if (path.startsWith("/admin")) return;

  const getOrCreateId = (storage, key) => {
    try {
      let val = storage.getItem(key);
      if (!val) {
        val =
          typeof crypto !== "undefined" && crypto.randomUUID
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
        storage.setItem(key, val);
      }
      return val;
    } catch {
      return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    }
  };

  const getDeviceType = () => {
    const w = window.innerWidth;
    if (w <= 767) return "mobile";
    if (w <= 1024) return "tablet";
    return "desktop";
  };

  const visitorId = getOrCreateId(window.localStorage, "montrack_vid");
  const sessionId = getOrCreateId(window.sessionStorage, "montrack_sid");
  const startMs = Date.now();
  let currentViewId = null;
  let durationSent = false;

  fetch("/api/analytics/pageview", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      page_path: path,
      page_title: document.title || "",
      referrer: document.referrer || "",
      session_id: sessionId,
      visitor_id: visitorId,
      device_type: getDeviceType(),
    }),
    keepalive: true,
  })
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (data && data.viewId) {
        currentViewId = data.viewId;
      }
    })
    .catch(() => {});

  const sendDuration = () => {
    if (durationSent || !currentViewId) return;
    const durationMs = Date.now() - startMs;
    if (durationMs < 300) return;
    durationSent = true;

    const payload = JSON.stringify({
      viewId: currentViewId,
      duration_ms: durationMs,
    });

    if (navigator.sendBeacon) {
      navigator.sendBeacon("/api/analytics/duration", payload);
    } else {
      fetch("/api/analytics/duration", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    }
  };

  window.addEventListener("pagehide", sendDuration);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      sendDuration();
    }
  });
})();
