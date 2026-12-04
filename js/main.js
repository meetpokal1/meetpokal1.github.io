/**
 * Main Application Logic
 * Mobile navigation, table filters, config sync, accessible interactions.
 */
document.addEventListener("DOMContentLoaded", () => {
  initScrollProgress();
  initPointerSpotlights();
  initCopyrightYear();
  initMobileNav();
  initGstTableFilter();
  applySiteConfig();
  initResumeViewer();
  initScrollSpy();
  initBackToTop();
  initLightbox();
  initPbiToggleButton();
  initTableauSwitcher();
});

/**
 * Mobile navigation with keyboard Escape & click-outside dismiss
 */
function initMobileNav() {
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (!toggleBtn || !navMenu) return;

  function closeMenu() {
    toggleBtn.setAttribute("aria-expanded", "false");
    navMenu.classList.remove("is-open");
  }

  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    toggleBtn.setAttribute("aria-expanded", String(!isExpanded));
    navMenu.classList.toggle("is-open", !isExpanded);
  });

  // Close when clicking any nav link
  navMenu.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Close when pressing Escape key (WCAG 2.1 SC 2.1.2)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navMenu.classList.contains("is-open")) {
      closeMenu();
      toggleBtn.focus();
    }
  });

  // Close when clicking outside header/menu
  document.addEventListener("click", (e) => {
    if (navMenu.classList.contains("is-open") && !navMenu.contains(e.target) && e.target !== toggleBtn) {
      closeMenu();
    }
  });
}

/**
 * Interactive filter for the authentic GST reconciliation sample table
 */
function initGstTableFilter() {
  const panel = document.querySelector('[data-ui="gst-workbench"]');
  if (!panel) return;
  const filterBtns = panel.querySelectorAll(".filter-btn");
  const tableRows = panel.querySelectorAll(".data-table tbody tr");

  if (filterBtns.length === 0 || tableRows.length === 0) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filterType = btn.getAttribute("data-filter");

      tableRows.forEach((row) => {
        if (filterType === "all") {
          row.classList.remove("is-hidden");
        } else if (filterType === "mismatch") {
          if (row.classList.contains("mismatch-row")) {
            row.classList.remove("is-hidden");
          } else {
            row.classList.add("is-hidden");
          }
        } else if (filterType === "ok") {
          if (!row.classList.contains("mismatch-row")) {
            row.classList.remove("is-hidden");
          } else {
            row.classList.add("is-hidden");
          }
        }
      });
    });
  });
}

/**
 * Sync UI with centralized SITE_CONFIG from config.js
 * Cleanly hides empty contact details without displaying visible placeholders.
 */
