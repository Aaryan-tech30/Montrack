// Interactive FAQ search & accordion + Help Centre search, category filter & article reader
document.addEventListener("DOMContentLoaded", () => {
  /* ========================================================================
     1. FAQ Page: Live Search, Category Filter & Accordion
     ======================================================================== */
  const faqPage = document.querySelector("[data-faq-page]");
  if (faqPage) {
    const searchInput = document.getElementById("faq-search");
    const clearBtn = document.getElementById("faq-search-clear");
    const statusEl = document.getElementById("faq-search-status");
    const emptyEl = document.getElementById("faq-empty");
    const emptyResetBtn = document.getElementById("faq-empty-reset");
    const groups = Array.from(faqPage.querySelectorAll(".faq-group"));
    const items = Array.from(faqPage.querySelectorAll(".faq-item"));
    const catPills = Array.from(faqPage.querySelectorAll(".support-pill[data-category]"));

    let activeCategory = "all";

    const setAccordionState = (item, open) => {
      item.classList.toggle("is-open", open);
      const btn = item.querySelector(".faq-trigger");
      if (btn) btn.setAttribute("aria-expanded", String(open));
    };

    items.forEach((item) => {
      const btn = item.querySelector(".faq-trigger");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const isOpen = item.classList.contains("is-open");
        setAccordionState(item, !isOpen);
      });
    });

    const filterFaqs = () => {
      const query = (searchInput?.value || "").trim().toLowerCase();
      if (clearBtn) clearBtn.hidden = query.length === 0;

      let totalMatches = 0;

      groups.forEach((group) => {
        const groupCat = group.getAttribute("data-category");
        const catMatches = activeCategory === "all" || activeCategory === groupCat;
        const groupItems = Array.from(group.querySelectorAll(".faq-item"));
        let groupVisibleCount = 0;

        groupItems.forEach((item) => {
          const text = item.textContent.toLowerCase();
          const matchesQuery = !query || text.includes(query);
          const show = catMatches && matchesQuery;
          item.hidden = !show;
          if (show) {
            groupVisibleCount++;
            totalMatches++;
            if (query) setAccordionState(item, true);
          }
        });

        group.hidden = groupVisibleCount === 0;
      });

      if (emptyEl) emptyEl.hidden = totalMatches > 0;
      if (statusEl) {
        if (query) {
          statusEl.textContent = `Showing ${totalMatches} ${totalMatches === 1 ? "result" : "results"} for "${searchInput.value.trim()}".`;
        } else {
          statusEl.textContent = "";
        }
      }
    };

    catPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        activeCategory = pill.getAttribute("data-category") || "all";
        catPills.forEach((p) => p.classList.toggle("is-active", p === pill));
        filterFaqs();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", filterFaqs);
    }

    const resetSearch = () => {
      if (searchInput) searchInput.value = "";
      activeCategory = "all";
      catPills.forEach((p) => p.classList.toggle("is-active", p.getAttribute("data-category") === "all"));
      filterFaqs();
      searchInput?.focus();
    };

    clearBtn?.addEventListener("click", resetSearch);
    emptyResetBtn?.addEventListener("click", resetSearch);
  }

  /* ========================================================================
     2. Help Centre Page: Search, Categories & Hash-Routed Article Reader
     ======================================================================== */
  const helpPage = document.querySelector("[data-help-page]");
  if (helpPage) {
    const articlesData = {
      "getting-started-overview": {
        category: "Getting Started",
        readTime: "2 min read",
        title: "Welcome to Montrack: How manual budgeting works",
        intro: "Learn how Montrack helps you plan monthly budgets and track everyday spending without linking a bank account.",
        prereqs: "An Android smartphone running Android 8.0 or higher.",
        steps: [
          "Install Montrack from the official Google Play Store listing.",
          "Open the app and review your Home dashboard showing Current Balance, Income, and Expense totals.",
          "Create your first budget (such as Groceries or a dedicated trip budget) with a target amount.",
          "Tap + Add Transaction whenever you spend or receive money to keep your balance up to date."
        ],
        tip: "Montrack never asks for bank logins, debit card numbers, or OTPs. Your entries stay under your direct control.",
        troubleshooting: "If you cannot find Montrack on Google Play yet, the app may be in pre-launch or regional rollout. Check the Download section on the home page for the latest status.",
        related: ["create-first-budget", "log-expense-seconds"]
      },
      "install-android-app": {
        category: "Getting Started",
        readTime: "2 min read",
        title: "Installing Montrack on Android",
        intro: "Step-by-step instructions to download and verify the official Montrack app on your Android phone.",
        prereqs: "A Google account signed into the Google Play Store.",
        steps: [
          "Tap any 'Get it on Google Play' button on the Montrack website.",
          "Confirm the listing developer and app name say Montrack.",
          "Tap Install and wait for the download to complete over Wi-Fi or mobile data.",
          "Open Montrack from your home screen—no account registration wall blocks you from exploring."
        ],
        tip: "Bookmark the official Montrack website so you always reach the authentic Play Store listing.",
        troubleshooting: "If Google Play shows 'Pending', pause other app downloads, switch to a stable Wi-Fi connection, and retry.",
        related: ["getting-started-overview", "app-not-loading"]
      },
      "create-first-budget": {
        category: "Budgets & Categories",
        readTime: "3 min read",
        title: "Creating monthly and trip budgets",
        intro: "Set clear spending limits for recurring monthly bills or one-off trips like your next vacation.",
        prereqs: "None—you can create budgets right from the Home screen.",
        steps: [
          "On the Home screen, scroll to 'Your Budgets' and tap 'View All' or create a new budget.",
          "Name your budget (for example, 'Manali Trip' or 'Household Expenses') and choose an icon.",
          "Enter your total budget limit (e.g., ₹25,000).",
          "Watch the progress bar fill automatically as you log expenses against that budget."
        ],
        tip: "Use separate budgets for trips or events so irregular expenses don't distort your regular monthly spending.",
        troubleshooting: "If your available balance looks off, check whether an expense was logged under 'All Accounts' or assigned to a different budget.",
        related: ["custom-categories", "read-weekly-charts"]
      },
      "custom-categories": {
        category: "Budgets & Categories",
        readTime: "2 min read",
        title: "Organizing spending with custom categories",
        intro: "Group your transactions into meaningful categories like Groceries, Shopping, Travel, Dining Out, and Utilities.",
        prereqs: "Montrack installed on your Android device.",
        steps: [
          "When adding a transaction, tap the Category selector to open 'All Category & Budget'.",
          "Pick from built-in categories including Groceries, Shopping, Household Expenses, Travel, Entertainment, Dining Out, Utilities, Healthcare, Education, Transportation, Savings, Personal Care, Insurance, or Gifts & Donations.",
          "Tap '+ Add New Category' at the top of the sheet to create a category tailored to your life.",
          "Save your transaction to include it in your By Category breakdown."
        ],
        tip: "Keep your category list focused (6–10 active categories) so your category chart stays easy to scan.",
        troubleshooting: "If a new category doesn't appear immediately in the chart, ensure at least one transaction is assigned to it.",
        related: ["log-expense-seconds", "read-weekly-charts"]
      },
      "log-expense-seconds": {
        category: "Logging Transactions",
        readTime: "2 min read",
        title: "How to log an expense, income, or transfer in seconds",
        intro: "Record daily cash, UPI, or card spends manually in under five seconds using the Add New Transaction screen.",
        prereqs: "None.",
        steps: [
          "Tap '+ Add Transaction' on the Home screen.",
          "Select the transaction type tab at the top: Expense, Income, or Transfer.",
          "Enter the amount, select a category, and optionally link it to a budget.",
          "Save the entry—your Current Balance and budget progress update immediately."
        ],
        tip: "Log small daily spends (like coffee, groceries, or cab rides) right away so nothing is forgotten at the end of the day.",
        troubleshooting: "Accidentally logged an expense as income? Open the transaction from 'Transactions' and switch its type or delete and re-enter it.",
        related: ["create-first-budget", "custom-categories"]
      },
      "filter-and-review-transactions": {
        category: "Logging Transactions",
        readTime: "2 min read",
        title: "Filtering and reviewing past transactions",
        intro: "Find specific entries by month, account, or category using Montrack's built-in filters.",
        prereqs: "At least one logged transaction.",
        steps: [
          "Use the 'This Month' and 'All Accounts' dropdown pills near the top of the Home screen.",
          "Open 'All Transactions' inside any budget to view itemized entries with timestamps and payment mode (e.g., Cash or Bank Transfer).",
          "Tap 'Filter' to narrow down by date range or category."
        ],
        tip: "Reviewing transactions once a week on Sunday evening takes two minutes and prevents month-end surprises.",
        troubleshooting: "If a transaction seems missing, verify the month filter at the top is set to the correct month.",
        related: ["read-weekly-charts", "log-expense-seconds"]
      },
      "read-weekly-charts": {
        category: "Analytics & Insights",
        readTime: "3 min read",
        title: "Understanding weekly bar charts and category breakdowns",
        intro: "Spot high-spend days and top spending categories at a glance with Montrack's visual analytics.",
        prereqs: "A few days of logged expenses.",
        steps: [
          "Open the Analytics view or tap into a budget to inspect the 'By Weeks' bar chart.",
          "Use the '< 1 Oct - 7 Oct >' arrows to step forward or backward week by week.",
          "Check 'Total Spendings' at the bottom of the card to compare week-over-week totals.",
          "Switch to 'By Category' to see the color-coded stacked bar and per-category rupee totals."
        ],
        tip: "Look for tall bars on specific weekdays (such as weekends or commute days) to identify easy savings.",
        troubleshooting: "Bars only reflect expenses within the selected week window; use the date arrows if your entries fall in another week.",
        related: ["create-first-budget", "custom-categories"]
      },
      "privacy-no-bank-link": {
        category: "Privacy & Data",
        readTime: "3 min read",
        title: "Why Montrack never asks for bank logins or OTPs",
        intro: "Understand how Montrack protects your privacy on both the Android app and this website.",
        prereqs: "None.",
        steps: [
          "Montrack is 100% manual entry—we never connect to bank APIs, net-banking portals, or SMS inboxes.",
          "On this website, we do not set advertising or analytics tracking cookies in v1.",
          "Read our Privacy Policy and Cookie Policy for full details under India's DPDP Act, 2023."
        ],
        tip: "You can review or request deletion of any email address submitted to updates by contacting privacy@montrack.app.",
        troubleshooting: "Never share your bank PIN or OTP with anyone claiming to represent Montrack—Montrack will never ask for them.",
        related: ["getting-started-overview", "report-technical-issue"]
      },
      "app-not-loading": {
        category: "Troubleshooting",
        readTime: "2 min read",
        title: "Fixing display or loading issues on mobile browsers",
        intro: "Quick steps if the Montrack website looks misaligned or fails to load inside an in-app browser.",
        prereqs: "An active internet connection.",
        steps: [
          "If you opened the link inside Instagram or WhatsApp, tap the menu icon and choose 'Open in Chrome' or 'Open in Browser'.",
          "Refresh the page and ensure JavaScript is enabled for interactive search and accordions.",
          "Clear your browser cache if an older stylesheet appears cached."
        ],
        tip: "The Montrack website is tested for Android Chrome (360px+ viewports) and desktop browsers.",
        troubleshooting: "If the issue persists, note your browser version and reach out via email.",
        related: ["install-android-app", "report-technical-issue"]
      },
      "report-technical-issue": {
        category: "Troubleshooting",
        readTime: "2 min read",
        title: "How to report a bug or contact support",
        intro: "Share the right details with our team so we can investigate and fix technical issues quickly.",
        prereqs: "Your device model and a brief description of what happened.",
        steps: [
          "Note your device model (for example, Pixel 7 or Galaxy A54) and Android or browser version.",
          "Write down the steps that led to the issue and what you expected to happen.",
          "Email those details (plus a screenshot if helpful) to support@montrack.app."
        ],
        tip: "Never include sensitive personal or banking details in support emails.",
        troubleshooting: "For privacy or DPDP Act data requests, write directly to privacy@montrack.app.",
        related: ["app-not-loading", "privacy-no-bank-link"]
      }
    };

    const searchInput = document.getElementById("help-search");
    const clearBtn = document.getElementById("help-search-clear");
    const statusEl = document.getElementById("help-search-status");
    const emptyEl = document.getElementById("help-empty");
    const emptyResetBtn = document.getElementById("help-empty-reset");
    const browseView = document.getElementById("help-browse-view");
    const readerView = document.getElementById("help-reader-view");
    const catCards = Array.from(helpPage.querySelectorAll(".help-cat-card[data-category]"));
    const catPills = Array.from(helpPage.querySelectorAll(".support-pill[data-category]"));
    const articleCards = Array.from(helpPage.querySelectorAll(".help-article-card[data-article]"));

    let activeCategory = "all";

    const openArticle = (slug, pushHash = true) => {
      const data = articlesData[slug];
      if (!data || !browseView || !readerView) return;

      document.getElementById("reader-category").textContent = data.category;
      document.getElementById("reader-time").textContent = data.readTime;
      document.getElementById("reader-title").textContent = data.title;
      document.getElementById("reader-intro").textContent = data.intro;
      document.getElementById("reader-prereqs").textContent = data.prereqs;

      const stepsList = document.getElementById("reader-steps");
      stepsList.innerHTML = "";
      data.steps.forEach((step) => {
        const li = document.createElement("li");
        li.textContent = step;
        stepsList.appendChild(li);
      });

      document.getElementById("reader-tip").textContent = data.tip;
      document.getElementById("reader-troubleshooting").textContent = data.troubleshooting;

      const relatedWrap = document.getElementById("reader-related-list");
      relatedWrap.innerHTML = "";
      data.related.forEach((relSlug) => {
        const rel = articlesData[relSlug];
        if (!rel) return;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "support-pill";
        btn.textContent = rel.title;
        btn.addEventListener("click", () => openArticle(relSlug, true));
        relatedWrap.appendChild(btn);
      });

      // Reset feedback UI
      const fbStatus = document.getElementById("reader-feedback-status");
      if (fbStatus) fbStatus.textContent = "";
      readerView.querySelectorAll(".help-feedback-btn").forEach((b) => b.classList.remove("is-selected"));

      browseView.hidden = true;
      readerView.hidden = false;
      if (pushHash) {
        history.pushState({ article: slug }, "", `#article/${slug}`);
      }
      readerView.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const closeReader = (pushHash = true) => {
      if (!browseView || !readerView) return;
      readerView.hidden = true;
      browseView.hidden = false;
      if (pushHash && location.hash.startsWith("#article/")) {
        history.pushState({}, "", location.pathname);
      }
    };

    document.getElementById("reader-back-btn")?.addEventListener("click", () => closeReader(true));

    readerView?.querySelectorAll(".help-feedback-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        readerView.querySelectorAll(".help-feedback-btn").forEach((b) => b.classList.remove("is-selected"));
        btn.classList.add("is-selected");
        const val = btn.getAttribute("data-feedback");
        const fbStatus = document.getElementById("reader-feedback-status");
        if (fbStatus) {
          fbStatus.textContent =
            val === "yes"
              ? "Thanks for letting us know this guide helped."
              : "Thanks for the feedback. Email support@montrack.app if you still need a hand.";
        }
      });
    });

    articleCards.forEach((card) => {
      card.addEventListener("click", () => {
        const slug = card.getAttribute("data-article");
        if (slug) openArticle(slug, true);
      });
    });

    const filterArticles = () => {
      const query = (searchInput?.value || "").trim().toLowerCase();
      if (clearBtn) clearBtn.hidden = query.length === 0;
      if (!readerView?.hidden && query.length > 0) closeReader(true);

      let matches = 0;
      articleCards.forEach((card) => {
        const slug = card.getAttribute("data-article");
        const cat = card.getAttribute("data-category");
        const data = articlesData[slug];
        const searchable = `${data.title} ${data.intro} ${data.category} ${data.steps.join(" ")} ${data.tip}`.toLowerCase();

        const catMatch = activeCategory === "all" || activeCategory === cat;
        const queryMatch = !query || searchable.includes(query);
        const show = catMatch && queryMatch;
        card.hidden = !show;
        if (show) matches++;
      });

      if (emptyEl) emptyEl.hidden = matches > 0;
      if (statusEl) {
        statusEl.textContent = query
          ? `Found ${matches} ${matches === 1 ? "article" : "articles"} matching "${searchInput.value.trim()}".`
          : "";
      }
    };

    const selectCategory = (cat) => {
      activeCategory = cat;
      catPills.forEach((p) => p.classList.toggle("is-active", p.getAttribute("data-category") === cat));
      closeReader(true);
      filterArticles();
      document.getElementById("help-articles-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    catPills.forEach((pill) => {
      pill.addEventListener("click", () => selectCategory(pill.getAttribute("data-category") || "all"));
    });

    catCards.forEach((card) => {
      card.addEventListener("click", () => selectCategory(card.getAttribute("data-category") || "all"));
    });

    searchInput?.addEventListener("input", filterArticles);

    const resetHelp = () => {
      if (searchInput) searchInput.value = "";
      activeCategory = "all";
      catPills.forEach((p) => p.classList.toggle("is-active", p.getAttribute("data-category") === "all"));
      filterArticles();
      searchInput?.focus();
    };

    clearBtn?.addEventListener("click", resetHelp);
    emptyResetBtn?.addEventListener("click", resetHelp);

    // Handle browser back/forward and direct #article/... URLs
    const syncHash = () => {
      if (location.hash.startsWith("#article/")) {
        const slug = location.hash.replace("#article/", "");
        if (articlesData[slug]) {
          openArticle(slug, false);
          return;
        }
      }
      closeReader(false);
    };

    window.addEventListener("popstate", syncHash);
    window.addEventListener("hashchange", syncHash);
    syncHash();
  }
});
