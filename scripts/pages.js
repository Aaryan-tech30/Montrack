// Interactive behaviors for About Us (story comparison toggle) & Contact Us (validated form, copy email, mailto fallback)
document.addEventListener("DOMContentLoaded", () => {
  /* ========================================================================
     1. About Us: Before vs. With Montrack Toggle
     ======================================================================== */
  const storyPanel = document.querySelector("[data-story-toggle]");
  if (storyPanel) {
    const btns = Array.from(storyPanel.querySelectorAll(".story-toggle-btn"));
    const titleEl = storyPanel.querySelector("[data-compare-title]");
    const listEl = storyPanel.querySelector("[data-compare-list]");

    const views = {
      before: {
        title: "Before: Scattered notes & spreadsheets",
        items: [
          "Manually typing rows into spreadsheets at the end of the week—often forgetting small daily spends.",
          "Apps that demand bank logins, card numbers, or SMS inbox access just to track a cup of coffee.",
          "No clear answer to 'how much is left in my budget right now?' without doing math."
        ]
      },
      after: {
        title: "With Montrack: Calm clarity in seconds",
        items: [
          "Log an expense, income, or transfer in seconds right when it happens.",
          "Zero bank account connections, zero OTPs—100% manual control over your records.",
          "See your available balance, category limits, and weekly bar charts at a single glance."
        ]
      }
    };

    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-mode");
        const data = views[mode];
        if (!data || !titleEl || !listEl) return;

        btns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });

        titleEl.textContent = data.title;
        listEl.innerHTML = "";
        data.items.forEach((txt) => {
          const li = document.createElement("li");
          li.textContent = "• " + txt;
          listEl.appendChild(li);
        });
      });
    });
  }

  /* ========================================================================
     2. Contact Us: Copy Email, Inquiry Chips & Validated Contact Form
     ======================================================================== */
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-copy-email");
      if (!email || !navigator.clipboard) return;
      try {
        await navigator.clipboard.writeText(email);
        const orig = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => {
          btn.textContent = orig;
        }, 1800);
      } catch (_) {}
    });
  });

  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    // Configure CONTACT_ENDPOINT when a backend API / form handler is connected.
    const CONTACT_ENDPOINT = null;

    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const msgInput = document.getElementById("contact-message");
    const consentInput = document.getElementById("contact-consent");
    const charCountEl = document.getElementById("contact-char-count");
    const submitBtn = document.getElementById("contact-submit-btn");
    const mailtoFallback = document.getElementById("contact-mailto-fallback");
    const statusEl = document.getElementById("contact-form-status");

    let isSubmitting = false;
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    msgInput?.addEventListener("input", () => {
      if (charCountEl) {
        charCountEl.textContent = `${msgInput.value.length} / 1000`;
      }
    });

    const setFieldError = (input, errorId, message) => {
      const errEl = document.getElementById(errorId);
      if (errEl) errEl.textContent = message || "";
      if (input) {
        input.classList.toggle("is-invalid", Boolean(message));
        if (message) input.setAttribute("aria-invalid", "true");
        else input.removeAttribute("aria-invalid");
      }
    };

    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (isSubmitting) return;

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = msgInput.value.trim();
      let valid = true;

      if (name.length < 2) {
        setFieldError(nameInput, "err-name", "Please enter your name (at least 2 characters).");
        valid = false;
      } else {
        setFieldError(nameInput, "err-name", "");
      }

      if (!email || !emailRe.test(email)) {
        setFieldError(emailInput, "err-email", "Please enter a valid email address.");
        valid = false;
      } else {
        setFieldError(emailInput, "err-email", "");
      }

      if (message.length < 10) {
        setFieldError(msgInput, "err-message", "Please enter a message of at least 10 characters.");
        valid = false;
      } else {
        setFieldError(msgInput, "err-message", "");
      }

      if (!consentInput.checked) {
        setFieldError(consentInput, "err-consent", "Please acknowledge the Privacy Policy before sending.");
        valid = false;
      } else {
        setFieldError(consentInput, "err-consent", "");
      }

      if (!valid) {
        statusEl.textContent = "Please fix the highlighted fields above.";
        statusEl.className = "contact-status is-error";
        return;
      }

      // Update mailto fallback link with user's actual message
      if (mailtoFallback) {
        const subject = encodeURIComponent(`[Montrack Contact] from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
        mailtoFallback.href = `mailto:support@montrack.app?subject=${subject}&body=${body}`;
      }

      if (!CONTACT_ENDPOINT) {
        statusEl.textContent =
          "Backend form service is not connected yet (CONTACT_ENDPOINT is null). Use 'Open in Email App' to send your message directly to support@montrack.app.";
        statusEl.className = "contact-status is-error";
        if (mailtoFallback) mailtoFallback.hidden = false;
        return;
      }

      isSubmitting = true;
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
      statusEl.textContent = "";
      statusEl.className = "contact-status";

      try {
        const res = await fetch(CONTACT_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, message })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        statusEl.textContent = "Thank you! Your message has been received.";
        statusEl.className = "contact-status is-success";
        contactForm.reset();
        if (charCountEl) charCountEl.textContent = "0 / 1000";
      } catch (err) {
        statusEl.textContent = "Could not send message right now. Please try 'Open in Email App' instead.";
        statusEl.className = "contact-status is-error";
        if (mailtoFallback) mailtoFallback.hidden = false;
      } finally {
        isSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";
      }
    });
  }

  /* ========================================================================
     3. Waitlist Page: Fractal Card Cursor Sheen & Validation
     ======================================================================== */
  const waitlistCard = document.querySelector(".waitlist-card");
  if (waitlistCard && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    waitlistCard.addEventListener("mousemove", (e) => {
      const rect = waitlistCard.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      waitlistCard.style.setProperty("--mx", `${x.toFixed(1)}%`);
      waitlistCard.style.setProperty("--my", `${y.toFixed(1)}%`);
    });
  }

  const waitlistForm = document.querySelector(".waitlist-form");
  if (waitlistForm) {
    const WAITLIST_ENDPOINT = null;
    const pill = waitlistForm.querySelector(".newsletter-pill");
    const input = waitlistForm.querySelector(".newsletter-input");
    const btn = waitlistForm.querySelector(".newsletter-submit");
    const statusEl = waitlistForm.querySelector(".newsletter-status");
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    waitlistForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = input.value.trim();
      statusEl.classList.remove("is-error", "is-success");
      pill.classList.remove("is-invalid");

      if (!email || !emailRe.test(email)) {
        statusEl.textContent = "Please enter a valid email address.";
        statusEl.classList.add("is-error");
        pill.classList.add("is-invalid");
        input.focus();
        return;
      }

      if (!WAITLIST_ENDPOINT) {
        statusEl.textContent =
          "Waitlist service is not connected yet. Configure WAITLIST_ENDPOINT to enable signups.";
        statusEl.classList.add("is-error");
        return;
      }

      btn.disabled = true;
      btn.textContent = "Joining...";
      try {
        const res = await fetch(WAITLIST_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        statusEl.textContent = "You're on the waitlist! We'll notify you at launch.";
        statusEl.classList.add("is-success");
        waitlistForm.reset();
      } catch (_) {
        statusEl.textContent = "Something went wrong. Please try again.";
        statusEl.classList.add("is-error");
      } finally {
        btn.disabled = false;
        btn.textContent = "Join Waitlist";
      }
    });
  }
});