function applySiteConfig() {
  if (typeof SITE_CONFIG === "undefined") return;

  // 1. LinkedIn handling
  const linkedinLinks = document.querySelectorAll('[data-config="linkedin"]');
  linkedinLinks.forEach((el) => {
    if (SITE_CONFIG.profile.linkedinUrl && SITE_CONFIG.profile.linkedinUrl.trim() !== "") {
      el.href = SITE_CONFIG.profile.linkedinUrl;
      el.style.display = "";
      el.removeAttribute("aria-hidden");
    } else {
      el.style.display = "none";
      el.setAttribute("aria-hidden", "true");
      el.removeAttribute("href");
    }
  });

  // 2. Email handling
  const emailLinks = document.querySelectorAll('[data-config="email"]');
  emailLinks.forEach((el) => {
    if (SITE_CONFIG.profile.email && SITE_CONFIG.profile.email.trim() !== "") {
      el.href = `mailto:${SITE_CONFIG.profile.email}`;
      el.style.display = "";
      el.removeAttribute("aria-hidden");
      const span = el.querySelector("span");
      if (span && el.closest(".contact-channels")) {
        span.textContent = SITE_CONFIG.profile.email;
      }
    } else {
      el.style.display = "none";
      el.setAttribute("aria-hidden", "true");
      el.removeAttribute("href");
    }
  });

  // 3. Phone handling
  const phoneLinks = document.querySelectorAll('[data-config="phone"]');
  phoneLinks.forEach((el) => {
    if (SITE_CONFIG.profile.phone && SITE_CONFIG.profile.phone.trim() !== "") {
      const cleanTel = SITE_CONFIG.profile.phone.replace(/[^+\d]/g, "");
      el.href = `tel:${cleanTel}`;
      el.style.display = "";
      el.removeAttribute("aria-hidden");
      const span = el.querySelector("span");
      if (span && el.closest(".contact-channels")) {
        span.textContent = SITE_CONFIG.profile.phone;
      }
    } else {
      el.style.display = "none";
      el.setAttribute("aria-hidden", "true");
      el.removeAttribute("href");
    }
  });

  // 4. Resume link handling: show the configured resume without an extra HEAD request.
  // Some static hosting or caching layers can reject HEAD while the PDF remains reachable.
  const basePrefix = document.body?.dataset.basePath || "";
  const resumeButtons = document.querySelectorAll('[data-config="resume"]');
  resumeButtons.forEach((btn) => {
    if (SITE_CONFIG.profile.resumeAvailable && SITE_CONFIG.profile.resumeUrl) {
      const url = SITE_CONFIG.profile.resumeUrl;
      btn.href = /^(https?:|\/|\.\.\/)/.test(url) ? url : `${basePrefix}${url}`;
      btn.style.display = "";
      btn.removeAttribute("aria-hidden");
      btn.removeAttribute("aria-disabled");
    } else {
      btn.style.display = "none";
      btn.setAttribute("aria-hidden", "true");
      btn.removeAttribute("href");
    }
  });

  // 5. GitHub profile link
  const githubLinks = document.querySelectorAll('[data-config="github"]');
  githubLinks.forEach((el) => {
    if (SITE_CONFIG.profile.githubUrl) {
      el.href = SITE_CONFIG.profile.githubUrl;
    }
  });

  // 6. Deloitte Australia Job Simulation Credential
  const deloitteCredentials = document.querySelectorAll('[data-config="credential-deloitte"]');
  deloitteCredentials.forEach((el) => {
    const url = SITE_CONFIG.credentials?.deloitteForageUrl;
    if (url && url.trim() !== "") {
      el.style.display = "";
      el.removeAttribute("aria-hidden");
      const link = el.querySelector("a");
      if (link) {
        link.href = url;
        link.removeAttribute("aria-hidden");
      }
    } else {
      el.style.display = "none";
      el.setAttribute("aria-hidden", "true");
      const link = el.querySelector("a");
      if (link) link.removeAttribute("href");
    }
  });

  // 7. Tableau Public and Power BI links
  const tableauLinks = document.querySelectorAll('[data-config="tableau"]');
  tableauLinks.forEach((el) => {
    const url = SITE_CONFIG.profile.tableauPublicUrl;
    if (url && url.trim() !== "") {
      el.href = url;
      el.style.display = "";
      el.removeAttribute("aria-hidden");
    } else {
      el.style.display = "none";
      el.setAttribute("aria-hidden", "true");
      el.removeAttribute("href");
    }
  });

  const powerbiLinks = document.querySelectorAll('[data-config="powerbi"]');
  powerbiLinks.forEach((el) => {
    const url = SITE_CONFIG.profile.powerBiUrl;
    if (url && url.trim() !== "") {
      el.href = url;
      el.style.display = "";
      el.removeAttribute("aria-hidden");
    } else {
      el.style.display = "none";
      el.setAttribute("aria-hidden", "true");
      el.removeAttribute("href");
    }
  });

  // 8. LeetCode and HackerRank links
  const leetcodeLinks = document.querySelectorAll('[data-config="leetcode"]');
  leetcodeLinks.forEach((el) => {
    const url = SITE_CONFIG.profile.leetcodeUrl;
    if (url && url.trim() !== "") {
      el.href = url;
      el.style.display = "";
      el.removeAttribute("aria-hidden");
    } else {
      el.style.display = "none";
      el.setAttribute("aria-hidden", "true");
      el.removeAttribute("href");
    }
  });

  const hackerrankLinks = document.querySelectorAll('[data-config="hackerrank"]');
  hackerrankLinks.forEach((el) => {
    const url = SITE_CONFIG.profile.hackerrankUrl;
    if (url && url.trim() !== "") {
      el.href = url;
      el.style.display = "";
      el.removeAttribute("aria-hidden");
    } else {
      el.style.display = "none";
      el.setAttribute("aria-hidden", "true");
      el.removeAttribute("href");
    }
  });
  // 9. Project demo links: URLs and visibility come from the project registry.
  const projectDemoLinks = document.querySelectorAll("[data-project-demo]");
  projectDemoLinks.forEach((link) => {
    const projectId = link.dataset.projectDemo;
    const project = SITE_CONFIG.projects?.find((item) => item.id === projectId);
    const url = project?.demoUrl;

    if (url && url.trim() !== "") {
      link.href = url;
      link.style.display = "";
      link.removeAttribute("aria-hidden");
      link.removeAttribute("aria-disabled");
    } else {
      link.style.display = "none";
      link.setAttribute("aria-hidden", "true");
      link.setAttribute("aria-disabled", "true");
      link.removeAttribute("href");
    }
  });
}

