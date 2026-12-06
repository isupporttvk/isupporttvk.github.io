(function () {
  "use strict";

  const root = document.documentElement;
  const body = document.body;
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const desktopQuery = window.matchMedia("(min-width: 981px)");

  /* -------------------------------------------------------
     Footer year
     ------------------------------------------------------- */

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* -------------------------------------------------------
     Header, scroll progress and active nav
     ------------------------------------------------------- */

  const header = document.getElementById("site-header");
  const progressBar = document.getElementById("scroll-progress-bar");
  const navLinks = Array.from(
    document.querySelectorAll(
      '.nav a[href^="#"], .mobile-menu__nav a[href^="#"]',
    ),
  );
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  let lastActive = "";
  let ticking = false;

  function updateScrollUI() {
    const scrollY = window.scrollY || window.pageYOffset;
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;

    if (header) header.classList.toggle("is-scrolled", scrollY > 12);

    if (progressBar) {
      const progress =
        maxScroll > 0
          ? Math.min(100, Math.max(0, (scrollY / maxScroll) * 100))
          : 0;
      progressBar.style.width = progress + "%";
    }

    const probe = scrollY + window.innerHeight * 0.38;
    let current = "";

    sections.forEach((section) => {
      const top = section.getBoundingClientRect().top + scrollY;
      if (top <= probe) current = section.id;
    });

    if (current !== lastActive) {
      lastActive = current;
      navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === "#" + current;
        link.classList.toggle("is-active", isActive);
        if (isActive) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    ticking = false;
  }

  function requestScrollUpdate() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate);
  updateScrollUI();

  /* -------------------------------------------------------
     Mobile menu
     ------------------------------------------------------- */

  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const main = document.getElementById("main");
  const footer = document.querySelector(".footer");
  const mobileMenuLinks = mobileMenu
    ? Array.from(mobileMenu.querySelectorAll('a[href^="#"]'))
    : [];

  let menuOpen = false;

  if (mobileMenu) {
    mobileMenu.inert = true;
  }

  function setMenu(open, restoreFocus) {
    if (!menuToggle || !mobileMenu) return;

    menuOpen = open;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
    mobileMenu.inert = !open;
    header.classList.toggle("is-open", open);
    body.classList.toggle("menu-open", open);

    if (main) main.inert = open;
    if (footer) footer.inert = open;

    if (open) {
      const firstLink = mobileMenu.querySelector("a");
      if (firstLink) window.setTimeout(() => firstLink.focus(), 220);
    } else if (restoreFocus) {
      menuToggle.focus();
    }
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => setMenu(!menuOpen, false));

    mobileMenuLinks.forEach((link) => {
      link.addEventListener("click", () => setMenu(false, false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuOpen) {
        setMenu(false, true);
      }
    });

    const handleDesktopChange = (event) => {
      if (event.matches && menuOpen) setMenu(false, false);
    };

    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", handleDesktopChange);
    } else if (typeof desktopQuery.addListener === "function") {
      desktopQuery.addListener(handleDesktopChange);
    }
  }

  /* -------------------------------------------------------
     Scroll reveal
     ------------------------------------------------------- */

  const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));

  revealItems.forEach((item) => {
    const parent = item.parentElement;
    if (!parent) return;
    const siblings = Array.from(
      parent.querySelectorAll(":scope > [data-reveal]"),
    );
    const index = siblings.indexOf(item);
    if (index > 0) {
      item.style.setProperty(
        "--reveal-delay",
        Math.min(index * 85, 340) + "ms",
      );
    }
  });

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  /* -------------------------------------------------------
     Count-up stats
     ------------------------------------------------------- */

  const counters = Array.from(document.querySelectorAll("[data-count]"));

  function animateCounter(element) {
    const target = Number.parseFloat(element.getAttribute("data-count"));
    const decimals =
      Number.parseInt(element.getAttribute("data-decimals") || "0", 10) || 0;
    const format = (value) => value.toFixed(decimals);
    if (!Number.isFinite(target)) return;

    if (reduceMotion) {
      element.textContent = format(target);
      return;
    }

    const duration = 1400;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = format(target * eased);
      if (progress < 1) {
        window.requestAnimationFrame(tick);
      } else {
        element.textContent = format(target);
      }
    }

    window.requestAnimationFrame(tick);
  }

  if (counters.length) {
    if (!("IntersectionObserver" in window)) {
      counters.forEach(animateCounter);
    } else {
      const counterObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.65 },
      );

      counters.forEach((counter) => counterObserver.observe(counter));
    }
  }

  /* -------------------------------------------------------
     Toast
     ------------------------------------------------------- */

  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(
      () => toast.classList.remove("is-visible"),
      2800,
    );
  }

  /* -------------------------------------------------------
     Join modal + supporter form
     ------------------------------------------------------- */

  const modal = document.getElementById("join-modal");
  const form = document.getElementById("join-form");
  const success = document.getElementById("form-success");
  const successTitle = document.getElementById("form-success-title");
  const successCopy = document.getElementById("form-success-copy");
  const modalKicker = document.getElementById("join-modal-kicker");
  const modalTitle = document.getElementById("join-modal-title");
  const modalCopy = document.getElementById("join-modal-copy");
  const nameInput = document.getElementById("supporter-name");
  const openButtons = Array.from(document.querySelectorAll("[data-open-join]"));
  const closeButtons = Array.from(
    document.querySelectorAll("[data-close-modal]"),
  );

  let lastFocused = null;
  let closeTimer = null;

  function resetForm() {
    if (!form) return;
    form.reset();
    form.hidden = false;
    if (success) success.hidden = true;
    const supportChoice = form.querySelector(
      'input[name="interest"][value="Support"]',
    );
    if (supportChoice) supportChoice.checked = true;
  }

  function openModal(mode) {
    if (!modal) return;

    lastFocused = document.activeElement;
    window.clearTimeout(closeTimer);
    resetForm();

    const volunteer = mode === "volunteer";

    if (modalKicker) {
      modalKicker.textContent = volunteer
        ? "Volunteer with us"
        : "Join the movement";
    }
    if (modalTitle) {
      modalTitle.textContent = volunteer
        ? "Lend your time."
        : "Add your voice.";
    }
    if (modalCopy) {
      modalCopy.textContent = volunteer
        ? "Tell us where you are and how you'd like to help. A stronger Tamil Nadu is built by people who show up."
        : "Tell us a little about yourself. We'll keep you in the loop on supporter activities and ways to get involved.";
    }

    if (form) {
      const choice = form.querySelector(
        'input[name="interest"][value="' +
          (volunteer ? "Volunteer" : "Support") +
          '"]',
      );
      if (choice) choice.checked = true;
    }

    if (typeof modal.showModal === "function") {
      modal.showModal();
    } else {
      modal.setAttribute("open", "");
    }

    body.classList.add("modal-open");
    window.setTimeout(() => {
      if (nameInput) nameInput.focus();
    }, 120);
  }

  function closeModal() {
    if (!modal || !modal.open) return;
    modal.close();
  }

  openButtons.forEach((button) => {
    button.addEventListener("click", () =>
      openModal(button.getAttribute("data-open-join")),
    );
  });

  closeButtons.forEach((button) => {
    button.addEventListener("click", closeModal);
  });

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });

    modal.addEventListener("close", () => {
      body.classList.remove("modal-open");
      closeTimer = window.setTimeout(resetForm, 180);
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    });
  }

  /* Live mode: when the form has data-endpoint (a Google Form
     ".../formResponse" URL) and data-entry-* attributes, submissions are
     sent there. Without an endpoint the form stays in demo mode. */
  const endpoint = form ? (form.dataset.endpoint || "").trim() : "";
  const isLive = /^https:\/\/docs\.google\.com\/forms\/.+\/formResponse$/.test(
    endpoint,
  );
  const formError = document.getElementById("form-error");
  const submitButton = form ? form.querySelector('button[type="submit"]') : null;

  if (isLive) {
    document
      .querySelectorAll("[data-demo-only]")
      .forEach((element) => (element.hidden = true));
    document
      .querySelectorAll("[data-live-only]")
      .forEach((element) => (element.hidden = false));
  }

  async function sendToGoogleForm(data) {
    const payload = new URLSearchParams();
    ["name", "district", "email", "interest"].forEach((field) => {
      const entry = form.dataset["entry" + field[0].toUpperCase() + field.slice(1)];
      if (entry) payload.append(entry, String(data.get(field) || "").trim());
    });
    // Google Forms does not send CORS headers, so the response is opaque.
    // A network failure still rejects, which is what we report to the user.
    await fetch(endpoint, { method: "POST", mode: "no-cors", body: payload });
  }

  if (form) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const data = new FormData(form);
      if (formError) formError.hidden = true;

      if (isLive) {
        if (submitButton) {
          submitButton.disabled = true;
          submitButton.setAttribute("aria-busy", "true");
        }
        try {
          await sendToGoogleForm(data);
        } catch (error) {
          if (formError) formError.hidden = false;
          return;
        } finally {
          if (submitButton) {
            submitButton.disabled = false;
            submitButton.removeAttribute("aria-busy");
          }
        }
      }
      const rawName = String(data.get("name") || "").trim();
      const firstName = rawName.split(/\s+/)[0] || "friend";

      if (successTitle)
        successTitle.textContent = "Thank you, " + firstName + ".";
      if (successCopy) {
        successCopy.textContent =
          "Your voice is part of the movement. Together, we can build a fairer, stronger Tamil Nadu.";
      }

      form.hidden = true;
      if (success) {
        success.hidden = false;
        success.setAttribute("tabindex", "-1");
        success.focus();
      }
    });
  }

  /* -------------------------------------------------------
     Share
     ------------------------------------------------------- */

  const shareButton = document.querySelector("[data-share]");
  const shareData = {
    title: "I Support TVK",
    text: "A people's movement for Tamil Nadu — social justice, Tamil pride and equality.",
    url: window.location.href,
  };

  async function copyPageUrl() {
    const url = window.location.href;

    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(url);
      showToast("Link copied to clipboard.");
      return;
    }

    const helper = document.createElement("textarea");
    helper.value = url;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();

    try {
      document.execCommand("copy");
      showToast("Link copied to clipboard.");
    } catch (error) {
      showToast("Share this page: " + url);
    } finally {
      document.body.removeChild(helper);
    }
  }

  if (shareButton) {
    shareButton.addEventListener("click", async () => {
      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch (error) {
          if (error && error.name === "AbortError") return;
        }
      }

      try {
        await copyPageUrl();
      } catch (error) {
        showToast("Share this page: " + window.location.href);
      }
    });
  }
})();
