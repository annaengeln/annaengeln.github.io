/* ==========================================================================
   Bilingual DE / EN Dictionary & Language Switcher
   KMU-focused positioning, consistent "Du" tone in DE, first-person bio
   ========================================================================== */

(function () {
  const TRANSLATIONS = {
    de: {
      metaTitle: "Anna Engeln – Video Produktion, Reels & Social Media für Unternehmen | Essen",
      metaDesc:
        "Social-Media-Content & Videos für kleine und mittelständische Unternehmen – vom Konzept bis zum fertigen Reel. Mehr Sichtbarkeit, Vertrauen und Umsatz ohne eigene Kreativabteilung.",
      "nav.services": "Services",
      "nav.work": "Projekte",
      "nav.about": "Über mich",
      "nav.contact": "Erstgespräch",
      "hero.eyebrow": "Creative Direction & Content für Unternehmen",
      "hero.stickerViews": "500K+ VIEWS",
      "hero.stickerAi": "AI STORYBOARDS",
      "hero.stickerLocation": "ESSEN / REMOTE",
      "hero.line1": "CONTENT",
      "hero.line2": "der",
      "hero.line3": "VERKAUFT",
      "hero.lead":
        "Ich entwickle und produziere Video- und Social-Media-Content für kleine und mittelständische Unternehmen – planbar von der Idee bis zum fertigen Reel. Für mehr Sichtbarkeit, echtes Vertrauen und messbar mehr Anfragen und Umsatz.",
      "hero.cta": "Erstgespräch vereinbaren",
      "hero.secondaryCta": "Referenzen ansehen",
      "hero.scrollHint": "Weiter scrollen",

      "services.eyebrow": "01 / LEISTUNGEN",
      "services.heading": "Wie ich dein Unternehmen sichtbar mache",
      "services.s1.title": "VIDEO PRODUKTION",
      "services.s1.body":
        "Ich entwickle und produziere maßgeschneiderte Kurzvideos und Video-Ads für <strong>Instagram</strong> Reels und <strong>TikTok</strong> – ohne dass du dafür eine eigene Kreativabteilung brauchst. Von der ersten Idee bis zum fertigen Schnitt entsteht Content, der sofort Aufmerksamkeit weckt, dein Angebot verständlich macht und neue Kund:innen überzeugt.",
      "services.s2.title": "FOTO PRODUKTION",
      "services.s2.body":
        "Hochwertige Produkt-, Marken- und Stimmungsfotos für deinen Webshop, deine Website und deine Social-Media-Kanäle. Damit dein Unternehmen online genauso professionell wirkt wie deine Produkte und Leistungen es sind.",
      "services.s3.title": "CONTENT STRATEGY",
      "services.s3.body":
        "Klare Content-Strategie statt planlosem Posten: Ich entwickle ein praxisnahes Konzept für Foto- und Videocontent auf Onlineshop, Newsletter und Social Media – abgestimmt auf deine Zielgruppe, Ressourcen und Unternehmensziele.",
      "services.s4.title": "SOCIAL MEDIA MANAGEMENT",
      "services.s4.body":
        "Durchdachte Planung und strategische Betreuung deiner Social-Media-Kanäle auf <strong>Instagram</strong>, <strong>TikTok</strong>, <strong>Facebook</strong>, <strong>Pinterest</strong> und <strong>YouTube</strong> – für einen konstanten, professionellen Auftritt, der dir im Arbeitsalltag den Rücken freihält.",
      "services.s5.title": "NEWSLETTER MARKETING",
      "services.s5.body":
        "Kontinuierliche Konzeption, Gestaltung und Steuerung umsatzstarker Newsletter-Kampagnen – mit spezialisierter <strong>Klaviyo</strong>-Erfahrung. So bleiben Bestandskund:innen aktiv und kaufen planbar wieder.",
      "services.s6.title": "INFLUENCER MARKETING",
      "services.s6.body":
        "Strategische Beratung bei der Auswahl passender Creator und der Umsetzung wirkungsvoller Kooperationen – damit deine Marke genau die Menschen erreicht, die wirklich zu deinem Angebot passen.",

      "duschking.eyebrow": "Case Study #1",
      "duschking.p1":
        "Für den Mittelständler Duschking entwickle ich kreative Konzepte für Social-Media-Werbevideos, Interviews und Partner-Stories. Planbar von der ersten Idee über Storytelling bis zur visuellen Umsetzung entstehen Videos, die Endkund:innen und Fachpartner gleichermaßen überzeugen.",
      "duschking.p2":
        "Damit Dreh und Schnitt effizient laufen und alle Beteiligten früh ein klares Bild haben, erstelle ich detaillierte Storyboards – unterstützt durch modernste KI-Modelle zur realistischen Visualisierung jeder Szene.",
      "duschking.sbLabel": "KONZEPT & STORYBOARD",
      "duschking.sbTitle": "AI-basierte Storyboards",
      "duschking.sbHint": "Klick zum Vergrößern",
      "duschking.socialLabel": "REICHWEITE & STORYTELLING",
      "duschking.socialTitle": "Social Media Content",
      "duschking.viewsUnit": "Aufrufe",
      "duschking.socialBody":
        "Bei der Produktion von TikTok- und Instagram-Videos für Duschking setze ich gezielt auf visuelles Storytelling mit modernsten KI-Tools. Das Ergebnis: Bis zu <strong>500.000 Aufrufe</strong> pro Video, starke Interaktionen und massive Aufmerksamkeit für ein klassisches Handwerks- und Badsanierungsthema.",

      "cosy.eyebrow": "Case Study #2",
      "cosy.p1":
        "Bei Cosy Roots übernehme ich die gesamte kreative Marketing-Produktion – wie eine externe Kreativabteilung aus einer Hand. Dazu gehören Instagram Reels und Stories, Influencer-Kooperationen, kontinuierliche Newsletter-Kampagnen sowie die gestalterische Begleitung neuer Produkte von der Entwicklung bis zum erfolgreichen Launch.",
      "cosy.ideaLabel": "VON DER IDEE ZUM VIDEO",
      "cosy.ideaTitle": "Von der Idee bis zum Content",
      "cosy.ideaHint": "4 Storyboard-Frames · Klick für Galerie",
      "cosy.nlTitle": "Newsletter Design",
      "cosy.nlBody":
        "Die Newsletter für Cosy Roots sind exakt auf das Markenbild abgestimmt und rücken aktuelle Kampagnen gezielt in den Fokus. Durch kontinuierliche Gestaltung und Optimierung versendet das Unternehmen nicht nur hochwertige E-Mails, sondern steigert den Umsatz über diesen Kanal nachhaltig.",

      "stihl.eyebrow": "Case Study #3",
      "stihl.body":
        "Für STIHL Timbersports habe ich bei der Konzeption und Bearbeitung dynamischer Instagram Reels unterstützt – inklusive enger Abstimmung und präziser Umsetzung markenspezifischer Anforderungen im internationalen Kettensägensport.",

      "about.eyebrow": "CREATIVE DIRECTOR",
      "about.heading": "ÜBER MICH",
      "about.body":
        "Ich bin Anna Engeln, Creative Director aus Essen. Seit mehr als fünf Jahren unterstütze ich kleine und mittelständische Unternehmen dabei, online sichtbar zu werden – mit kreativem Marken- und Performance-Content, der wirklich zu ihnen passt. Durch meine Erfahrung aus ganz unterschiedlichen Branchen – von Fashion über Hersteller und Handwerk bis zu Dienstleistern – denke ich mich schnell in dein Geschäftsmodell und deine Kund:innen hinein und begleite Projekte zuverlässig von der ersten Idee bis zum Launch.",
      "about.fact1Val": "5+ Jahre",
      "about.fact1Lbl": "Erfahrung",
      "about.fact2Lbl": "Studio & Remote",
      "about.fact3Val": "Idee → Launch",
      "about.fact3Lbl": "Full-Service",
      "about.sticker2": "MITTELSTAND • E-COMMERCE • B2B",

      "process.eyebrow": "SO LÄUFT ES AB",
      "process.heading": "In 3 Schritten zu deinem Content",
      "process.s1Title": "Unverbindliches Erstgespräch",
      "process.s1Body":
        "In 20 Minuten schauen wir gemeinsam auf dein Unternehmen, deine Ziele und welche Inhalte wirklich zu dir passen – ehrlich und ohne Verkaufsdruck.",
      "process.s2Title": "Konzept & Storyboard",
      "process.s2Body":
        "Du bekommst klare Ideen und visuelle Storyboards (bei Bedarf KI-gestützt), damit du schon vor dem Dreh genau weißt, wie das Ergebnis wirkt.",
      "process.s3Title": "Produktion & Launch",
      "process.s3Body":
        "Ich setze Videos, Fotos oder Newsletter schlüsselfertig um – sofort einsatzbereit für Instagram, TikTok, deinen Webshop oder laufende Kampagnen.",

      "faq.eyebrow": "FAQ",
      "faq.heading": "Häufige Fragen",
      "faq.q1": "Für welche Unternehmen arbeitest du?",
      "faq.a1":
        "Ich arbeite mit kleinen und mittelständischen Unternehmen aus ganz unterschiedlichen Branchen – von Handwerk, Herstellern und B2B-Dienstleistern bis zu E-Commerce- und Fashion-Marken. Zu meinen Projekten zählen unter anderem Duschking, Cosy Roots und STIHL Timbersports.",
      "faq.q2": "Wie viel Zeit muss ich als Unternehmer:in selbst investieren?",
      "faq.a2":
        "So wenig wie möglich: Nach einem kurzen Briefing und deiner schnellen Freigabe am Storyboard übernehme ich Konzept, Organisation, Schnitt und Finalisierung – wie eine externe Kreativabteilung, die dir im Arbeitsalltag den Rücken freihält.",
      "faq.q3": "Arbeitest du nur in Essen und NRW oder deutschlandweit?",
      "faq.a3":
        "Mein Studio ist in Essen im Ruhrgebiet. Vor-Ort-Produktionen setze ich vor allem in Essen, im Ruhrgebiet und in ganz NRW um – Konzeption, Videoschnitt, Content-Strategie und Newsletter-Marketing laufen problemlos remote für Unternehmen im gesamten DACH-Raum.",
      "faq.q4": "Brauche ich bereits eigenes Foto- oder Videomaterial?",
      "faq.a4":
        "Nein. Wir können komplett bei Null starten – von der Idee über Storyboards bis zum Dreh – oder vorhandenes Material deines Unternehmens modern aufbereiten und mit KI-gestützten Visualisierungen gezielt erweitern.",
      "faq.q5": "Wie starten wir am besten zusammen?",
      "faq.a5":
        "Schreib mir einfach kurz über das Kontaktformular unten oder per E-Mail. Ich melde mich innerhalb von 24 Stunden bei dir, und wir vereinbaren ein kostenloses, unverbindliches 20-Minuten-Erstgespräch.",

      "contact.eyebrow": "PROJEKT STARTEN",
      "contact.heading": "Lass uns dein Unternehmen sichtbar machen",
      "contact.subheading":
        "Erzähl mir kurz von deinem Unternehmen – ich melde mich innerhalb von 24 Stunden für ein unverbindliches Erstgespräch.",
      "contact.studioLabel": "STUDIO",
      "contact.directLabel": "DIREKT",
      "contact.formTitle": "Erstgespräch anfragen",
      "contact.nameLabel": "Name",
      "contact.namePh": "Dein Name",
      "contact.emailLabel": "Email Adresse",
      "contact.emailPh": "beispiel@domain.com",
      "contact.phoneLabel": "Telefonnummer (optional)",
      "contact.phonePh": "+49 123 456789",
      "contact.msgLabel": "Worum geht es?",
      "contact.msgPh": "Erzähl mir kurz von deinem Unternehmen und deinen Zielen ...",
      "contact.submit": "Erstgespräch anfragen",
      "contact.sending": "Bitte warten...",
      "contact.error": "Irgendwas ist falsch gelaufen!",

      "footer.tag3": "# Video / Foto",
      "footer.backTop": "Nach oben ↑"
    },

    en: {
      metaTitle: "Anna Engeln – Video Production, Reels & Social Media for Businesses | Essen",
      metaDesc:
        "Social media content and videos for growing businesses – from concept to finished reel. More visibility, trust, and revenue without an in-house creative team.",
      "nav.services": "Services",
      "nav.work": "Work",
      "nav.about": "About me",
      "nav.contact": "Discovery Call",
      "hero.eyebrow": "Creative Direction & Content for Businesses",
      "hero.stickerViews": "500K+ VIEWS",
      "hero.stickerAi": "AI STORYBOARDS",
      "hero.stickerLocation": "ESSEN / REMOTE",
      "hero.line1": "CONTENT",
      "hero.line2": "that",
      "hero.line3": "SELLS",
      "hero.lead":
        "I conceptualize and produce video and social media content for growing businesses – reliably from first idea to finished reel. Built for visibility, lasting trust, and measurable inquiries and sales.",
      "hero.cta": "Book a discovery call",
      "hero.secondaryCta": "View case studies",
      "hero.scrollHint": "Scroll to explore",

      "services.eyebrow": "01 / SERVICES",
      "services.heading": "How I help your business stand out",
      "services.s1.title": "VIDEO PRODUCTION",
      "services.s1.body":
        "I develop and produce tailor-made short-form videos and video ads for <strong>Instagram</strong> Reels and <strong>TikTok</strong> – without requiring an in-house creative team. From first concept to final cut, you get content that grabs attention, clarifies your offer, and wins new customers.",
      "services.s2.title": "PHOTO PRODUCTION",
      "services.s2.body":
        "High-quality product, brand, and mood photography for your webshop, website, and social media channels – ensuring your business looks just as professional online as the products and services you deliver.",
      "services.s3.title": "CONTENT STRATEGY",
      "services.s3.body":
        "Clear content strategy instead of random posting: I create an actionable roadmap for photo and video content across your online shop, newsletter, and social media – tailored to your audience, resources, and business goals.",
      "services.s4.title": "SOCIAL MEDIA MANAGEMENT",
      "services.s4.body":
        "Thoughtful planning and strategic management of your social media channels across <strong>Instagram</strong>, <strong>TikTok</strong>, <strong>Facebook</strong>, <strong>Pinterest</strong>, and <strong>YouTube</strong> – delivering a consistent, professional presence that frees up your day-to-day schedule.",
      "services.s5.title": "NEWSLETTER MARKETING",
      "services.s5.body":
        "Ongoing concept, design, and management of revenue-driving newsletter campaigns – backed by hands-on <strong>Klaviyo</strong> expertise to keep existing customers engaged and buying again.",
      "services.s6.title": "INFLUENCER MARKETING",
      "services.s6.body":
        "Strategic guidance on selecting the right creators and running effective collaborations – helping your brand reach the exact audience that fits your offer.",

      "duschking.eyebrow": "Case Study #1",
      "duschking.p1":
        "For the mid-sized company Duschking, I develop creative concepts for social media ad videos, interviews, and partner stories. Reliably executed from initial idea and storytelling to final visuals, these videos win over both end customers and trade partners.",
      "duschking.p2":
        "To keep shoots and edits efficient and give every stakeholder early clarity, I create detailed storyboards – powered by the latest AI models to realistically visualize every scene in advance.",
      "duschking.sbLabel": "CONCEPT & STORYBOARD",
      "duschking.sbTitle": "AI-Based Storyboards",
      "duschking.sbHint": "Click to zoom",
      "duschking.socialLabel": "REACH & STORYTELLING",
      "duschking.socialTitle": "Social Media Content",
      "duschking.viewsUnit": "Views",
      "duschking.socialBody":
        "For Duschking's TikTok and Instagram videos, I combine strong visual storytelling with modern AI tools. The result: up to <strong>500,000 views</strong> per video, high engagement, and standout visibility for a traditional renovation business.",

      "cosy.eyebrow": "Case Study #2",
      "cosy.p1":
        "At Cosy Roots, I handle the entire creative marketing production – acting as an external creative department from a single source. This includes Instagram Reels and Stories, influencer collaborations, ongoing newsletter campaigns, and product design support from concept to launch.",
      "cosy.ideaLabel": "FROM IDEA TO VIDEO",
      "cosy.ideaTitle": "From Idea to Content",
      "cosy.ideaHint": "4 Storyboard Frames · Click for Gallery",
      "cosy.nlTitle": "Newsletter Design",
      "cosy.nlBody":
        "Cosy Roots' newsletters are precisely aligned with the brand identity and spotlight current campaigns strategically. Through continuous design and optimization, the company sends high-converting emails that sustainably grow revenue.",

      "stihl.eyebrow": "Case Study #3",
      "stihl.body":
        "For STIHL Timbersports, I supported the conceptualization and editing of high-energy Instagram Reels – including close coordination and precise execution of brand-specific requirements in international chainsaw sports.",

      "about.eyebrow": "CREATIVE DIRECTOR",
      "about.heading": "ABOUT ME",
      "about.body":
        "I'm Anna Engeln, a Creative Director based in Essen, Germany. For more than five years, I've been helping small and medium-sized businesses stand out online with creative brand and promotional content that truly fits them. With cross-industry experience ranging from fashion and manufacturing to service businesses, I quickly step into your customers' shoes and guide projects reliably from first idea to launch.",
      "about.fact1Val": "5+ Years",
      "about.fact1Lbl": "Experience",
      "about.fact2Lbl": "Studio & Remote",
      "about.fact3Val": "Idea → Launch",
      "about.fact3Lbl": "Full-Service",
      "about.sticker2": "SME • E-COMMERCE • B2B",

      "process.eyebrow": "HOW IT WORKS",
      "process.heading": "Your content in 3 simple steps",
      "process.s1Title": "Free discovery call",
      "process.s1Body":
        "In 20 minutes we look at your business, your goals, and which content formats genuinely fit your brand – honest and without any sales pressure.",
      "process.s2Title": "Concept & storyboard",
      "process.s2Body":
        "You receive clear ideas and visual storyboards (AI-assisted when helpful) so you know exactly how the final video will feel before shooting starts.",
      "process.s3Title": "Production & launch",
      "process.s3Body":
        "I deliver finished videos, photos, or newsletters turnkey – ready to publish on Instagram, TikTok, your online shop, or ongoing campaigns.",

      "faq.eyebrow": "FAQ",
      "faq.heading": "Frequently asked questions",
      "faq.q1": "What types of businesses do you work with?",
      "faq.a1":
        "I work with small and medium-sized businesses across a wide range of industries – from trades, manufacturers, and B2B service providers to e-commerce and fashion brands. Past and ongoing projects include Duschking, Cosy Roots, and STIHL Timbersports.",
      "faq.q2": "How much time do I need to invest as a business owner?",
      "faq.a2":
        "As little as possible: after a brief kickoff and your quick sign-off on the storyboard, I handle concept, coordination, editing, and delivery – working like an external creative department that saves you time day to day.",
      "faq.q3": "Do you only work in Essen and NRW or nationwide?",
      "faq.a3":
        "My studio is in Essen in the Ruhr region. On-site shoots take place primarily in Essen, the Ruhr area, and across North Rhine-Westphalia, while concepting, video editing, content strategy, and newsletter marketing run seamlessly remote across Germany, Austria, and Switzerland.",
      "faq.q4": "Do I already need my own photo or video footage?",
      "faq.a4":
        "No. We can start completely from scratch – from idea and storyboard to shoot – or modernize your existing company footage and enhance it with AI-assisted visualizations.",
      "faq.q5": "What is the best way to get started?",
      "faq.a5":
        "Just send a short note using the contact form below or via email. I'll reply within 24 hours so we can schedule a free, no-obligation 20-minute discovery call.",

      "contact.eyebrow": "START A PROJECT",
      "contact.heading": "Let's make your business stand out",
      "contact.subheading":
        "Tell me briefly about your business – I'll get back to you within 24 hours to arrange a no-obligation discovery call.",
      "contact.studioLabel": "STUDIO",
      "contact.directLabel": "DIRECT",
      "contact.formTitle": "Request a discovery call",
      "contact.nameLabel": "Name",
      "contact.namePh": "Your Name",
      "contact.emailLabel": "Email Address",
      "contact.emailPh": "example@domain.com",
      "contact.phoneLabel": "Phone Number (optional)",
      "contact.phonePh": "+49 123 456789",
      "contact.msgLabel": "How can I help?",
      "contact.msgPh": "Tell me briefly about your business and goals ...",
      "contact.submit": "Request discovery call",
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