/**
 * ScrollSpy to highlight active navigation link using aria-current="location"
 */
function initScrollSpy() {
  const navLinks = Array.from(
    document.querySelectorAll(".nav-menu .nav-link[href^='#'], .case-toc-link[href^='#']")
  );
  if (!("IntersectionObserver" in window) || navLinks.length === 0) return;

  const spyTargets = new Map();
  navLinks.forEach((link) => {
    const id = link.getAttribute("href").slice(1);
    const el = document.getElementById(id);
    if (!el) return;
    // If the anchor is a zero-size marker span inside a section wrapper, observe its container
    const observed =
      id === "matrix" && el.closest(".approach-workflow-container")
        ? el.closest(".approach-workflow-container")
        : el;
    spyTargets.set(observed, `#${id}`);
  });

  if (spyTargets.size === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const activeHref = spyTargets.get(entry.target);
          if (!activeHref) return;
          navLinks.forEach((link) => {
            if (link.getAttribute("href") === activeHref) {
              link.setAttribute("aria-current", "location");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        }
      });
    },
    {
      rootMargin: "-20% 0px -70% 0px"
    }
  );

  spyTargets.forEach((_, el) => observer.observe(el));
}

/**
 * Floating Back to Top control (Being Brute Inspiration)
 * Displays after 400px of scrolling, supports smooth scroll and reduced-motion
 */
function initBackToTop() {
  const btn = document.getElementById("toTop");
  if (!btn) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  window.addEventListener(
    "scroll",
    () => {
      btn.classList.toggle("visible", window.scrollY > 400);
    },
    { passive: true }
  );

  btn.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    const topTarget = document.getElementById("top") || document.querySelector("header");
    if (topTarget) {
      topTarget.setAttribute("tabindex", "-1");
      topTarget.focus({ preventScroll: true });
    }
  });
}





/**
 * Reading progress indicator directly below the sticky navigation.
 * Uses requestAnimationFrame to keep scroll updates lightweight.
 */
function initScrollProgress() {
  const fill = document.getElementById("reading-progress-fill");
  if (!fill) return;

  let framePending = false;

  function updateProgress() {
    const root = document.documentElement;
    const scrollableHeight = root.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0
      ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
      : 0;

    fill.style.transform = `scaleX(${progress})`;
    framePending = false;
  }

  function scheduleUpdate() {
    if (framePending) return;
    framePending = true;
    window.requestAnimationFrame(updateProgress);
  }

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate, { passive: true });
  updateProgress();
}

/**
 * Cursor-following warm spotlight for selected project and information cards.
 * Only enabled for mouse/trackpad-like pointers; touch interactions are unchanged.
 */
function initPointerSpotlights() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const targets = document.querySelectorAll(
    ".project-case-study, .project-overview-card, .case-next-card, .tier2-card, .philosophy-card, .hero-status-panel, " +
    ".progression-step-card, .credential-card, .location-alignment-card, .internship-focus-card, " +
    ".skill-tier-card, .roadmap-card"
  );

  targets.forEach((card) => {
    card.classList.add("spotlight-card");

    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
      card.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
    }, { passive: true });

    card.addEventListener("pointerleave", () => {
      card.style.removeProperty("--spotlight-x");
      card.style.removeProperty("--spotlight-y");
    });
  });
}

/** Keep the copyright year current while providing a static HTML fallback. */
function initCopyrightYear() {
  const year = document.getElementById("copyright-year");
  if (year) year.textContent = String(new Date().getFullYear());
}


/**
 * Accessible modal lightbox for project screenshots and evidence
 * Generalized for InsightFlow and MarketPulse India gallery groups.
 */
