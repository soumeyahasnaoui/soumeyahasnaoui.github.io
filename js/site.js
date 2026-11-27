/* Soumeya Hasnaoui — link page
   =====================================================================
   EDIT HERE: contact details, social links and photoshoots.
   - Links with an empty url are hidden on the live page
     (while DRAFT = true they show as a dashed "link coming" row).
   ===================================================================== */
var DRAFT = false;

var CONTACT = {
  whatsapp: "971509374448",   // Speed's booking number, digits only with country code, e.g. 9715XXXXXXXX
  email: "speedmarketing.uae@gmail.com"       // Speed's booking email
};

var SOCIALS = [
  { key: "instagram", icon: "ig", name: "Instagram", handle: "@sou_mee_ya", url: "https://www.instagram.com/sou_mee_ya/" },
  { key: "tiktok",    icon: "tt", name: "TikTok",    handle: "@souma_hss",  url: "https://www.tiktok.com/@souma_hss" },
  { key: "youtube",   icon: "yt", name: "YouTube",   handle: "",            url: "" }
];

/* Comp card. Metric values first, imperial second ("" hides a line).
   Bust and waist: add them when measured, e.g. bust: ["86", "34"]. */
var PROFILE = {
  photo: "comp",          // img/comp-480 / comp-738
  height: ["165", "5'5\""],
  bust:   ["", ""],
  waist:  ["", ""],
  hips:   ["97", "38"],
  dress:  "M",
  shoes:  ["38", "7.5"],            // EU, US
  hair:   { en: "Black", fr: "Noirs", ar: "أسود" },
  eyes:   { en: "Hazel", fr: "Noisette", ar: "عسلي" },
  based:  { en: "Dubai", fr: "Dubaï", ar: "دبي" }
};

/* Photoshoots, in the order they appear on the Work page.
   Each photo has files in img/: <id>-480 / -960 / -1440 (.webp and .jpg). */
var SHOOTS = [
  { id: "lux", kind: "makeup",
    title: { en: "Luxury Make-Up", fr: "Maquillage de luxe", ar: "مكياج فاخر" },
    film: { src: "media/film-720.mp4", poster: "media/film-poster.jpg" },
    photos: [ ["lux-1", 1440, 2160], ["lux-2", 1440, 2160], ["lux-3", 1440, 2160], ["lux-4", 1440, 2160] ] },
  { id: "bridal", kind: "makeup",
    title: { en: "Bridal Glam", fr: "Glamour nuptial", ar: "إطلالة العروس" },
    photos: [ ["bridal-1", 1284, 1452], ["bridal-2", 928, 1152], ["bridal-3", 928, 1152] ] },
  { id: "brown", kind: "fashion",
    title: { en: "The Copper Gown", fr: "La robe cuivre", ar: "الفستان النحاسي" },
    photos: [ ["brown-1", 1072, 1600], ["brown-2", 928, 1152], ["brown-3", 928, 1152] ] },
  { id: "bride", kind: "makeup",
    title: { en: "The Bride", fr: "La mariée", ar: "العروس" },
    photos: [ ["bride-1", 1066, 1600] ] },
  { id: "blue", kind: "fashion",
    title: { en: "Cobalt", fr: "Cobalt", ar: "الأزرق الكوبالتي" },
    photos: [ ["blue-1", 720, 1044] ] }
];

