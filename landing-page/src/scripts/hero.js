// Mobile navigation drawer toggle & scroll-driven hero background arcs
document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.querySelector(".nav-menu-toggle");
  const drawer = document.getElementById("mobile-nav-drawer");

  if (toggleBtn && drawer) {
    const header = document.querySelector(".hero-header");
    let closeTimer = null;

    const backdrop = document.createElement("div");
    backdrop.className = "mobile-nav-backdrop";
    backdrop.hidden = true;
    backdrop.setAttribute("aria-hidden", "true");
    document.body.appendChild(backdrop);
    // Portal drawer to body so it always floats over all sections
    document.body.appendChild(drawer);

    const openDrawer = () => {
      clearTimeout(closeTimer);
      toggleBtn.setAttribute("aria-expanded", "true");
      header?.classList.add("is-menu-open");
      drawer.hidden = false;
      backdrop.hidden = false;
      void drawer.offsetWidth;
      drawer.classList.add("is-open");
      backdrop.classList.add("is-open");
    };

    const closeDrawer = () => {
      clearTimeout(closeTimer);
      toggleBtn.setAttribute("aria-expanded", "false");
      header?.classList.remove("is-menu-open");
      drawer.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      closeTimer = setTimeout(() => {
        if (toggleBtn.getAttribute("aria-expanded") === "false") {
          drawer.hidden = true;
          backdrop.hidden = true;
        }
      }, 220);
    };

    toggleBtn.addEventListener("click", () => {
      const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
      if (isExpanded) closeDrawer();
      else openDrawer();
    });

    backdrop.addEventListener("click", closeDrawer);

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !drawer.hidden) {
        closeDrawer();
        toggleBtn.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 767 && !drawer.hidden) {
        closeDrawer();
      }
    });
  }

  // Scroll-driven reveal & draw animation for left and right hero background arcs
  const arcs = Array.from(document.querySelectorAll(".hero-arc"));
  if (!arcs.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const arcData = arcs.map((path) => {
    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;
    return { path, length };
  });

  let currentProgress = 0;
  let targetProgress = 0;
  let rafId = null;

  const getScrollProgress = () => {
    const scrollY = window.scrollY || window.pageYOffset || 0;
    if (scrollY <= 2) return 0;
    const maxScroll = Math.max(80, document.documentElement.scrollHeight - window.innerHeight);
    const range = Math.min(240, maxScroll);
    return Math.min(1, Math.max(0, scrollY / range));
  };

  const render = () => {
    if (prefersReducedMotion) {
      currentProgress = targetProgress;
    } else {
      currentProgress += (targetProgress - currentProgress) * 0.12;
      if (Math.abs(targetProgress - currentProgress) < 0.001) {
        currentProgress = targetProgress;
      }
    }

    const visible = currentProgress > 0.01;
    arcData.forEach(({ path, length }) => {
      path.classList.toggle("is-visible", visible);
      path.style.strokeDashoffset = `${length * (1 - currentProgress)}`;
    });

    if (currentProgress !== targetProgress) {
      rafId = requestAnimationFrame(render);
    } else {
      rafId = null;
    }
  };

  const onScroll = () => {
    targetProgress = getScrollProgress();
    if (!rafId) {
      rafId = requestAnimationFrame(render);
    }
  };

  // Initial state: hidden at top of page (scrollY = 0)
  targetProgress = getScrollProgress();
  render();

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });

  // Scroll-triggered word-by-word blur-to-clear & scroll-reveal elements
  const revealTargets = document.querySelectorAll("[data-blur-reveal], [data-scroll-reveal]");
  if (revealTargets.length) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealTargets.forEach((el) => el.classList.add("is-in-view"));
    } else {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in-view");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 }
      );
      revealTargets.forEach((el) => observer.observe(el));
    }
  }

  // Feature list accordion interaction
  document.querySelectorAll(".feature-list").forEach((list) => {
    const rows = Array.from(list.querySelectorAll(".feature-row"));
    rows.forEach((row) => {
      const trigger = row.querySelector(".feature-row-trigger");
      if (!trigger) return;
      trigger.addEventListener("click", () => {
        rows.forEach((r) => {
          const isTarget = r === row;
          r.classList.toggle("is-active", isTarget);
          const btn = r.querySelector(".feature-row-trigger");
          if (btn) btn.setAttribute("aria-expanded", String(isTarget));
        });
      });
    });
  });

  // Random blinking gradient pixel texture for Hero & Download sections
  const initBlinkingPixels = (container, mode) => {
    if (!container) return;
    const canvas = document.createElement("canvas");
    canvas.className = "pixel-dot-canvas";
    canvas.setAttribute("aria-hidden", "true");
    container.appendChild(canvas);
    container.classList.add("has-pixel-canvas");

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pitch = 8;
    const radius = 1.05;
    let width = 0;
    let height = 0;
    let dots = [];
    let isVisible = true;
    let animId = null;

    const buildGrid = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      for (let y = 4; y < height; y += pitch) {
        for (let x = 4; x < width; x += pitch) {
          let gradAlpha = 0;
          if (mode === "hero") {
            const ny = y / height;
            gradAlpha = Math.pow(Math.max(0, 1 - ny), 1.65) * 0.42;
          } else {
            const cx = width * 0.84;
            const cy = height * 0.22;
            const maxDist = Math.max(width * 0.65, height * 0.95);
            const dist = Math.hypot(x - cx, y - cy);
            gradAlpha = Math.pow(Math.max(0, 1 - dist / maxDist), 1.45) * 0.40;
          }

          if (gradAlpha < 0.015) continue;

          dots.push({
            x,
            y,
            baseAlpha: gradAlpha * (0.45 + Math.random() * 0.75),
            phase: Math.random() * Math.PI * 2,
            speed: 0.7 + Math.random() * 2.1,
          });
        }
      }
    };

    const drawFrame = (timeSec) => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const wave = prefersReducedMotion
          ? 0.8
          : 0.2 + 0.8 * (0.5 + 0.5 * Math.sin(timeSec * d.speed + d.phase));
        const alpha = d.baseAlpha * wave;
        if (alpha <= 0.01) continue;
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (now) => {
      if (!isVisible) {
        animId = null;
        return;
      }
      drawFrame(now * 0.001);
      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(loop);
      }
    };

    buildGrid();
    if (prefersReducedMotion) {
      drawFrame(0);
    } else {
      animId = requestAnimationFrame(loop);
    }

    if ("IntersectionObserver" in window && !prefersReducedMotion) {
      const visObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible = entry.isIntersecting;
            if (isVisible && !animId) {
              animId = requestAnimationFrame(loop);
            }
          });
        },
        { threshold: 0.01 }
      );
      visObs.observe(container);
    }

    let resizeTimer = null;
    window.addEventListener(
      "resize",
      () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          buildGrid();
          if (prefersReducedMotion) drawFrame(0);
        }, 150);
      },
      { passive: true }
    );
  };

  initBlinkingPixels(document.querySelector(".hero-bg-dots"), "hero");
  initBlinkingPixels(document.querySelector(".download-bg-dots"), "download");

  // How It Works: 2-second synchronized shape choreography (1 -> 2 -> 3 -> dissolve -> 1)
  const stepCards = Array.from(document.querySelectorAll(".steps-grid .step-card"));
  if (stepCards.length === 3 && !prefersReducedMotion) {
    let activeIdx = 0;

    const setActiveCard = (idx) => {
      stepCards.forEach((card, i) => {
        card.classList.toggle("is-step-active", i === idx);
      });
    };

    const advanceStep = () => {
      const current = stepCards[activeIdx];
      const nextIdx = (activeIdx + 1) % 3;
      const next = stepCards[nextIdx];

      if (activeIdx === 2) {
        // Step 3 -> dissolve, then reappear in Step 1
        current.setAttribute("data-phase", "dissolve");
        next.setAttribute("data-phase", "reappear");
        requestAnimationFrame(() => {
          setTimeout(() => {
            current.setAttribute("data-phase", "idle-left");
            next.setAttribute("data-phase", "enter");
            setActiveCard(0);
          }, 360);
        });
      } else {
        // Step 1 -> Step 2, or Step 2 -> Step 3: slide right out & slide in from left
        current.setAttribute("data-phase", "exit-right");
        next.setAttribute("data-phase", "idle-left");
        // Force reflow so idle-left applies before transitioning to enter
        void next.offsetWidth;
        next.setAttribute("data-phase", "enter");
        setActiveCard(nextIdx);
        setTimeout(() => {
          current.setAttribute("data-phase", "idle-left");
        }, 620);
      }

      activeIdx = nextIdx;
    };

    setInterval(advanceStep, 2000);
  }

  // Newsletter & Download Banner Pill Forms
  const NEWSLETTER_ENDPOINT = "/api/waitlist";
  const dropAudio = typeof Audio !== "undefined" ? new Audio("./Assets/Audio/drop.mp3") : null;
  if (dropAudio) {
    dropAudio.preload = "auto";
    dropAudio.volume = 0.65;
  }

  const playDropFeedback = () => {
    if (dropAudio) {
      try {
        dropAudio.currentTime = 0;
        dropAudio.play().catch(() => {});
      } catch (_) {}
    }
    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      try {
        navigator.vibrate(18);
      } catch (_) {}
    }
    if (typeof window.montrackWaterDrop === "function") {
      window.montrackWaterDrop(0.5, 0.38, 1.85);
    }
  };

  const bindPillWaitlistForm = (
    form,
    { source, defaultLabel, busyLabel, loadingMessage, successMessage, onSubmitStart, onCelebrate }
  ) => {
    if (!form) return;
    const pill = form.querySelector(".newsletter-pill");
    const input = form.querySelector(".newsletter-input");
    const submitBtn = form.querySelector(".newsletter-submit");
    const statusEl = form.querySelector(".newsletter-status");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    let isSubmitting = false;

    const setStatus = (message, type) => {
      statusEl.textContent = message;
      statusEl.classList.remove("is-error", "is-success", "is-loading");
      pill.classList.remove("is-invalid");
      input.removeAttribute("aria-invalid");
      if (type === "error") {
        statusEl.classList.add("is-error");
        pill.classList.add("is-invalid");
        input.setAttribute("aria-invalid", "true");
      } else if (type === "success") {
        statusEl.classList.add("is-success");
      } else if (type === "loading") {
        statusEl.classList.add("is-loading");
      }
    };

    input.addEventListener("input", () => {
      if (statusEl.classList.contains("is-error")) {
        setStatus("", null);
      }
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (isSubmitting) return;
      if (typeof onSubmitStart === "function") onSubmitStart();

      const email = input.value.trim();
      if (!email) {
        setStatus("Please enter your email address.", "error");
        input.focus();
        return;
      }

      if (!emailPattern.test(email)) {
        setStatus("Please enter a valid email address.", "error");
        input.focus();
        return;
      }

      if (!NEWSLETTER_ENDPOINT) {
        setStatus(
          "Newsletter service is not connected yet. Configure NEWSLETTER_ENDPOINT to enable subscriptions.",
          "error"
        );
        return;
      }

      isSubmitting = true;
      submitBtn.disabled = true;
      submitBtn.textContent = busyLabel;
      setStatus(loadingMessage || "", loadingMessage ? "loading" : null);

      try {
        const res = await fetch(NEWSLETTER_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, source }),
        });

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        setStatus(successMessage, "success");
        form.reset();
        if (typeof onCelebrate === "function") onCelebrate();
      } catch (err) {
        setStatus("Something went wrong. Please try again.", "error");
      } finally {
        isSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.textContent = defaultLabel;
      }
    });
  };

  bindPillWaitlistForm(document.querySelector(".newsletter-form"), {
    source: "homepage_newsletter",
    defaultLabel: "Subscribe",
    busyLabel: "Subscribing...",
    loadingMessage: "Subscribing...",
    successMessage: "You're subscribed! Keep an eye on your inbox.",
  });

  const downloadBanner = document.querySelector(".download-banner");
  let celebrateTimer = null;
  bindPillWaitlistForm(document.querySelector(".download-waitlist-form"), {
    source: "waitlist_page",
    defaultLabel: "Submit",
    busyLabel: "Submitting...",
    loadingMessage: "Adding you to the early-access list...",
    successMessage: "You're in! Welcome to Montrack — we'll notify you first!",
    onSubmitStart: playDropFeedback,
    onCelebrate: () => {
      if (!downloadBanner) return;
      clearTimeout(celebrateTimer);
      downloadBanner.classList.remove("is-celebrating");
      void downloadBanner.offsetWidth;
      downloadBanner.classList.add("is-celebrating");
      if (typeof window.montrackWaterDrop === "function") {
        window.montrackWaterDrop(0.5, 0.38, 1.5);
      }
      celebrateTimer = setTimeout(() => {
        downloadBanner.classList.remove("is-celebrating");
      }, 2400);
    },
  });

  // Footer newsletter form validation
  const footerForm = document.querySelector(".footer-newsletter-form");
  if (footerForm) {
    const fInput = footerForm.querySelector(".footer-email-input");
    const fStatus = footerForm.querySelector(".footer-newsletter-status");
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    footerForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const email = fInput.value.trim();
      fStatus.classList.remove("is-error", "is-success");
      if (!email || !emailRe.test(email)) {
        fStatus.textContent = "Please enter a valid email address.";
        fStatus.classList.add("is-error");
        fInput.focus();
        return;
      }
      if (!NEWSLETTER_ENDPOINT) {
        fStatus.textContent = "Newsletter service is not connected yet.";
        fStatus.classList.add("is-error");
        return;
      }
      try {
        const res = await fetch(NEWSLETTER_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, source: "footer_newsletter" }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        fStatus.textContent = "Subscribed! Keep an eye on your inbox.";
        fStatus.classList.add("is-success");
        footerForm.reset();
      } catch (_) {
        fStatus.textContent = "Could not subscribe right now. Please try again.";
        fStatus.classList.add("is-error");
      }
    });
  }

  // Interactive cursor-following sharp metallic shine rectangle (96px x 5000px) inside Footer Logo SVG
  const footerLogoWrap = document.querySelector(".footer-watermark-wrap");
  const cursorRect = document.getElementById("footer-logo-cursor-rect");
  if (footerLogoWrap && cursorRect && !prefersReducedMotion) {
    let targetX = 557;
    let targetY = 126;
    let curX = 557;
    let curY = 126;
    let rectWidth = 96;
    const rectHeight = 5000;
    let hovering = false;
    let logoRaf = null;

    const tickLogo = () => {
      curX += (targetX - curX) * 0.22;
      curY += (targetY - curY) * 0.22;
      cursorRect.setAttribute("x", (curX - rectWidth / 2).toFixed(1));
      cursorRect.setAttribute("y", (curY - rectHeight / 2).toFixed(1));
      cursorRect.setAttribute("width", rectWidth.toFixed(1));
      cursorRect.setAttribute("height", String(rectHeight));

      if (hovering || Math.abs(targetX - curX) > 0.5 || Math.abs(targetY - curY) > 0.5) {
        logoRaf = requestAnimationFrame(tickLogo);
      } else {
        logoRaf = null;
      }
    };

    footerLogoWrap.addEventListener("mousemove", (event) => {
      const rect = footerLogoWrap.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width) * 1115;
      targetY = ((event.clientY - rect.top) / rect.height) * 253;
      rectWidth = 96 * (1115 / rect.width);
      if (!hovering) {
        hovering = true;
        footerLogoWrap.classList.add("is-hovering");
      }
      if (!logoRaf) {
        logoRaf = requestAnimationFrame(tickLogo);
      }
    });

    footerLogoWrap.addEventListener("mouseleave", () => {
      hovering = false;
      footerLogoWrap.classList.remove("is-hovering");
    });
  }
});