function initLightbox() {
  const modal = document.getElementById("image-lightbox");
  if (!modal) return;

  const backdrop = modal.querySelector(".lightbox-backdrop");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  const imgEl = document.getElementById("lightbox-img");
  const titleEl = document.getElementById("lightbox-title");
  const captionEl = document.getElementById("lightbox-caption");
  const counterEl = document.getElementById("lightbox-counter");
  const sourceLinkEl = document.getElementById("lightbox-source-link");

  let galleryItems = [];
  let currentIndex = 0;
  let lastActiveElement = null;

  function renderItem(index) {
    if (index < 0 || index >= galleryItems.length) return;
    currentIndex = index;
    const item = galleryItems[index];

    imgEl.src = item.src;
    imgEl.alt = item.alt;
    titleEl.textContent = item.title;
    captionEl.textContent = item.caption;
    counterEl.textContent = `${index + 1} / ${galleryItems.length}`;
    if (sourceLinkEl) {
      sourceLinkEl.href = item.src;
    }

    // Preload next and previous images
    if (galleryItems.length > 1) {
      const nextIdx = (index + 1) % galleryItems.length;
      const prevIdx = (index - 1 + galleryItems.length) % galleryItems.length;
      if (galleryItems[nextIdx]?.src) new Image().src = galleryItems[nextIdx].src;
      if (galleryItems[prevIdx]?.src) new Image().src = galleryItems[prevIdx].src;
    }
  }

  function openLightbox(groupName, initialIndexOrTrigger) {
    lastActiveElement = document.activeElement;

    // Collect all triggers matching this group
    const groupTriggers = Array.from(document.querySelectorAll(`[data-lightbox="${groupName}"]`));
    if (groupTriggers.length === 0) return;

    galleryItems = groupTriggers.map((t) => ({
      trigger: t,
      src: t.getAttribute("href") || t.dataset.src,
      title: t.dataset.title || t.getAttribute("aria-label") || "",
      caption: t.dataset.caption || "",
      alt: t.querySelector("img")?.getAttribute("alt") || t.dataset.title || "Screenshot preview",
    }));

    let idx = 0;
    if (typeof initialIndexOrTrigger === "number") {
      idx = Math.max(0, Math.min(initialIndexOrTrigger, galleryItems.length - 1));
    } else if (initialIndexOrTrigger) {
      idx = groupTriggers.indexOf(initialIndexOrTrigger);
      if (idx === -1) idx = 0;
    }

    renderItem(idx);
    modal.removeAttribute("hidden");
    modal.classList.add("is-active");
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    modal.classList.remove("is-active");
    modal.setAttribute("hidden", "true");
    document.body.style.overflow = "";
    if (lastActiveElement && typeof lastActiveElement.focus === "function") {
      lastActiveElement.focus();
    }
  }

  function showNext() {
    if (galleryItems.length === 0) return;
    renderItem((currentIndex + 1) % galleryItems.length);
  }

  function showPrev() {
    if (galleryItems.length === 0) return;
    renderItem((currentIndex - 1 + galleryItems.length) % galleryItems.length);
  }

  // Delegated click handler for triggers (supports direct triggers and preview switcher anchors)
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-lightbox], [data-lightbox-target]");
    if (!trigger) return;

    e.preventDefault();
    const groupName = trigger.dataset.lightboxTarget || trigger.dataset.lightbox || "default";
    const explicitIdx = trigger.dataset.index !== undefined ? parseInt(trigger.dataset.index, 10) : undefined;
    openLightbox(groupName, explicitIdx !== undefined ? explicitIdx : trigger);
  });

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (backdrop) backdrop.addEventListener("click", closeLightbox);
  if (nextBtn) nextBtn.addEventListener("click", showNext);
  if (prevBtn) prevBtn.addEventListener("click", showPrev);

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("is-active")) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeLightbox();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      showNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      showPrev();
    } else if (e.key === "Tab") {
      // Focus trap within modal
      const focusables = modal.querySelectorAll('button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (focusables.length === 0) return;
      const firstEl = focusables[0];
      const lastEl = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    }
  });
}

/**
 * Wire expandable disclosure action buttons and navbar anchors
 */