/* ===== text ===== */
var T = {
  en: {
    tabHome: "Home", tabWork: "Work", waFloat: "Book on WhatsApp",
    subtitle: "Model · Dubai",
    represented: "Represented by Speed Marketing Agency",
    book: "Book Soumeya", bookSub: "WhatsApp · Speed Marketing Agency",
    viewWork: "View her work", viewWorkSub: "Make-up & fashion photoshoots",
    follow: "Follow", bookings: "Bookings", profile: "Profile", measurements: "Measurements", height: "Height", bust: "Bust", waist: "Waist", hips: "Hips", dress: "Size", shoes: "Shoes", hair: "Hair", eyes: "Eyes", based: "Based",
    email: "Email the agency", soon: "Link coming",
    workLabel: "Portfolio", workTitle: "The Work", workSub: "Make-up & fashion photoshoots",
    makeup: "Make-up", fashion: "Fashion", photo: "photo", photos: "photos", film: "Film", watch: "Watch the film",
    wa: "Hello, I'd like to inquire about booking Soumeya Hasnaoui for…"
  },
  fr: {
    tabHome: "Accueil", tabWork: "Portfolio", waFloat: "Réserver sur WhatsApp",
    subtitle: "Mannequin · Dubaï",
    represented: "Représentée par Speed Marketing Agency",
    book: "Réserver Soumeya", bookSub: "WhatsApp · Speed Marketing Agency",
    viewWork: "Voir ses réalisations", viewWorkSub: "Séances maquillage & mode",
    follow: "Suivre", bookings: "Réservations", profile: "Profil", measurements: "Mensurations", height: "Taille", bust: "Poitrine", waist: "Tour de taille", hips: "Hanches", dress: "Taille vêt.", shoes: "Pointure", hair: "Cheveux", eyes: "Yeux", based: "Basée à",
    email: "Écrire à l’agence", soon: "Lien à venir",
    workLabel: "Portfolio", workTitle: "Réalisations", workSub: "Séances maquillage & mode",
    makeup: "Maquillage", fashion: "Mode", photo: "photo", photos: "photos", film: "Film", watch: "Voir le film",
    wa: "Bonjour, je souhaiterais me renseigner sur la réservation de Soumeya Hasnaoui pour…"
  },
  ar: {
    tabHome: "الرئيسية", tabWork: "الأعمال", waFloat: "احجز عبر واتساب",
    subtitle: "عارضة أزياء · دبي",
    represented: "تمثّلها Speed Marketing Agency",
    book: "احجز سمية", bookSub: "واتساب · Speed Marketing Agency",
    viewWork: "شاهد أعمالها", viewWorkSub: "جلسات تصوير المكياج والأزياء",
    follow: "تابعها", bookings: "الحجوزات", profile: "الملف الشخصي", measurements: "المقاسات", height: "الطول", bust: "الصدر", waist: "الخصر", hips: "الأرداف", dress: "مقاس الفستان", shoes: "مقاس الحذاء", hair: "الشعر", eyes: "العينان", based: "المدينة",
    email: "راسل الوكالة", soon: "الرابط قريباً",
    workLabel: "ملف الأعمال", workTitle: "الأعمال", workSub: "جلسات تصوير المكياج والأزياء",
    makeup: "مكياج", fashion: "أزياء", photo: "صورة", photos: "صور", film: "فيلم", watch: "شاهد الفيلم",
    wa: "مرحباً، أودّ الاستفسار عن حجز سمية حسناوي من أجل…"
  }
};

/* ===== icons (thin, single colour) ===== */
var I = {
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.9"/><circle cx="17.2" cy="6.8" r=".5" fill="currentColor"/></svg>',
  tt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="M14.5 3.5h-2.8v11.8a2.6 2.6 0 1 1-2.6-2.6V9.9a5.4 5.4 0 1 0 5.4 5.4V9.2a7 7 0 0 0 4 1.3V7.7c-2.2 0-4-1.8-4-4.2z"/></svg>',
  yt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10.2 9.3v5.4l4.6-2.7z" fill="currentColor"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></svg>',
  work: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><rect x="4" y="3.5" width="11" height="15"/><path d="M8 21h11.5V7"/></svg>',
  go: '<svg class="go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-5-5 5 5-5 5"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l10.5-6.5z"/></svg>'
};

