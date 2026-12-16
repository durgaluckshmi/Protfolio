/**
 * Portfolio Interactions — Durga Lakshmi S V
 */
(function () {
  "use strict";

  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const navToggle = document.getElementById("navToggle");
  const mobileNav = document.getElementById("mobileNav");
  const toastEl = document.getElementById("toast");

  // ---------------------------------------------------------------------------
  // 1. Theme Persistence
  // ---------------------------------------------------------------------------
  const savedTheme = localStorage.getItem("portfolio_theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio_theme", next);
  });

  // ---------------------------------------------------------------------------
  // 2. Mobile Navigation Drawer
  // ---------------------------------------------------------------------------
  navToggle?.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    if (mobileNav) {
      mobileNav.hidden = expanded;
    }
  });

  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // ---------------------------------------------------------------------------
  // 3. FreshCart AI Technical Preview Tabs
  // ---------------------------------------------------------------------------
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = `tab-${btn.dataset.tab}`;

      tabButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      tabPanels.forEach((panel) => {
        const isMatch = panel.id === targetId;
        panel.hidden = !isMatch;
        panel.classList.toggle("active", isMatch);
      });
    });
  });

  // ---------------------------------------------------------------------------
  // 4. Project Category Filter
  // ---------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.filter;

      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const matches = category === "all" || card.dataset.category === category;
        card.hidden = !matches;
      });
    });
  });

  // ---------------------------------------------------------------------------
  // 5. Architecture Modal
  // ---------------------------------------------------------------------------
  const archModal = document.getElementById("archModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const openTriggers = [
    document.getElementById("openArchitectureBtn"),
    ...document.querySelectorAll(".open-arch-trigger"),
  ].filter(Boolean);

  function openModal() {
    if (!archModal) return;
    archModal.hidden = false;
    closeModalBtn?.focus();
  }

  function closeModal() {
    if (!archModal) return;
    archModal.hidden = true;
  }

  openTriggers.forEach((el) => el.addEventListener("click", openModal));
  closeModalBtn?.addEventListener("click", closeModal);

  archModal?.addEventListener("click", (event) => {
    if (event.target === archModal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && archModal && !archModal.hidden) {
      closeModal();
    }
  });

  // ---------------------------------------------------------------------------
  // 6. Copy to Clipboard & Toast
  // ---------------------------------------------------------------------------
  let toastTimer;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        showToast(`Copy manually: ${value}`);
      }
    });
  });

  // ---------------------------------------------------------------------------
  // 7. Contact Form -> Mailto Launcher
  // ---------------------------------------------------------------------------
  const contactForm = document.getElementById("contactForm");

  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("senderName")?.value.trim() || "";
    const email = document.getElementById("senderEmail")?.value.trim() || "";
    const subject = document.getElementById("messageSubject")?.value.trim() || "Portfolio Inquiry";
    const bodyText = document.getElementById("messageBody")?.value.trim() || "";

    if (!name || !email || !bodyText) {
      showToast("Please fill in your name, email, and message.");
      return;
    }

    const fullBody = `From: ${name} (${email})\n\n${bodyText}`;
    const mailtoUrl =
      `mailto:durgaluckshmi@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullBody)}`;

    window.location.href = mailtoUrl;
    showToast("Opening your email client...");
  });

  // ---------------------------------------------------------------------------
  // 8. Footer Year
  // ---------------------------------------------------------------------------
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