function initPbiToggleButton() {
  function wireDisclosure(btnId, disclosureId) {
    const btn = document.getElementById(btnId);
    const disclosure = document.getElementById(disclosureId);
    if (!btn || !disclosure) return;

    btn.addEventListener("click", (e) => {
      e.preventDefault();
      disclosure.open = true;
      btn.setAttribute("aria-expanded", "true");

      const nav = document.querySelector(".site-header");
      const navH = nav ? nav.offsetHeight : 60;
      const y = disclosure.getBoundingClientRect().top + window.pageYOffset - navH - 16;
      window.scrollTo({ top: y, behavior: "smooth" });

      const summary = disclosure.querySelector("summary");
      if (summary) summary.focus({ preventScroll: true });
    });

    disclosure.addEventListener("toggle", () => {
      btn.setAttribute("aria-expanded", String(disclosure.open));
    });
  }

  wireDisclosure("btn-toggle-pbi", "insightflow-pbi-disclosure");
  wireDisclosure("btn-toggle-mp-streamlit", "marketpulse-streamlit-disclosure");
  wireDisclosure("btn-toggle-mp-arch", "marketpulse-arch-disclosure");
  wireDisclosure("btn-toggle-mp-methodology", "marketpulse-methodology-disclosure");
  wireDisclosure("btn-toggle-ma-gallery", "mumbai-airwatch-gallery-disclosure");
  wireDisclosure("btn-toggle-ma-methodology", "mumbai-airwatch-methodology-disclosure");

  // Handle navbar link to #technical-systems
  const navSystemsLink = document.querySelector('a[href="#technical-systems"]');
  const blueprintDisclosure = document.getElementById("technical-systems");
  if (navSystemsLink && blueprintDisclosure) {
    navSystemsLink.addEventListener("click", () => {
      blueprintDisclosure.open = true;
      const nav = document.querySelector(".site-header");
      const navH = nav ? nav.offsetHeight : 60;
      setTimeout(() => {
        const y = blueprintDisclosure.getBoundingClientRect().top + window.pageYOffset - navH - 16;
        window.scrollTo({ top: y, behavior: "smooth" });
        blueprintDisclosure.querySelector("summary")?.focus({ preventScroll: true });
      }, 60);
    });
  }
}

/**
 * Accessible interactive switcher for MarketPulse India's 4 Tableau Public dashboards
 */
function initTableauSwitcher() {
  const switcher = document.querySelector('[data-ui="tableau-switcher"]');
  if (!switcher) return;

  const tabBtns = Array.from(switcher.querySelectorAll(".tableau-tab-btn"));
  const previewImg = document.getElementById("tableau-preview-img");
  const previewLightbox = document.getElementById("tableau-preview-lightbox");
  const browserAddress = document.getElementById("tableau-browser-address");
  const captionText = switcher.querySelector(".caption-text");

  if (tabBtns.length === 0 || !previewImg || !previewLightbox) return;

  function switchTab(index, shouldFocus = false) {
    if (index < 0 || index >= tabBtns.length) return;
    const btn = tabBtns[index];

    tabBtns.forEach((b, i) => {
      const isTarget = i === index;
      b.classList.toggle("is-active", isTarget);
      b.setAttribute("aria-selected", String(isTarget));
      b.setAttribute("tabindex", isTarget ? "0" : "-1");
    });

    const src = btn.dataset.src;
    const address = btn.dataset.address;
    const caption = btn.dataset.caption;
    const title = btn.dataset.title;

    if (previewImg) {
      previewImg.src = src;
      previewImg.alt = title;
    }
    if (browserAddress && address) {
      browserAddress.textContent = address;
    }
    if (captionText && caption) {
      captionText.textContent = caption;
    }
    if (previewLightbox) {
      previewLightbox.href = src;
      previewLightbox.dataset.title = title;
      previewLightbox.dataset.caption = caption;
      previewLightbox.dataset.index = String(index);
    }

    if (shouldFocus) {
      btn.focus();
    }
  }

  tabBtns.forEach((btn, index) => {
    btn.addEventListener("click", () => switchTab(index));

    btn.addEventListener("keydown", (e) => {
      let targetIndex = -1;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        targetIndex = (index + 1) % tabBtns.length;
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        targetIndex = (index - 1 + tabBtns.length) % tabBtns.length;
      } else if (e.key === "Home") {
        targetIndex = 0;
      } else if (e.key === "End") {
        targetIndex = tabBtns.length - 1;
      }

      if (targetIndex !== -1) {
        e.preventDefault();
        switchTab(targetIndex, true);
      }
    });
  });
}


/**
 * Shared accessible PDF viewer used by every existing resume link.
 * Uses the browser's native PDF renderer; no PDF library or canvas recreation.
 */
