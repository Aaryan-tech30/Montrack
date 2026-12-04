// Interactive 2D Wave-Equation Water Surface for .download-banner
document.addEventListener("DOMContentLoaded", () => {
  const banner = document.querySelector(".download-banner");
  const canvas = document.getElementById("water-ripple-canvas");
  if (!banner || !canvas) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  const isLowPower =
    window.innerWidth <= 767 ||
    (typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4);

  const cellSize = isLowPower ? 7 : 4;
  const config = {
    strength: 1.0,
    radius: 4,
    damping: 0.976,
  };

  let simW = 0;
  let simH = 0;
  let prev = new Float32Array(0);
  let curr = new Float32Array(0);
  let imgData = null;
  let pixels = null;

  let isVisible = false;
  let rafId = null;
  let lastPointer = null;
  let lastActivityAt = performance.now();
  let lastAmbientAt = performance.now();

  const dispMap = document.getElementById("water-refract-disp");

  function resize() {
    const rect = banner.getBoundingClientRect();
    const nextW = Math.max(32, Math.floor(rect.width / cellSize));
    const nextH = Math.max(32, Math.floor(rect.height / cellSize));
    if (nextW === simW && nextH === simH) return;

    simW = nextW;
    simH = nextH;
    canvas.width = simW;
    canvas.height = simH;
    prev = new Float32Array(simW * simH);
    curr = new Float32Array(simW * simH);
    imgData = ctx.createImageData(simW, simH);
    pixels = new Uint32Array(imgData.data.buffer);
  }

  function disturb(gx, gy, radius, amount) {
    if (simW < 4 || simH < 4) return;
    const r = Math.max(1, Math.round(radius));
    const r2 = r * r;
    const minX = Math.max(1, gx - r);
    const maxX = Math.min(simW - 2, gx + r);
    const minY = Math.max(1, gy - r);
    const maxY = Math.min(simH - 2, gy + r);

    for (let y = minY; y <= maxY; y++) {
      const dy = y - gy;
      const rowOffset = y * simW;
      for (let x = minX; x <= maxX; x++) {
        const dx = x - gx;
        const d2 = dx * dx + dy * dy;
        if (d2 <= r2) {
          const falloff = 1 - Math.sqrt(d2) / r;
          curr[rowOffset + x] += amount * falloff * falloff;
        }
      }
    }
  }

  function disturbLine(x0, y0, x1, y1, radius, amount) {
    const dx = x1 - x0;
    const dy = y1 - y0;
    const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy)));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      disturb(Math.round(x0 + dx * t), Math.round(y0 + dy * t), radius, amount);
    }
  }

  function triggerDrop(normX = 0.5, normY = 0.4, strengthMult = 1.6) {
    if (!simW || !simH) resize();
    const gx = Math.round(normX * simW);
    const gy = Math.round(normY * simH);
    const baseAmount = 260 * config.strength * strengthMult;
    disturb(gx, gy, config.radius + 3, baseAmount);
    setTimeout(() => {
      disturb(gx, gy, config.radius + 1, -baseAmount * 0.45);
    }, 90);
    lastActivityAt = performance.now();
  }

  window.montrackWaterDrop = triggerDrop;

  function stepAndRender(now) {
    if (!isVisible || document.hidden) {
      rafId = null;
      return;
    }

    // Gentle ambient drop when idle
    if (now - lastActivityAt > 2600 && now - lastAmbientAt > 3200) {
      lastAmbientAt = now;
      const ax = Math.floor((0.18 + Math.random() * 0.64) * simW);
      const ay = Math.floor((0.16 + Math.random() * 0.58) * simH);
      disturb(ax, ay, Math.max(2, config.radius - 1), 110 * config.strength);
    }

    const damping = config.damping;
    let totalEnergy = 0;

    // 2D discrete wave equation + surface normal specular shading
    for (let y = 1; y < simH - 1; y++) {
      const row = y * simW;
      for (let x = 1; x < simW - 1; x++) {
        const idx = row + x;
        const val =
          (curr[idx - 1] + curr[idx + 1] + curr[idx - simW] + curr[idx + simW]) * 0.5 -
          prev[idx];
        const damped = val * damping;
        prev[idx] = damped;

        // Surface gradient (normal X/Y)
        const nx = curr[idx - 1] - curr[idx + 1];
        const ny = curr[idx - simW] - curr[idx + simW];
        const grad = nx * 0.7 + ny * 0.7;
        const absGrad = grad < 0 ? -grad : grad;
        totalEnergy += absGrad;

        if (absGrad > 1.2) {
          // Specular highlight / soft cyan refraction tint (ABGR little-endian)
          const alpha = Math.min(185, Math.round(absGrad * 1.15));
          if (grad > 0) {
            // Bright sky-white crest
            pixels[idx] = (alpha << 24) | (255 << 16) | (245 << 8) | 220;
          } else {
            // Cool cyan-blue trough
            const troughAlpha = Math.min(120, Math.round(alpha * 0.65));
            pixels[idx] = (troughAlpha << 24) | (255 << 16) | (194 << 8) | 83;
          }
        } else {
          pixels[idx] = 0;
        }
      }
    }

    // Swap buffers
    const tmp = prev;
    prev = curr;
    curr = tmp;

    ctx.putImageData(imgData, 0, 0);

    // Subtle normal-driven displacement on background glow/devices without blurring text
    if (dispMap && !isLowPower) {
      const avgEnergy = totalEnergy / (simW * simH);
      const scale = Math.min(6, avgEnergy * 0.45);
      if (scale > 0.25) {
        banner.classList.add("is-water-active");
        dispMap.setAttribute("scale", scale.toFixed(2));
      } else {
        banner.classList.remove("is-water-active");
        dispMap.setAttribute("scale", "0");
      }
    }

    rafId = requestAnimationFrame(stepAndRender);
  }

  function startLoop() {
    if (!rafId && isVisible && !document.hidden) {
      resize();
      rafId = requestAnimationFrame(stepAndRender);
    }
  }

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function toGridCoords(event) {
    const rect = banner.getBoundingClientRect();
    const gx = Math.round(((event.clientX - rect.left) / rect.width) * simW);
    const gy = Math.round(((event.clientY - rect.top) / rect.height) * simH);
    return { gx, gy };
  }

  banner.addEventListener("pointermove", (event) => {
    if (event.target.closest(".water-controls")) return;
    if (!simW || !simH) resize();
    const { gx, gy } = toGridCoords(event);
    const moveAmount = 38 * config.strength;
    if (lastPointer) {
      disturbLine(lastPointer.gx, lastPointer.gy, gx, gy, Math.max(2, config.radius - 1), moveAmount);
    } else {
      disturb(gx, gy, Math.max(2, config.radius - 1), moveAmount);
    }
    lastPointer = { gx, gy };
    lastActivityAt = performance.now();
  });

  banner.addEventListener("pointerleave", () => {
    lastPointer = null;
  });

  banner.addEventListener("pointerdown", (event) => {
    if (event.target.closest(".water-controls")) return;
    if (!simW || !simH) resize();
    const { gx, gy } = toGridCoords(event);
    disturb(gx, gy, config.radius + 2, 220 * config.strength);
    lastActivityAt = performance.now();
  });

  // Water controls UI
  const controlsWrap = document.querySelector("[data-water-controls]");
  if (controlsWrap) {
    const toggleBtn = controlsWrap.querySelector(".water-controls-toggle");
    const panel = controlsWrap.querySelector(".water-controls-panel");
    const strengthInput = document.getElementById("water-strength");
    const spreadInput = document.getElementById("water-spread");
    const dampingInput = document.getElementById("water-damping");

    toggleBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = toggleBtn.getAttribute("aria-expanded") === "true";
      toggleBtn.setAttribute("aria-expanded", String(!open));
      panel.hidden = open;
    });

    strengthInput?.addEventListener("input", () => {
      config.strength = Number(strengthInput.value) || 1.0;
    });
    spreadInput?.addEventListener("input", () => {
      config.radius = Number(spreadInput.value) || 4;
    });
    dampingInput?.addEventListener("input", () => {
      config.damping = Number(dampingInput.value) || 0.976;
    });
  }

  // Pause when offscreen or tab hidden
  const observer = new IntersectionObserver(
    (entries) => {
      isVisible = Boolean(entries[0]?.isIntersecting);
      if (isVisible) startLoop();
      else stopLoop();
    },
    { threshold: 0.05 }
  );
  observer.observe(banner);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopLoop();
    else startLoop();
  });

  window.addEventListener("resize", () => {
    if (isVisible) resize();
  });
});
