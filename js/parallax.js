/* ==========================================================================
   Anna Engeln — 60/120fps Parallax & Interactive Studio Engine
   ========================================================================== */

(function () {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initMobileMenu();
    initAccordion();
    initSmartVideos();
    initLightbox();
    initRevealsAndCounters();
    initContactForm();

    if (!prefersReducedMotion) {
      initParallaxEngine();
      if (isFinePointer) {
        initMouseEffects();
        initCursorPill();
      }
    }
  });

  /* ---------- Mobile Menu Drawer ---------- */
  function initMobileMenu() {
    const toggle = document.getElementById("menuToggle");
    const drawer = document.getElementById("mobileDrawer");
    if (!toggle || !drawer) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
    }

    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      setOpen(open);
    });

    drawer.addEventListener("click", (e) => {
      if (e.target === drawer || e.target.closest("a")) {
        setOpen(false);
      }
    });
  }

  /* ---------- Services Smooth Accordion ---------- */
  function initAccordion() {
    const items = document.querySelectorAll("#servicesAccordion .service-item");
    items.forEach((item) => {
      const btn = item.querySelector(".service-item__trigger");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const isOpen = item.classList.contains("is-open");
        items.forEach((other) => {
          other.classList.remove("is-open");
          const otherBtn = other.querySelector(".service-item__trigger");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* ---------- Smart Video Autoplay + Mute/Unmute Toggle ---------- */
  function initSmartVideos() {
    const videos = document.querySelectorAll("video.smart-video");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const video = entry.target;
            if (entry.isIntersecting) {
              video.play().catch(() => {});
            } else {
              video.pause();
            }
          });
        },
        { rootMargin: "160px 0px" }
      );
      videos.forEach((v) => io.observe(v));
    }

    document.querySelectorAll(".video-sound-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const container = btn.parentElement;
        const video = container ? container.querySelector("video") : null;
        if (!video) return;
        video.muted = !video.muted;
        if (!video.muted) video.play().catch(() => {});
        const icon = btn.querySelector(".video-sound-btn__icon");
        if (icon) icon.textContent = video.muted ? "🔇" : "🔊";
      });
    });
  }

  /* ---------- Interactive Gallery Lightbox ---------- */
  function initLightbox() {
    const lightbox = document.getElementById("lightbox");
    const imgEl = document.getElementById("lightboxImg");
    const captionEl = document.getElementById("lightboxCaption");
    const prevBtn = document.getElementById("lightboxPrev");
    const nextBtn = document.getElementById("lightboxNext");
    if (!lightbox || !imgEl) return;

    const groups = {
      storyboard: [{ src: "static/ai-storyboard.jpg", caption: "AI-basierte Storyboards — Duschking" }],
      cosy: [
        { src: "static/creative_1.jpg", caption: "Cosy Roots Storyboard — Frame 01" },
        { src: "static/creative_2.jpg", caption: "Cosy Roots Storyboard — Frame 02" },
        { src: "static/creative_3.jpg", caption: "Cosy Roots Storyboard — Frame 03" },
        { src: "static/creative_4.jpg", caption: "Cosy Roots Storyboard — Frame 04" }
      ],
      newsletter: [{ src: "static/newsletter.png", caption: "Newsletter Design — Cosy Roots (Klaviyo)" }]
    };

    let activeGroup = [];
    let activeIndex = 0;

    function render() {
      const item = activeGroup[activeIndex];
      if (!item) return;
      imgEl.src = item.src;
      imgEl.alt = item.caption;
      if (captionEl) captionEl.textContent = item.caption;
      const multi = activeGroup.length > 1;
      if (prevBtn) prevBtn.hidden = !multi;
      if (nextBtn) nextBtn.hidden = !multi;
    }

    function open(groupName, index) {
      activeGroup = groups[groupName] || [];
      if (!activeGroup.length) return;
      activeIndex = Math.max(0, Math.min(index, activeGroup.length - 1));
      render();
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
    }

    function close() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
    }

    document.querySelectorAll(".lightbox-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const g = trigger.getAttribute("data-lightbox-group");
        const i = Number(trigger.getAttribute("data-lightbox-index") || 0);
        open(g, i);
      });
    });

    document.querySelectorAll("[data-lightbox-close]").forEach((el) => {
      el.addEventListener("click", close);
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        activeIndex = (activeIndex - 1 + activeGroup.length) % activeGroup.length;
        render();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        activeIndex = (activeIndex + 1) % activeGroup.length;
        render();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft" && activeGroup.length > 1) {
        activeIndex = (activeIndex - 1 + activeGroup.length) % activeGroup.length;
        render();
      }
      if (e.key === "ArrowRight" && activeGroup.length > 1) {
        activeIndex = (activeIndex + 1) % activeGroup.length;
        render();
      }
    });
  }

  /* ---------- Scroll Reveals & 500K Counter ---------- */
  function initRevealsAndCounters() {
    const reveals = document.querySelectorAll(".reveal-up");
    const counters = document.querySelectorAll("[data-count-to]");

    if (!("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealIo.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => revealIo.observe(el));

    const counterIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.getAttribute("data-count-to") || 500000);
          counterIo.unobserve(el);
          animateCounter(el, target);
        });
      },
      { threshold: 0.3 }
    );
    counters.forEach((el) => counterIo.observe(el));
  }

  function animateCounter(el, target) {
    if (prefersReducedMotion) {
      el.textContent = formatNumber(target);
      return;
    }
    const duration = 1200;
    const start = performance.now();

    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = formatNumber(Math.round(target * eased));
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function formatNumber(n) {
    const lang = window.ANNA_I18N ? window.ANNA_I18N.getLang() : "de";
    return n.toLocaleString(lang === "en" ? "en-US" : "de-DE");
  }

  /* ---------- Core rAF Parallax Engine ---------- */
  function initParallaxEngine() {
    const progressBar = document.getElementById("scrollProgressBar");
    const parallaxNodes = Array.from(document.querySelectorAll("[data-parallax]"));
    const heroScene = document.querySelector('[data-scroll-scene="hero"]');
    const marqueeScene = document.querySelector('[data-scroll-scene="marquee"]');
    const storyboardScene = document.querySelector('[data-scroll-scene="storyboard"]');
    const stihlScene = document.querySelector('[data-scroll-scene="stihl"]');

    let smoothY = window.scrollY;
    let mouseX = 0;
    let mouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    if (isFinePointer) {
      window.addEventListener(
        "mousemove",
        (e) => {
          mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
          mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        },
        { passive: true }
      );
    }

    function tick() {
      const targetY = window.scrollY;
      smoothY += (targetY - smoothY) * 0.14;
      if (Math.abs(targetY - smoothY) < 0.1) smoothY = targetY;

      smoothMouseX += (mouseX - smoothMouseX) * 0.08;
      smoothMouseY += (mouseY - smoothMouseY) * 0.08;

      const vh = window.innerHeight || 900;
      const vw = window.innerWidth || 1280;
      const mobileScale = vw < 768 ? 0.35 : 1;

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const docProgress = Math.min(1, Math.max(0, smoothY / maxScroll));
      if (progressBar) {
        progressBar.style.transform = `scaleX(${docProgress.toFixed(4)})`;
      }

      // Scene progress variables
      if (heroScene) {
        const heroP = Math.min(1.2, Math.max(0, smoothY / vh));
        heroScene.style.setProperty("--hero-progress", (heroP * mobileScale).toFixed(4));
      }

      if (marqueeScene) {
        const rect = marqueeScene.getBoundingClientRect();
        const centered = ((rect.top + rect.height * 0.5 - vh * 0.5) / vh);
        marqueeScene.style.setProperty("--marquee-shift", centered.toFixed(4));
      }

      if (storyboardScene) {
        const rect = storyboardScene.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
        storyboardScene.style.setProperty("--sb-progress", p.toFixed(4));
      }

      if (stihlScene) {
        const rect = stihlScene.getBoundingClientRect();
        const centered = ((rect.top + rect.height * 0.5 - vh * 0.5) / vh) * mobileScale;
        stihlScene.style.setProperty("--stihl-centered", centered.toFixed(4));
      }

      // Per-element multi-plane transforms
      for (let i = 0; i < parallaxNodes.length; i++) {
        const el = parallaxNodes[i];
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -vh * 0.8 || rect.top > vh * 1.8) continue;

        const centerOffset = rect.top + rect.height * 0.5 - vh * 0.5;
        const norm = centerOffset / vh;

        const speedY = parseFloat(el.dataset.speed || "0");
        const speedX = parseFloat(el.dataset.speedX || "0");
        const rotFactor = parseFloat(el.dataset.rotate || "0");
        const scaleFactor = parseFloat(el.dataset.scale || "0");
        const mouseDepth = isFinePointer ? parseFloat(el.dataset.mouseDepth || "0") : 0;

        const ty = centerOffset * speedY * mobileScale + smoothMouseY * mouseDepth;
        const tx = centerOffset * speedX * mobileScale + smoothMouseX * mouseDepth;
        const rot = norm * rotFactor * mobileScale;
        const scl = 1 + (1 - Math.min(1, Math.abs(norm))) * scaleFactor * mobileScale;

        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scl.toFixed(3)})`;
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  /* ---------- Magnetic CTAs & 3D Tilt ---------- */
  function initMouseEffects() {
    document.querySelectorAll("[data-magnetic]").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width * 0.5)) * 0.22;
        const dy = (e.clientY - (rect.top + rect.height * 0.5)) * 0.22;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });

    document.querySelectorAll("[data-tilt]").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ---------- Playful Custom Cursor Badge ---------- */
  function initCursorPill() {
    const pill = document.getElementById("cursorPill");
    const pillText = document.getElementById("cursorPillText");
    if (!pill || !pillText) return;

    document.addEventListener("mousemove", (e) => {
      const target = e.target.closest("[data-cursor]");
      if (target) {
        pillText.textContent = target.getAttribute("data-cursor");
        pill.classList.add("is-visible");
        pill.style.transform = `translate3d(${e.clientX + 16}px, ${e.clientY + 16}px, 0) scale(1)`;
      } else {
        pill.classList.remove("is-visible");
      }
    });

    document.addEventListener("mouseleave", () => {
      pill.classList.remove("is-visible");
    });
  }

  /* ---------- Web3Forms Contact Form ---------- */
  function initContactForm() {
    const form = document.getElementById("form");
    const result = document.getElementById("result");
    if (!form || !result) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const object = {};
      formData.forEach((value, key) => {
        object[key] = value;
      });

      result.style.display = "block";
      result.className = "form-result";
      result.textContent = window.ANNA_I18N ? window.ANNA_I18N.t("contact.sending") : "Bitte warten...";

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(object)
        });
        const json = await response.json();
        if (response.status === 200) {
          result.textContent = json.message;
          result.classList.add("is-success");
          form.reset();
        } else {
          result.textContent = json.message || (window.ANNA_I18N ? window.ANNA_I18N.t("contact.error") : "Error");
          result.classList.add("is-error");
        }
      } catch (err) {
        result.textContent = window.ANNA_I18N ? window.ANNA_I18N.t("contact.error") : "Irgendwas ist falsch gelaufen!";
        result.classList.add("is-error");
      }

      setTimeout(() => {
        result.style.display = "none";
      }, 6000);
    });
  }
})();