function initResumeViewer() {
  const modal = document.getElementById("resume-viewer");
  if (!modal) return;

  const dialog = modal.querySelector(".resume-viewer-dialog");
  const frame = document.getElementById("resume-viewer-frame");
  const closeBtn = document.getElementById("resume-viewer-close");
  const downloadBtn = document.getElementById("resume-viewer-download");
  const openBtn = document.getElementById("resume-viewer-open");
  const directLink = document.getElementById("resume-viewer-direct");
  const backdrop = modal.querySelector("[data-resume-close]");
  const openers = Array.from(document.querySelectorAll('[data-config="resume"]'));
  const body = document.body;
  const root = document.documentElement;
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");

  if (!dialog || !frame || !closeBtn || openers.length === 0) return;

  let isOpen = false;
  let returnFocusElement = null;
  let savedScrollY = 0;
  let savedBodyStyles = null;
  let savedRootOverflow = "";
  let savedInertStates = [];

  function getPdfUrl(trigger) {
    const basePrefix = document.body?.dataset.basePath || "";
    const configuredUrl =
      typeof SITE_CONFIG !== "undefined" &&
      SITE_CONFIG.profile &&
      SITE_CONFIG.profile.resumeUrl;
    const resolvedConfigured =
      configuredUrl && !/^(https?:|\/|\.\.\/)/.test(configuredUrl)
        ? `${basePrefix}${configuredUrl}`
        : configuredUrl;
    return trigger.getAttribute("href") || resolvedConfigured || "";
  }

  function lockBackground() {
    savedScrollY = window.scrollY || root.scrollTop || 0;
    savedBodyStyles = {
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      overflow: body.style.overflow
    };
    savedRootOverflow = root.style.overflow;

    body.style.position = "fixed";
    body.style.top = "-" + savedScrollY + "px";
    body.style.width = "100%";
    body.style.overflow = "hidden";
    root.style.overflow = "hidden";

    savedInertStates = Array.from(body.children)
      .filter((element) => element !== modal)
      .map((element) => ({ element, inert: element.inert }));
    savedInertStates.forEach(({ element }) => {
      element.inert = true;
    });
  }

  function unlockBackground() {
    savedInertStates.forEach(({ element, inert }) => {
      element.inert = inert;
    });
    savedInertStates = [];

    if (savedBodyStyles) {
      body.style.position = savedBodyStyles.position;
      body.style.top = savedBodyStyles.top;
      body.style.width = savedBodyStyles.width;
      body.style.overflow = savedBodyStyles.overflow;
    }
    root.style.overflow = savedRootOverflow;
    window.scrollTo(0, savedScrollY);
  }

  function openViewer(trigger) {
    const pdfUrl = getPdfUrl(trigger);
    if (!pdfUrl) return;

    const cleanUrl = pdfUrl.split("#")[0];
    const fileName = cleanUrl.split("/").pop().split("?")[0] || "Meet_Pokal_Resume.pdf";
    const previewUrl = cleanUrl + "#view=fith&zoom=page-width";

    returnFocusElement =
      trigger.closest("#nav-menu") && mobileMenuToggle ? mobileMenuToggle : trigger;

    downloadBtn.href = cleanUrl;
    downloadBtn.download = fileName;
    openBtn.href = cleanUrl;
    directLink.href = cleanUrl;

    if (frame.dataset.source !== previewUrl) {
      frame.src = previewUrl;
      frame.dataset.source = previewUrl;
    }

    lockBackground();
    modal.removeAttribute("hidden");
    modal.classList.add("is-active");
    isOpen = true;
    void modal.offsetWidth;
    closeBtn.focus({ preventScroll: true });
    requestAnimationFrame(() => {
      if (isOpen && document.activeElement !== closeBtn) {
        closeBtn.focus({ preventScroll: true });
      }
    });
  }

  function closeViewer() {
    if (!isOpen) return;
    isOpen = false;
    modal.classList.remove("is-active");
    modal.setAttribute("hidden", "true");
    unlockBackground();

    if (returnFocusElement && typeof returnFocusElement.focus === "function") {
      returnFocusElement.focus({ preventScroll: true });
    }
    returnFocusElement = null;
  }

  openers.forEach((trigger) => {
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.addEventListener("click", (event) => {
      const pdfUrl = getPdfUrl(trigger);
      if (!pdfUrl) return;
      event.preventDefault();
      openViewer(trigger);
    });
  });

  closeBtn.addEventListener("click", closeViewer);
  if (backdrop) backdrop.addEventListener("click", closeViewer);

  document.addEventListener("keydown", (event) => {
    if (!isOpen) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closeViewer();
      return;
    }

    if (event.key !== "Tab") return;

    const focusable = Array.from(
      modal.querySelectorAll('button:not([disabled]), a[href], iframe, [tabindex]:not([tabindex="-1"])')
    ).filter((element) => {
      return !element.hasAttribute("hidden") && element.getAttribute("aria-hidden") !== "true";
    });

    if (focusable.length === 0) {
      event.preventDefault();
      closeBtn.focus();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}
