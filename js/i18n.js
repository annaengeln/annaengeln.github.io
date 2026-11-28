/* ==========================================================================
   Bilingual DE / EN Dictionary & Language Switcher
   Matches Anna Engeln's real copy from annaengeln.com & annaengeln.com/en/
   ========================================================================== */

(function () {
  const TRANSLATIONS = {
    de: {
      metaTitle: "Anna Engeln | Content Creation | Social Media Management",
      metaDesc:
        "Verbessern Sie Ihre Content-Strategie – Lassen Sie sich beraten, wie Sie überzeugende Inhalte für Ihre Endkunden erstellen können und die Conversion-Rate steigern.",
      "nav.services": "Services",
      "nav.work": "Projekte",
      "nav.about": "Über Anna",
      "nav.contact": "Kontakt",
      "hero.eyebrow": "Creative Director & Content Strategy",
      "hero.stickerViews": "500K+ VIEWS",
      "hero.stickerAi": "AI STORYBOARDS",
      "hero.stickerLocation": "ESSEN / REMOTE",
      "hero.line1": "DESIGNE",
      "hero.line2": "Deinen",
      "hero.line3": "CONTENT",
      "hero.lead":
        "Ich entwickle für dich kreative Content-Strategien, die Marken zum Strahlen bringen, Kunden begeistern und den Umsatz nachhaltig steigern.",
      "hero.cta": "Arbeite mit mir",
      "hero.secondaryCta": "Case Studies",
      "hero.scrollHint": "Scroll to explore",

      "services.eyebrow": "01 / STUDIO DECK",
      "services.heading": "Was ich für dich kreiere",
      "services.s1.title": "VIDEO PRODUKTION",
      "services.s1.body":
        "Ich entwickle und realisiere maßgeschneiderte Video-Werbekonzepte für Social Media – speziell für <strong>Instagram</strong> Reels und <strong>TikTok</strong>. Ziel ist es, deine Marke kreativ in Szene zu setzen, Aufmerksamkeit zu erzeugen und deine Produkte oder Services erfolgreich zu verkaufen. Profitiere von starken Ideen, trendgerechtem Storytelling und Content, der deine Zielgruppe wirklich anspricht.",
      "services.s2.title": "FOTO PRODUKTION",
      "services.s2.body":
        "Attraktive Produkt- und Stimmungsfotos für deinen Webshop und deine Social Media Kanäle.",
      "services.s3.title": "CONTENT STRATEGY",
      "services.s3.body":
        "Strategieberatung für Foto- und Videocontent auf digitalen Kanälen wie Onlineshop, Newsletter und Social Media.",
      "services.s4.title": "SOCIAL MEDIA MANAGEMENT",
      "services.s4.body":
        "Konzeption einer durchdachten Social Media Strategie auf <strong>Instagram</strong>, <strong>TikTok</strong>, <strong>Facebook</strong>, <strong>Pinterest</strong>, <strong>YouTube</strong> und anderen Foto- und Videokanälen.",
      "services.s5.title": "NEWSLETTER MARKETING",
      "services.s5.body":
        "Kontinuierliche Erstellung und Management von kreativen Marketing-Kampagnen für Newsletter. Profitiere von meiner spezifischen <strong>Klaviyo</strong>-Erfahrung.",
      "services.s6.title": "INFLUENCER MARKETING",
      "services.s6.body":
        "Strategische Beratung für die Auswahl und Durchführung einer Kooperation mit Influencern zur Steigerung der Sichtbarkeit.",

      "duschking.eyebrow": "Case Study #1",
      "duschking.p1":
        "Für Duschking entwickle ich kreative Konzepte für Social-Media-Werbevideos, Interviews und Partner-Stories. Von der ersten Idee über Storytelling und visuelle Umsetzung bis hin zu Videos, die Kund:innen und Partner:innen nachhaltig erreichen.",
      "duschking.p2":
        "Teil meiner Arbeit sind Storyboards für Video- und Social-Media-Ads. Sie bilden die Grundlage für Dreh und Schnitt. Dabei kombiniere ich die Arbeit mit den neuesten KI-Modellen zur Visualisierung von Film-Szenen.",
      "duschking.sbLabel": "VISUAL DEVELOPMENT",
      "duschking.sbTitle": "AI-basierte Storyboards",
      "duschking.sbHint": "Klick zum Vergrößern",
      "duschking.socialLabel": "VIRAL STORYTELLING",
      "duschking.socialTitle": "Social Media Content",
      "duschking.viewsUnit": "Aufrufe",
      "duschking.socialBody":
        "Bei der Produktion von TikTok und Instagram-Videos für Duschking setze ich vor allem auf KI-basiertes visuelles Storytelling. Die Videos auf Social Media haben bis zu <strong>500.000 Aufrufe</strong> und weitreichende Reaktionen erreicht.",

      "cosy.eyebrow": "Case Study #2",
      "cosy.p1":
        "Bei Cosy Roots bin ich für die gesamte Erstellung von kreativem Marketing-Content zuständig. Dazu gehören die Produktion von Videos für Instagram Reels und Stories inkl. der Kooperation mit Influencern. Außerdem bin ich für die kontinuierliche Erstellung von Newslettern verantwortlich und helfe bei der Produktgestaltung im gesamten Prozess von der Entwicklung bis zum Launch.",
      "cosy.ideaLabel": "CREATIVE PROCESS",
      "cosy.ideaTitle": "Von der Idee bis zum Content",
      "cosy.ideaHint": "4 Storyboard-Frames · Klick für Galerie",
      "cosy.nlTitle": "Newsletter Design",
      "cosy.nlBody":
        "Die Newsletter für Cosy Roots sind passgenau auf das Markenbild abgestimmt und setzen gezielt aktuelle Kampagnen in den Fokus. Mit meinem Design-Support hat das Unternehmen in den letzten Jahren nicht nur ansprechende und effektive Newsletter versendet, sondern auch den Umsatz nachhaltig gesteigert.",

      "stihl.eyebrow": "Case Study #3",
      "stihl.body":
        "Bei Stihl Timbersports habe ich bei der Konzeption und Bearbeitung von Videos zur Generierung von Instagram Reels für STIHL Timbersports unterstützt. Dabei ging es auch um die Koordination und Anpassungen basierend auf spezifischen Kundenanforderungen im Kettensägensport.",

      "about.eyebrow": "CREATIVE DIRECTOR",
      "about.heading": "ÜBER ANNA",
      "about.body":
        "Anna Engeln ist Creative Director aus Essen. Sie arbeitet seit mehr als fünf Jahren mit Online-Unternehmen und unterstützt sie mit der Erstellung von kreativem Marken- und Promotion-Content. Anna hat weitreichende Industrieerfahrung von Fashion, über Hersteller bis hin zum Service-Business. Sie managt Kreativprojekte von der Idee bis zum Launch. Dabei versetzt sie sich in die Lage des Kunden für emotional ansprechenden Content.",
      "about.fact1Val": "5+ Jahre",
      "about.fact1Lbl": "Erfahrung",
      "about.fact2Lbl": "Studio & Remote",
      "about.fact3Val": "Idee → Launch",
      "about.fact3Lbl": "Full-Service",
      "about.sticker2": "FASHION • B2B • D2C",

      "contact.eyebrow": "LET'S COLLABORATE",
      "contact.heading": "Lass uns Content designen",
      "contact.subheading": "Fülle das Formular aus, um mich zu kontaktieren!",
      "contact.studioLabel": "STUDIO",
      "contact.directLabel": "DIREKT",
      "contact.formTitle": "Kontaktformular",
      "contact.nameLabel": "Name",
      "contact.namePh": "Dein Name",
      "contact.emailLabel": "Email Adresse",
      "contact.emailPh": "beispiel@domain.com",
      "contact.phoneLabel": "Telefonnummer",
      "contact.phonePh": "+49 123 456789",
      "contact.msgLabel": "Deine Nachricht",
      "contact.msgPh": "Deine Nachricht ...",
      "contact.submit": "Abschicken",
      "contact.sending": "Bitte warten...",
      "contact.error": "Irgendwas ist falsch gelaufen!",

      "footer.tag3": "# Video / Foto",
      "footer.backTop": "Nach oben ↑"
    },

    en: {
      metaTitle: "Anna Engeln | Content Creation | Social Media Management",
      metaDesc:
        "Improve your content strategy – get advice on creating compelling content for your customers and increasing your conversion rate.",
      "nav.services": "Services",
      "nav.work": "Work",
      "nav.about": "About",
      "nav.contact": "Contact",
      "hero.eyebrow": "Creative Director & Content Strategy",
      "hero.stickerViews": "500K+ VIEWS",
      "hero.stickerAi": "AI STORYBOARDS",
      "hero.stickerLocation": "ESSEN / REMOTE",
      "hero.line1": "DESIGN",
      "hero.line2": "Your",
      "hero.line3": "CONTENT",
      "hero.lead":
        "I develop creative content strategies for you that make brands shine, captivate customers, and sustainably increase revenue.",
      "hero.cta": "Work with me",
      "hero.secondaryCta": "Case Studies",
      "hero.scrollHint": "Scroll to explore",

      "services.eyebrow": "01 / STUDIO DECK",
      "services.heading": "What I create for you",
      "services.s1.title": "VIDEO PRODUCTION",
      "services.s1.body":
        "I develop and produce tailor-made video advertising concepts for social media – specifically for <strong>Instagram</strong> Reels and <strong>TikTok</strong>. The goal is to creatively showcase your brand, capture attention, and successfully sell your products or services. Benefit from strong ideas, trend-driven storytelling, and content that truly resonates with your target audience.",
      "services.s2.title": "PHOTO PRODUCTION",
      "services.s2.body":
        "Attractive product and mood photos for your webshop and social media channels.",
      "services.s3.title": "CONTENT STRATEGY",
      "services.s3.body":
        "Strategy consulting for photo and video content on digital channels such as online shop, newsletter, and social media.",
      "services.s4.title": "SOCIAL MEDIA MANAGEMENT",
      "services.s4.body":
        "Conceptualization of a thoughtful social media strategy on <strong>Instagram</strong>, <strong>TikTok</strong>, <strong>Facebook</strong>, <strong>Pinterest</strong>, <strong>YouTube</strong>, and other photo and video channels.",
      "services.s5.title": "NEWSLETTER MARKETING",
      "services.s5.body":
        "Continuous creation and management of creative marketing campaigns for newsletters. Benefit from my specific <strong>Klaviyo</strong> experience.",
      "services.s6.title": "INFLUENCER MARKETING",
      "services.s6.body":
        "Strategic consulting for the selection and execution of collaborations with influencers to increase visibility.",

      "duschking.eyebrow": "Case Study #1",
      "duschking.p1":
        "For Duschking, I develop creative concepts for social media advertising videos, interviews, and partner stories. From the first idea through storytelling and visual implementation to videos that sustainably reach customers and partners.",
      "duschking.p2":
        "Part of my work includes storyboards for video and social media ads. They form the foundation for filming and editing. In doing so, I combine work with the latest AI models for visualizing film scenes.",
      "duschking.sbLabel": "VISUAL DEVELOPMENT",
      "duschking.sbTitle": "AI-Based Storyboards",
      "duschking.sbHint": "Click to zoom",
      "duschking.socialLabel": "VIRAL STORYTELLING",
      "duschking.socialTitle": "Social Media Content",
      "duschking.viewsUnit": "Views",
      "duschking.socialBody":
        "In the production of TikTok and Instagram videos for Duschking, I focus primarily on AI-based visual storytelling. The videos on social media have reached up to <strong>500,000 views</strong> and generated extensive reactions.",

      "cosy.eyebrow": "Case Study #2",
      "cosy.p1":
        "At Cosy Roots, I am responsible for the entire creation of creative marketing content. This includes the production of videos for Instagram Reels and Stories, including collaborations with influencers. I am also responsible for the continuous creation of newsletters and help with product design throughout the entire process from development to launch.",
      "cosy.ideaLabel": "CREATIVE PROCESS",
      "cosy.ideaTitle": "From Idea to Content",
      "cosy.ideaHint": "4 Storyboard Frames · Click for Gallery",
      "cosy.nlTitle": "Newsletter Design",
      "cosy.nlBody":
        "The newsletters for Cosy Roots are precisely tailored to the brand image and strategically focus on current campaigns. With my design support, the company has not only sent appealing and effective newsletters over the past years but has also sustainably increased revenue.",

      "stihl.eyebrow": "Case Study #3",
      "stihl.body":
        "At Stihl Timbersports, I supported the conceptualization and editing of videos for generating Instagram Reels for STIHL Timbersports. This also involved coordination and adjustments based on specific customer requirements in chainsaw sports.",

      "about.eyebrow": "CREATIVE DIRECTOR",
      "about.heading": "ABOUT ANNA",
      "about.body":
        "Anna Engeln is a Creative Director from Essen / Germany. She has been working with online companies for more than five years, supporting them with the creation of creative brand and promotional content. Anna has extensive industry experience from fashion to manufacturers to service businesses. She manages creative projects from idea to launch. In doing so, she puts herself in the customer's position for emotionally appealing content.",
      "about.fact1Val": "5+ Years",
      "about.fact1Lbl": "Experience",
      "about.fact2Lbl": "Studio & Remote",
      "about.fact3Val": "Idea → Launch",
      "about.fact3Lbl": "Full-Service",
      "about.sticker2": "FASHION • B2B • D2C",

      "contact.eyebrow": "LET'S COLLABORATE",
      "contact.heading": "Let's design your content",
      "contact.subheading": "Fill out the form to contact me!",
      "contact.studioLabel": "STUDIO",
      "contact.directLabel": "DIRECT",
      "contact.formTitle": "Contact Form",
      "contact.nameLabel": "Name",
      "contact.namePh": "Your Name",
      "contact.emailLabel": "Email Address",
      "contact.emailPh": "example@domain.com",
      "contact.phoneLabel": "Phone Number",
      "contact.phonePh": "+49 123 456789",
      "contact.msgLabel": "Your Message",
      "contact.msgPh": "Your Message ...",
      "contact.submit": "Send",
      "contact.sending": "Please wait...",
      "contact.error": "Something went wrong!",

      "footer.tag3": "# Video / Photo",
      "footer.backTop": "Back to top ↑"
    }
  };

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("lang");
    if (q === "en" || q === "de") return q;
    const saved = window.localStorage.getItem("anna_lang");
    if (saved === "en" || saved === "de") return saved;
    return "de";
  }

  let currentLang = detectInitialLang();

  function applyLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;
    const dict = TRANSLATIONS[lang];

    document.documentElement.lang = lang;
    document.title = dict.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.metaDesc);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    window.localStorage.setItem("anna_lang", lang);

    const url = new URL(window.location.href);
    if (lang === "en") {
      url.searchParams.set("lang", "en");
    } else {
      url.searchParams.delete("lang");
    }
    window.history.replaceState({}, "", url.toString());
  }

  window.ANNA_I18N = {
    getLang: () => currentLang,
    t: (key) => (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || key,
    applyLanguage
  };

  document.addEventListener("DOMContentLoaded", () => {
    applyLanguage(currentLang);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.getAttribute("data-lang"));
      });
    });
  });
})();
