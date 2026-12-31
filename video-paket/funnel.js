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
        if (rect.top < 64 || rect.top > window.innerHeight * 0.5) {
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
                  firstName,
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
    if (!titleEl) return;

    try {
      const raw = sessionStorage.getItem(STORAGE_LEAD);
      if (!raw) return;
      const lead = JSON.parse(raw);
      if (lead && lead.firstName) {
        titleEl.textContent = `Super, ${lead.firstName} – sichere dir jetzt direkt deinen Wunschtermin!`;
      }
      const pillsEl = document.getElementById("thanksSummary");
      if (pillsEl && lead) {
        const values = [lead.ziel, lead.produktion, lead.zeitrahmen, lead.budget].filter(Boolean);
        if (values.length) {
          pillsEl.innerHTML = "";
          values.forEach((val) => {
            const pill = document.createElement("span");
            pill.className = "summary-pill";
            pill.textContent = `✓ ${val}`;
            pillsEl.appendChild(pill);
          });
          pillsEl.style.justifyContent = "center";
          pillsEl.style.marginTop = "1rem";
        }
      }
    } catch (_) {}
  }
})();
