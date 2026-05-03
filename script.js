/* =====================================================================
   Gurram Mallikarjun — Portfolio Script
   Pure vanilla JS · No dependencies
   --------------------------------------------------------------------
   Features:
     1. Mobile navigation toggle
     2. Sticky header style on scroll
     3. Active link highlighting via scroll-spy
     4. Smooth scrolling with offset
     5. "Back to top" button
     6. Publications filter (tabs)
     7. Image gallery with full lightbox (open / close / prev / next / keys)
     8. Reveal-on-scroll animations
     9. Auto-update copyright year
    10. SVG fallback generator for missing gallery images
   ===================================================================== */

(function () {
  "use strict";

  /* ---------- Tiny helpers ---------- */
  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ====================================================================
     1. Mobile navigation
     ==================================================================== */
  const navToggle = $("#navToggle");
  const navLinks  = $("#navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    // Close menu after tapping a link (mobile)
    $$("a", navLinks).forEach(a => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ====================================================================
     2. Sticky header style + 5. Back-to-top visibility
     ==================================================================== */
  const header = $("#siteHeader");
  const toTop  = $("#toTop");

  const onScroll = () => {
    const y = window.scrollY;
    header && header.classList.toggle("is-scrolled", y > 30);
    toTop  && toTop.classList.toggle("is-visible", y > 600);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ====================================================================
     3. Scroll-spy — highlight current nav link
     ==================================================================== */
  const sections = $$("section[id]");
  const navAnchors = $$('#navLinks a[href^="#"]');

  if (sections.length && navAnchors.length && "IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navAnchors.forEach(a => {
            const target = a.getAttribute("href").slice(1);
            a.classList.toggle("is-active", target === id);
          });
        }
      });
    }, {
      rootMargin: "-40% 0px -55% 0px",
      threshold: 0
    });
    sections.forEach(s => spy.observe(s));
  }

  /* ====================================================================
     4. Smooth scroll (with offset for fixed header)
     ==================================================================== */
  $$('a[href^="#"]').forEach(link => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const el = document.querySelector(targetId);
      if (!el) return;
      e.preventDefault();
      const offset = (header ? header.offsetHeight : 70) + 8;
      const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });

  /* ====================================================================
     6. Publications filter
     ==================================================================== */
  const filterButtons = $$(".pub-filter");
  const pubItems      = $$(".pub-item");

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach(b => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      pubItems.forEach(item => {
        const matches = filter === "all" || item.dataset.type === filter;
        item.classList.toggle("is-hidden", !matches);
      });
    });
  });

  /* ====================================================================
     7. Image gallery + lightbox
     ==================================================================== */
  const galleryItems = $$(".gallery-item");
  const lightbox     = $("#lightbox");
  const lbImage      = $("#lbImage");
  const lbCaption    = $("#lbCaption");
  const lbClose      = $("#lbClose");
  const lbPrev       = $("#lbPrev");
  const lbNext       = $("#lbNext");

  let currentIdx = 0;

  const openLightbox = (idx) => {
    if (!lightbox) return;
    currentIdx = idx;
    updateLightbox();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };
  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };
  const updateLightbox = () => {
    if (!galleryItems.length) return;
    const item = galleryItems[currentIdx];
    const img  = $("img", item);
    if (img && lbImage) {
      lbImage.src = img.src;
      lbImage.alt = img.alt || "";
    }
    if (lbCaption) {
      lbCaption.textContent = item.dataset.caption || $("figcaption", item)?.textContent || "";
    }
  };
  const nextImg = () => { currentIdx = (currentIdx + 1) % galleryItems.length; updateLightbox(); };
  const prevImg = () => { currentIdx = (currentIdx - 1 + galleryItems.length) % galleryItems.length; updateLightbox(); };

  galleryItems.forEach((item, idx) => {
    item.addEventListener("click", () => openLightbox(idx));
  });

  lbClose && lbClose.addEventListener("click", closeLightbox);
  lbPrev  && lbPrev.addEventListener("click", prevImg);
  lbNext  && lbNext.addEventListener("click", nextImg);

  // close on backdrop click
  lightbox && lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // keyboard controls
  document.addEventListener("keydown", (e) => {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape")     closeLightbox();
    if (e.key === "ArrowRight") nextImg();
    if (e.key === "ArrowLeft")  prevImg();
  });

  /* ====================================================================
     8. Reveal-on-scroll animations
     ==================================================================== */
  const revealTargets = $$(
    ".section-head, .about-bio, .about-aside, .project-card, " +
    ".pub-item, .timeline-item, .awards-block, .skill-card, " +
    ".training-block, .language-block, .gallery-item, .cv-card, " +
    ".contact-info, .contact-refs"
  );

  if ("IntersectionObserver" in window) {
    const revealer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });

    revealTargets.forEach(el => {
      el.classList.add("reveal");
      revealer.observe(el);
    });
  } else {
    // No IntersectionObserver: just reveal everything
    revealTargets.forEach(el => el.classList.add("reveal", "is-visible"));
  }

  /* ====================================================================
     9. Auto-update copyright year
     ==================================================================== */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})(); // IIFE

/* ====================================================================
   Note: galleryFallback() is defined inline in <head> of index.html
   so it's available immediately when any <img onerror=…> handler fires.
   ==================================================================== */
