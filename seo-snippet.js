// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.sevengatesjow.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.sevengatesjow.com/","title_tag":"Top Shelf Dit Da Jow & Iron Palm Training | Seven Gates","meta_description":"Handcrafted Dit Da Jow, Iron Palm training liniments, austere training tools, and body oils for martial artists, sports conditioning, injury care and chronic condition relief."},{"page_url":"https://www.sevengatesjow.com/category/all-products","title_tag":"Martial Arts Supplies & Dit Da Jow | Seven Gates Supply","meta_description":"Shop martial arts supplies, Dit Da Jow, Iron Palm training liniments, sports conditioning gear, body oils and creams, and injury management products for training and recovery."},{"page_url":"https://www.sevengatesjow.com/our-story","title_tag":"Handcrafted Martial Arts Remedies & Gear | Seven Gates","meta_description":"Discover Seven Gates: handcrafted martial arts Dit Da Jow, injury management products, austere training tools and body oils crafted to enhance performance and support recovery."},{"page_url":"https://www.sevengatesjow.com/blog","title_tag":"Martial Arts Training & Dit Da Jow Insights | Seven Gates","meta_description":"Explore the Seven Gates blog for martial arts training tips, Iron Palm conditioning, chronic condition relief support and insights on using Dit Da Jow and austere training tools."},{"page_url":"https://www.sevengatesjow.com/contact","title_tag":"Contact Seven Gates for Martial Arts Supplies & Jow","meta_description":"Contact Seven Gates Supply with questions about martial arts supplies, Dit Da Jow, Iron Palm training liniments, injury management products and body oils and creams."},{"page_url":"https://www.sevengatesjow.com/monthly-discounted-special","title_tag":"Dit Da Jow Monthly Discounted Special | Seven Gates","meta_description":"Save on top shelf Dit Da Jow in our monthly discounted special. Handcrafted formulas for Iron Palm training, injury care, sports conditioning and chronic condition relief."},{"page_url":"https://www.sevengatesjow.com/loyalty","title_tag":"Seven Gates Loyalty on Martial Arts Supplies & Jow","meta_description":"Learn about Seven Gates loyalty options for Dit Da Jow, Iron Palm training products, martial arts supplies, austere training tools and body oils and creams."},{"page_url":"https://www.sevengatesjow.com/gift-card","title_tag":"Gift Cards for Dit Da Jow & Martial Arts Gear | Seven Gates","meta_description":"Give the gift of top shelf Dit Da Jow, Iron Palm training liniments, martial arts supplies, sports conditioning gear and body oils and creams with a Seven Gates gift card."}],"keywords":["martial arts supplies","dit da jow","iron palm training","sports conditioning gear","chronic condition relief","handcrafted martial arts","body oils and creams","injury management products","austere training tools","top shelf dit da jow"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.sevengatesjow.com/#organization",
  "name": "Seven Gates Supply",
  "url": "https://www.sevengatesjow.com/",
  "logo": "https://static.wixstatic.com/media/bb2cfe_3a2a4b33d2f347dbb01700a57aa63d9e%7Emv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/bb2cfe_3a2a4b33d2f347dbb01700a57aa63d9e%7Emv2.png",
  "description": "Seven Gates Supply offers handcrafted Dit Da Jow, austere training tools, and performance-enhancing products for martial artists, sports enthusiasts, and individuals managing injuries, trauma, and chronic conditions.",
  "email": "mailto:senseiande@gmail.com",
  "telephone": "+1-530-708-0109",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "80 Antelope Ln",
    "addressLocality": "Alturas",
    "addressRegion": "CA",
    "postalCode": "96101",
    "addressCountry": "US"
  },
  "foundingDate": "1989",
  "sameAs": [
    "https://www.facebook.com",
    "https://www.instagram.com",
    "https://www.pinterest.com"
  ],
  "image": [
    "https://static.wixstatic.com/media/bb2cfe_de5d50a246864c828e4c57a7dbf16962~mv2.jpg/v1/crop/x_0,y_146,w_1024,h_731/fill/w_995,h_731,al_c,q_85,enc_avif,quality_auto/a%20tranquil%20zen%20%2C%20martial%20arts%20theme.jpg"
  ],
  "knowsAbout": [
    "Dit Da Jow",
    "Iron Palm training",
    "martial arts conditioning",
    "austere training gear",
    "injury and trauma support liniments",
    "chronic condition herbal remedies",
    "sports performance and recovery"
  ],
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "Masters Blend Iron Palm Dit Da Jow",
      "url": "https://www.sevengatesjow.com/",
      "price": "20.00",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "Wong Fei Hung (10 Tigers) Iron Palm Dit Da Jow",
      "url": "https://www.sevengatesjow.com/",
      "price": "21.00",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "Advanced Iron Palm Dit Da Jow Variety Pack",
      "url": "https://www.sevengatesjow.com/",
      "price": "40.00",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "Iron Palm Dit Da Jow & Training Bag Combo",
      "url": "https://www.sevengatesjow.com/",
      "price": "32.95",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "Shattering Palm Iron Palm - Dit Da Jow",
      "url": "https://www.sevengatesjow.com/",
      "price": "21.00",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock"
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Seven Gates Supply Product Catalog",
    "url": "https://www.sevengatesjow.com/category/all-products",
    "itemListElement": [
      {
        "@type": "OfferCatalog",
        "name": "Iron Palm & Body Dit Da Jow"
      },
      {
        "@type": "OfferCatalog",
        "name": "Training & Conditioning Dit Da Jow"
      },
      {
        "@type": "OfferCatalog",
        "name": "Injury and Chronic Conditions Dit Da Jow"
      },
      {
        "@type": "OfferCatalog",
        "name": "Austere Training Gear"
      },
      {
        "@type": "OfferCatalog",
        "name": "Therapeutic Balms"
      },
      {
        "@type": "OfferCatalog",
        "name": "Body Oils and Creams"
      },
      {
        "@type": "OfferCatalog",
        "name": "Health & Performance Supplements"
      },
      {
        "@type": "OfferCatalog",
        "name": "Educational & Training Media"
      },
      {
        "@type": "OfferCatalog",
        "name": "Training Manuals"
      },
      {
        "@type": "OfferCatalog",
        "name": "Meditation/Spiritual"
      }
    ]
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+1-530-708-0109",
    "contactType": "customer service",
    "email": "senseiande@gmail.com",
    "areaServed": "US",
    "availableLanguage": [
      "en"
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
