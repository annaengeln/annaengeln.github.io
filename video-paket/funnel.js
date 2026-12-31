/* ==========================================================================
   Anna Engeln — Interactive Video-Paket Funnel Logic
   Handles 5-step quiz, UTM tracking, Web3Forms submission, FAQ, videos
   ========================================================================== */

(function () {
  const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  const STORAGE_UTM = "anna_funnel_utm";
  const STORAGE_LEAD = "anna_funnel_lead";

  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const utmData = captureUtms();
    initQuizFunnel(utmData);
    initFaqAccordion();
    initSmartVideos();
    initThankYouGreeting();
  });

  function captureUtms() {
    let saved = {};
    try {
      saved = JSON.parse(sessionStorage.getItem(STORAGE_UTM) || "{}");
    } catch (_) {
      saved = {};
    }

    const params = new URLSearchParams(window.location.search);
    UTM_KEYS.forEach((key) => {
      const val = params.get(key);
      if (val) saved[key] = val;
    });
    if (document.referrer && !saved.referrer) {
      saved.referrer = document.referrer;
    }

    try {
      sessionStorage.setItem(STORAGE_UTM, JSON.stringify(saved));
    } catch (_) {}
    return saved;
  }

  function initQuizFunnel(utmData) {
    const card = document.getElementById("funnelQuiz");
    if (!card) return;

    const steps = Array.from(card.querySelectorAll(".quiz-step"));
    const progressFill = document.getElementById("quizProgressFill");
    const stepLabel = document.getElementById("quizStepLabel");
    const backBtn = document.getElementById("quizBackBtn");
    const summaryEl = document.getElementById("quizSummary");
    const form = document.getElementById("funnelForm");
    const statusEl = document.getElementById("funnelStatus");
    const totalSteps = steps.length;

    const answers = {
      ziel: "",
      produktion: "",
      zeitrahmen: "",
      budget: ""
    };

    let currentStep = 0;

    function renderStep(index, shouldScroll) {
      currentStep = Math.max(0, Math.min(totalSteps - 1, index));

      steps.forEach((step, idx) => {
        step.classList.toggle("is-active", idx === currentStep);
      });

      const pct = Math.round(((currentStep + 1) / totalSteps) * 100);
      if (progressFill) progressFill.style.width = `${pct}%`;
      if (stepLabel) stepLabel.textContent = `Schritt ${currentStep + 1} von ${totalSteps}`;
      if (backBtn) backBtn.disabled = currentStep === 0;

      if (currentStep === totalSteps - 1) {
        renderSummaryAndHiddenFields();
      }

      if (shouldScroll) {
        const rect = card.getBoundingClientRect();
        if (rect.top < 16 || rect.top > window.innerHeight * 0.5) {
          card.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }

    function renderSummaryAndHiddenFields() {
      if (summaryEl) {
        summaryEl.innerHTML = "";
        Object.values(answers)
          .filter(Boolean)
          .forEach((val) => {
            const pill = document.createElement("span");
            pill.className = "summary-pill";
            pill.textContent = `✓ ${val}`;
            summaryEl.appendChild(pill);
          });
      }

      if (!form) return;
      Object.entries(answers).forEach(([key, val]) => {
        const input = form.querySelector(`input[name="${key}"]`);
        if (input) input.value = val;
      });
      UTM_KEYS.forEach((key) => {
        const input = form.querySelector(`input[name="${key}"]`);
        if (input) input.value = utmData[key] || "";
      });
      const refInput = form.querySelector('input[name="referrer"]');
      if (refInput) refInput.value = utmData.referrer || "";
    }

    card.querySelectorAll(".option-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const field = btn.getAttribute("data-field");
        const value = btn.getAttribute("data-value");
        const parentStep = btn.closest(".quiz-step");

        if (parentStep) {
          parentStep.querySelectorAll(".option-card").forEach((b) => {
            b.classList.remove("is-selected");
            b.setAttribute("aria-pressed", "false");
          });
        }
        btn.classList.add("is-selected");
        btn.setAttribute("aria-pressed", "true");

        if (field && value) answers[field] = value;

        window.setTimeout(() => {
          renderStep(currentStep + 1, true);
        }, 180);
      });
    });

    if (backBtn) {
      backBtn.addEventListener("click", () => {
        renderStep(currentStep - 1, false);
      });
    }

    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        renderSummaryAndHiddenFields();

        const submitBtn = form.querySelector('button[type="submit"]');
        const origText = submitBtn ? submitBtn.textContent : "";
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "Wird gesendet …";
        }
        if (statusEl) {
          statusEl.className = "form-status";
          statusEl.textContent = "";
        }

        const formData = new FormData(form);
        const payload = {};
        formData.forEach((value, key) => {
          payload[key] = value;
        });

        try {
          const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify(payload)
          });
          const data = await response.json();

          if (response.ok) {
            const fullName = String(payload.name || "").trim();
            const firstName = fullName.split(/\s+/)[0] || "";
            try {
              sessionStorage.setItem(
                STORAGE_LEAD,
                JSON.stringify({
                  name: fullName,
                  firstName,
                  email: String(payload.email || "").trim(),
                  company: String(payload.company || "").trim(),
                  phone: String(payload.phone || "").trim(),
                  ziel: answers.ziel,
                  produktion: answers.produktion,
                  zeitrahmen: answers.zeitrahmen,
                  budget: answers.budget
                })
              );
            } catch (_) {}

            const nextUrl = new URL("danke/", window.location.href);
            UTM_KEYS.forEach((key) => {
              if (utmData[key]) nextUrl.searchParams.set(key, utmData[key]);
            });
            window.location.href = nextUrl.toString();
            return;
          }

          if (statusEl) {
            statusEl.className = "form-status is-error";
            statusEl.textContent =
              data.message || "Das Senden hat leider nicht geklappt. Bitte versuche es erneut.";
          }
        } catch (_) {
          if (statusEl) {
            statusEl.className = "form-status is-error";
            statusEl.textContent =
              "Verbindungsfehler beim Senden. Bitte prüfe deine Verbindung oder schreib an anni.engeln@gmail.com.";
          }
        }

        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = origText;
        }
      });
    }

    renderStep(0, false);
  }

  function initFaqAccordion() {
    const container = document.getElementById("funnelFaq");
    if (!container) return;
    const items = container.querySelectorAll(".faq-item");

    items.forEach((item) => {
      const btn = item.querySelector(".faq-item__trigger");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const isOpen = item.classList.contains("is-open");
        items.forEach((other) => {
          other.classList.remove("is-open");
          const ob = other.querySelector(".faq-item__trigger");
          if (ob) ob.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  function initSmartVideos() {
    const videos = document.querySelectorAll("video.smart-video");
    if (!videos.length || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            if (video.preload === "none" && !video.dataset.loaded) {
              video.dataset.loaded = "1";
              video.load();
            }
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { rootMargin: "200px 0px" }
    );
    videos.forEach((v) => io.observe(v));
  }

  function initThankYouGreeting() {
    const titleEl = document.getElementById("thanksTitle");
    const calContainer = document.getElementById("calInline");
    if (!titleEl && !calContainer) return;

    let lead = {};
    try {
      const raw = sessionStorage.getItem(STORAGE_LEAD);
      if (raw) lead = JSON.parse(raw) || {};
    } catch (_) {
      lead = {};
    }

    // Allow URL query parameters to supplement/override for direct links or QA
    const params = new URLSearchParams(window.location.search);
    const name = String(params.get("name") || lead.name || "").trim();
    const firstName = String(lead.firstName || name.split(/\s+/)[0] || "").trim();
    const email = String(params.get("email") || lead.email || "").trim();
    const company = String(params.get("company") || lead.company || "").trim();
    const phone = String(params.get("phone") || lead.phone || "").trim();
    const ziel = String(params.get("ziel") || lead.ziel || "").trim();
    const produktion = String(params.get("produktion") || lead.produktion || "").trim();
    const zeitrahmen = String(params.get("zeitrahmen") || lead.zeitrahmen || "").trim();
    const budget = String(params.get("budget") || lead.budget || "").trim();

    if (titleEl && firstName) {
      titleEl.textContent = `Super, ${firstName} – sichere dir jetzt direkt deinen Wunschtermin!`;
    }

    const pillsEl = document.getElementById("thanksSummary");
    const summaryValues = [ziel, produktion, zeitrahmen, budget].filter(Boolean);
    if (pillsEl && summaryValues.length) {
      pillsEl.innerHTML = "";
      summaryValues.forEach((val) => {
        const pill = document.createElement("span");
        pill.className = "summary-pill";
        pill.textContent = `✓ ${val}`;
        pillsEl.appendChild(pill);
      });
      pillsEl.style.justifyContent = "center";
      pillsEl.style.marginTop = "1rem";
    }

    const notesLines = [];
    if (company) notesLines.push(`Unternehmen: ${company}`);
    if (phone) notesLines.push(`Telefon: ${phone}`);
    if (ziel) notesLines.push(`Ziel: ${ziel}`);
    if (produktion) notesLines.push(`Produktion: ${produktion}`);
    if (zeitrahmen) notesLines.push(`Zeitrahmen: ${zeitrahmen}`);
    if (budget) notesLines.push(`Budget: ${budget}`);
    const notes = String(params.get("notes") || notesLines.join("\n")).trim();

    // Update fallback links with prefilled Cal.com URL
    const calDirect = new URL("https://cal.com/anna-engeln-i4zn3v/15min");
    if (name) calDirect.searchParams.set("name", name);
    if (email) calDirect.searchParams.set("email", email);
    if (notes) calDirect.searchParams.set("notes", notes);
    ["calFallbackLink", "calHeaderLink"].forEach((id) => {
      const link = document.getElementById(id);
      if (link) link.href = calDirect.toString();
    });

    // Support ?booked=1&start=<ISO> preview mode without creating a real booking
    let bookingHandled = false;
    function showBookingConfirmation(payload) {
      if (bookingHandled) return;
      bookingHandled = true;

      const calEl = document.getElementById("calInline");
      const fallbackEl = document.getElementById("calendarFallback");
      const confirmedEl = document.getElementById("bookingConfirmed");
      const badgeEl = document.getElementById("thanksBadge");
      const subEl = document.getElementById("thanksSub");
      const barLeft = document.getElementById("calendarBarLeft");
      const barRight = document.getElementById("calendarBarRight");
      const slotBox = document.getElementById("confirmedSlotBox");
      const dateTimeEl = document.getElementById("confirmedDateTime");
      const videoWrap = document.getElementById("confirmedVideoWrap");
      const videoLink = document.getElementById("confirmedVideoLink");
      const calCard = document.getElementById("calendarCard");

      if (calEl) calEl.hidden = true;
      if (fallbackEl) fallbackEl.hidden = true;
      if (badgeEl) badgeEl.textContent = "✓ Termin bestätigt";
      if (titleEl) {
        titleEl.textContent = firstName
          ? `Perfekt, ${firstName} – dein Termin steht!`
          : "Perfekt – dein Termin steht!";
      }
      if (subEl) {
        subEl.textContent =
          "Alle Details zu unserem 15-Minuten-Erstgespräch findest du in wenigen Sekunden in deinem E-Mail-Postfach.";
      }
      if (barLeft) barLeft.textContent = "✓ Erstgespräch gebucht · Anna Engeln";
      if (barRight) barRight.textContent = "Bis bald im Call!";

      const startIso = payload && (payload.startTime || payload.date || "");
      if (startIso && slotBox && dateTimeEl) {
        const dt = new Date(startIso);
        if (!Number.isNaN(dt.getTime())) {
          const formattedDate = dt.toLocaleDateString("de-DE", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "Europe/Berlin"
          });
          const formattedTime = dt.toLocaleTimeString("de-DE", {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: "Europe/Berlin"
          });
          dateTimeEl.textContent = `${formattedDate} · ${formattedTime} Uhr`;
          slotBox.hidden = false;
        }
      }

      const videoUrl = payload && payload.videoCallUrl ? String(payload.videoCallUrl).trim() : "";
      if (videoUrl && videoWrap && videoLink && /^https?:\/\//i.test(videoUrl)) {
        videoLink.href = videoUrl;
        videoWrap.hidden = false;
      }

      if (confirmedEl) confirmedEl.hidden = false;
      if (calCard) calCard.scrollIntoView({ behavior: "smooth", block: "start" });

      // Optional Meta Pixel Schedule event
      if (typeof window.fbq === "function") {
        try {
          window.fbq("track", "Schedule");
        } catch (_) {}
      }
    }

    if (params.get("booked") === "1") {
      showBookingConfirmation({
        startTime: params.get("start") || "",
        videoCallUrl: params.get("video") || ""
      });
      return;
    }

    // Initialize Cal.com inline embed with prefilled values
    if (calContainer && typeof window.Cal === "function") {
      const inlineConfig = {
        layout: "month_view",
        theme: "light"
      };
      if (name) inlineConfig.name = name;
      if (email) inlineConfig.email = email;
      if (notes) inlineConfig.notes = notes;

      window.Cal("init", "15min", { origin: "https://app.cal.com" });
      window.Cal.ns["15min"]("inline", {
        elementOrSelector: "#calInline",
        calLink: "anna-engeln-i4zn3v/15min",
        config: inlineConfig
      });
      window.Cal.ns["15min"]("ui", {
        theme: "light",
        cssVarsPerTheme: {
          light: { "cal-brand": "#FF4813" }
        },
        hideEventTypeDetails: false,
        layout: "month_view"
      });

      const handleCalEvent = (e) => {
        const detail = e && e.detail ? e.detail : {};
        showBookingConfirmation(detail.data || {});
      };
      window.Cal.ns["15min"]("on", {
        action: "bookingSuccessfulV2",
        callback: handleCalEvent
      });
      window.Cal.ns["15min"]("on", {
        action: "bookingSuccessful",
        callback: handleCalEvent
      });
    }
  }
})();