(function () {
  "use strict";
  var root = document.documentElement, lang = "en", view = "home";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function t(k) { return T[lang][k] || T.en[k] || ""; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function waUrl() { return CONTACT.whatsapp ? "https://wa.me/" + CONTACT.whatsapp + "?text=" + encodeURIComponent(t("wa")) : ""; }

  /* ---------- tracking (GoatCounter, once its script is added) ---------- */
  function track(name) {
    if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: "click-" + name, title: name, event: true });
  }
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-track]");
    if (el) track(el.getAttribute("data-track"));
  });

  /* ---------- home links ---------- */
  function row(o) {
    if (!o.url && !o.action && !DRAFT) return "";
    var pending = !o.url && !o.action;
    var attrs = o.action ? 'href="#work" data-go="work"'
      : o.url ? 'href="' + esc(o.url) + '"' + (/^https?:/.test(o.url) ? ' target="_blank" rel="noopener"' : "")
      : 'aria-disabled="true"';
    return '<a class="row ' + (o.cls || "") + (pending ? " todo" : "") + '" ' + attrs + (o.track ? ' data-track="' + o.track + '"' : "") + '>' +
      '<span class="ic">' + I[o.icon] + '</span>' +
      '<span class="tx"><b>' + esc(o.title) + '</b><small><bdi>' + esc(pending ? t("soon") : o.sub) + '</bdi></small></span>' +
      I.go + '</a>';
  }
  var units = "cm";
  function compCard() {
    var P = PROFILE, metric = units === "cm";
    function m(key, unitM, unitI) {
      var v = P[key]; if (!v || !v[0]) return "";
      return '<div class="m"><dt>' + esc(t(key)) + '</dt><dd><span class="n">' + esc(metric ? v[0] : v[1]) + '</span>' +
        '<span class="u">' + (metric ? unitM : unitI) + '</span></dd></div>';
    }
    function word(o) { return typeof o === "string" ? o : (o[lang] || o.en); }
    var ms = m("height", "cm", "") + m("bust", "cm", "in") + m("waist", "cm", "in") + m("hips", "cm", "in") +
      (P.dress ? '<div class="m"><dt>' + esc(t("dress")) + '</dt><dd><span class="n">' + esc(P.dress) + '</span></dd></div>' : "") +
      m("shoes", "EU", "US");
    return '<section class="comp" aria-label="' + esc(t("measurements")) + '">' +
      '<div class="comp-photo">' + ('<picture><source type="image/webp" srcset="img/' + P.photo + '-480.webp 480w, img/' + P.photo + '-738.webp 738w" sizes="(min-width:600px) 220px, 40vw">' +
        '<img src="img/' + P.photo + '-738.jpg" srcset="img/' + P.photo + '-480.jpg 480w, img/' + P.photo + '-738.jpg 738w" sizes="(min-width:600px) 220px, 40vw" width="738" height="1108" loading="lazy" decoding="async" draggable="false" alt="Soumeya Hasnaoui"></picture>') + '</div>' +
      '<div class="comp-body">' +
        '<div class="comp-top"><h2>' + esc(t("measurements")) + '</h2>' +
        '<div class="units" role="group" aria-label="Units"><button type="button" data-units="cm" aria-pressed="' + metric + '">cm</button>' +
        '<button type="button" data-units="in" aria-pressed="' + !metric + '">in</button></div></div>' +
        '<dl class="measure">' + ms + '</dl>' +
        '<dl class="traits"><div><dt>' + esc(t("hair")) + '</dt><dd>' + esc(word(P.hair)) + '</dd></div>' +
        '<div><dt>' + esc(t("eyes")) + '</dt><dd>' + esc(word(P.eyes)) + '</dd></div>' +
        '<div><dt>' + esc(t("based")) + '</dt><dd>' + esc(word(P.based)) + '</dd></div></dl>' +
      '</div></section>';
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-units]");
    if (b) { units = b.getAttribute("data-units"); renderLinks(); }
  });

  function renderLinks() {
    var h = "";
    h += '<div class="group">' +
      row({ cls: "feature js-book", icon: "wa", title: t("book"), sub: t("bookSub"), url: waUrl(), track: "book-whatsapp" }) +
      row({ cls: "outline", icon: "work", title: t("viewWork"), sub: t("viewWorkSub"), action: "work", track: "view-work" }) +
      '</div>';
    h += compCard();
    h += '<div class="group"><h2>' + esc(t("follow")) + '</h2>' +
      SOCIALS.map(function (s) { return row({ icon: s.icon, title: s.name, sub: s.handle, url: s.url, track: "social-" + s.key }); }).join("") +
      '</div>';
    h += '<div class="group"><h2>' + esc(t("bookings")) + '</h2>' +
      row({ cls: "mail", icon: "mail", title: t("email"), sub: CONTACT.email, url: CONTACT.email ? "mailto:" + CONTACT.email : "", track: "email" }) +
      '</div>';
    document.getElementById("links").innerHTML = h;
  }

  /* ---------- work: photoshoots ---------- */
  function pic(id, w, h, sizes, eager) {
    var s = function (ext) { return "img/" + id + "-480." + ext + " 480w, img/" + id + "-960." + ext + " 960w, img/" + id + "-1440." + ext + " 1440w"; };
    return '<picture><source type="image/webp" srcset="' + s("webp") + '" sizes="' + sizes + '">' +
      '<img src="img/' + id + '-960.jpg" srcset="' + s("jpg") + '" sizes="' + sizes + '" width="' + w + '" height="' + h + '"' +
      (eager ? "" : ' loading="lazy"') + ' decoding="async" draggable="false" alt=""></picture>';
  }
  function renderShoots() {
    document.getElementById("shoots").innerHTML = SHOOTS.map(function (s, si) {
      var count = s.photos.length;
      var meta = t(s.kind) + " · " + count + " " + t(count === 1 ? "photo" : "photos") + (s.film ? " · " + t("film") : "");
      var single = count === 1 && !s.film;
      var items = "";
      if (s.film) {
        items += '<li class="item film"><button type="button" class="shot" data-shoot="' + si + '" data-i="0" aria-label="' + esc(t("watch")) + '">' +
          '<img src="' + s.film.poster + '" loading="lazy" decoding="async" alt="" draggable="false">' +
          '<span class="play">' + I.play + '<em>' + esc(t("watch")) + '</em></span></button></li>';
      }
      s.photos.forEach(function (p, pi) {
        var alt = "Soumeya Hasnaoui — " + s.title.en + " (" + (pi + 1) + "/" + count + ")";
        items += '<li class="item"><button type="button" class="shot" data-shoot="' + si + '" data-i="' + (pi + (s.film ? 1 : 0)) + '" aria-label="' + esc(alt) + '">' +
          pic(p[0], p[1], p[2], single ? "(min-width:900px) 60vw, 100vw" : "(min-width:900px) 46vh, 80vw") + '</button></li>';
      });
      return '<article class="shoot' + (single ? " single" : "") + '">' +
        '<header class="shoot-head">' +
        '<h3>' + esc(s.title[lang] || s.title.en) + '</h3><p class="meta">' + esc(meta) + '</p></header>' +
        '<ul class="strip">' + items + '</ul></article>';
    }).join("");
  }

  /* ---------- language ---------- */
  function applyText() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-current", b.getAttribute("data-lang") === lang ? "true" : "false"); });
    renderLinks(); renderShoots(); updateBook(); movePill();
  }
  function updateBook() {
    var u = waUrl();
    document.querySelectorAll(".btn-book,.wa-float").forEach(function (a) {
      if (u) { a.href = u; a.target = "_blank"; a.rel = "noopener"; } else { a.removeAttribute("href"); a.setAttribute("aria-disabled", "true"); }
    });
  }
  function setLang(l, save) {
    lang = T[l] ? l : "en";
    root.lang = lang; root.dir = lang === "ar" ? "rtl" : "ltr";
    applyText();
    if (save) { try { localStorage.setItem("sh-lang", lang); } catch (e) {} }
  }
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang"), true); writeHash(); });
  });

  /* ---------- Home / Work switch ---------- */
  var pill = document.querySelector(".pill");
  function movePill() {
    var tab = document.querySelector('.tab[data-view="' + view + '"]');
    if (!tab || !pill) return;
    pill.style.width = tab.offsetWidth + "px";
    pill.style.transform = "translateX(" + (tab.offsetLeft - 4) + "px)";
  }
  function show(v, instant) {
    view = v === "work" ? "work" : "home";
    document.querySelectorAll(".tab").forEach(function (b) { b.setAttribute("aria-selected", b.getAttribute("data-view") === view ? "true" : "false"); });
    document.querySelectorAll(".view").forEach(function (el) {
      var on = el.getAttribute("data-view") === view;
      el.hidden = !on; el.classList.toggle("on", on);
    });
    document.body.classList.toggle("is-work", view === "work");
    movePill();
    var vid = document.querySelector(".hero-video");
    if (vid && !reduce) { if (view === "home") { var p = vid.play(); if (p && p.catch) p.catch(function () {}); } else vid.pause(); }
    window.scrollTo({ top: 0, behavior: instant || reduce ? "auto" : "smooth" });
    onScroll();
  }
  document.querySelectorAll(".tab").forEach(function (b) {
    b.addEventListener("click", function () { show(b.getAttribute("data-view")); writeHash(); });
  });
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-go]");
    if (a) { e.preventDefault(); show(a.getAttribute("data-go")); writeHash(); }
  });

  /* ---------- URL: #work, #fr, #ar, #ar-work ---------- */
  function readHash() {
    var parts = (location.hash || "").replace("#", "").toLowerCase().split("-");
    var l = null, v = "home";
    parts.forEach(function (p) { if (T[p]) l = p; if (p === "work") v = "work"; });
    return { lang: l, view: v };
  }
  function writeHash() {
    var bits = [];
    if (lang !== "en") bits.push(lang);
    if (view === "work") bits.push("work");
    history.replaceState(null, "", location.pathname + location.search + (bits.length ? "#" + bits.join("-") : ""));
  }
  window.addEventListener("hashchange", function () { var h = readHash(); if (h.lang) setLang(h.lang, true); show(h.view, true); });

  /* ---------- top bar ---------- */
  var bar = document.getElementById("topbar");
  function onScroll() { bar.classList.toggle("solid", view === "work" || window.scrollY > window.innerHeight * 0.6); }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", movePill);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(movePill);

  /* ---------- hero video ---------- */
  var vid = document.querySelector(".hero-video");
  if (vid) {
    var ready = function () { vid.classList.add("ready"); };
    if (reduce) { vid.removeAttribute("autoplay"); vid.pause(); ready(); }
    else { if (vid.readyState >= 2) ready(); else vid.addEventListener("loadeddata", ready, { once: true }); setTimeout(ready, 2500); }
  }

  /* ---------- lightbox ---------- */
  var lb = document.getElementById("lightbox"), track_ = document.getElementById("lbTrack"),
      count = document.getElementById("lbCount"), lbTitle = document.getElementById("lbTitle"), lastFocus = null;
  function openLb(si, start) {
    var s = SHOOTS[si], h = "";
    if (s.film) h += '<li><video src="' + s.film.src + '" poster="' + s.film.poster + '" controls playsinline preload="none"></video></li>';
    s.photos.forEach(function (p) { h += "<li>" + pic(p[0], p[1], p[2], "100vw", true) + "</li>"; });
    track_.innerHTML = h;
    lbTitle.textContent = s.title[lang] || s.title.en;
    lastFocus = document.activeElement;
    lb.hidden = false; document.body.style.overflow = "hidden";
    requestAnimationFrame(function () {
      track_.children[start].scrollIntoView({ inline: "center", block: "nearest", behavior: "auto" });
      lb.classList.add("open"); setCount();
      if (s.film && start === 0) { var v = track_.querySelector("video"); var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      lb.querySelector(".lb-close").focus();
    });
  }
  function closeLb() {
    lb.classList.remove("open"); document.body.style.overflow = "";
    track_.querySelectorAll("video").forEach(function (v) { v.pause(); });
    setTimeout(function () { lb.hidden = true; track_.innerHTML = ""; }, 400);
    if (lastFocus) lastFocus.focus();
  }
  function cur() { return Math.round(Math.abs(track_.scrollLeft) / Math.max(1, track_.clientWidth)); }
  function setCount() { count.textContent = track_.children.length > 1 ? (cur() + 1) + " / " + track_.children.length : ""; }
  function go(d) {
    var n = Math.max(0, Math.min(track_.children.length - 1, cur() + d));
    track_.children[n].scrollIntoView({ inline: "center", block: "nearest", behavior: reduce ? "auto" : "smooth" });
  }
  track_.addEventListener("scroll", function () {
    requestAnimationFrame(setCount);
    track_.querySelectorAll("video").forEach(function (v) { if (cur() !== 0) v.pause(); });
  }, { passive: true });
  document.getElementById("shoots").addEventListener("click", function (e) {
    var b = e.target.closest(".shot");
    if (b) openLb(+b.getAttribute("data-shoot"), +b.getAttribute("data-i"));
  });
  lb.querySelector(".lb-close").addEventListener("click", closeLb);
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    var rtl = root.dir === "rtl";
    if (e.key === "Escape") closeLb();
    else if (e.key === "ArrowRight") go(rtl ? -1 : 1);
    else if (e.key === "ArrowLeft") go(rtl ? 1 : -1);
  });

  /* ---------- light image-download deterrence ---------- */
  document.addEventListener("contextmenu", function (e) { if (e.target.tagName === "IMG" || e.target.tagName === "VIDEO") e.preventDefault(); });

  /* ---------- start ---------- */
  var h0 = readHash(), saved = null;
  try { saved = localStorage.getItem("sh-lang"); } catch (e) {}
  setLang(h0.lang || (T[saved] ? saved : "en"), !!h0.lang);
  show(h0.view, true);
})();
