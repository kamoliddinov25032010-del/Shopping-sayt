/* =====================================================================
   PREMIUM GLASS NAVIGATION — Muhammadamin AI Lab / Shopping-sayt
   mobile-nav.js  ·  v2  ·  2026-12-09
   ---------------------------------------------------------------------
   Bitta skript, uchta vazifa:

   1) DESKTOP (> 980px)  — mavjud <nav id="navlinks"> ichiga "suzuvchi
      shisha kapsula" qo'shadi: faol havola ustida turadi, sichqoncha
      boshqasiga borsa silliq siljiydi, hech narsa tanlanmasa yashirinadi.

   2) TELEFON (<= 980px) — pastda suzuvchi shisha dock yaratadi:
      3 ta asosiy sahifa + "Ko'proq" tugmasi. Faol sahifa ko'tarilgan
      shisha kapsula bo'lib turadi (namuna rasmdagi uslub).

   3) "Ko'proq" paneli    — barcha sahifalar 4 ustunli shisha panelda;
      Esc, fonni bosish yoki sahifa almashganda yopiladi.

   HTML o'zgartirilmaydi: hamma tugun shu skriptda yasaladi.
   Tashqi kutubxona yo'q. Klaviatura va ekran o'quvchi uchun to'liq.
   ===================================================================== */
(function () {
  "use strict";

  var NAV_SELECTOR = "#navlinks, header nav.navlinks";
  var DESKTOP_QUERY = "(min-width: 981px)";

  /* Asosiy (dock'da turadigan) sahifalar — href bo'yicha aniqlanadi */
  var PRIMARY_HREFS = ["./", "index.html", "portfolio.html", "contact.html"];

  /* Ikonkalar: 24x24, stroke uslubi */
  var ICONS = {
    home: '<path d="M3.4 10.3 12 3.3l8.6 7v9.1a1.4 1.4 0 0 1-1.4 1.4h-4.4v-6.1H9.2v6.1H4.8a1.4 1.4 0 0 1-1.4-1.4z"/>',
    portfolio: '<rect x="3.2" y="3.2" width="7.2" height="7.2" rx="2.2"/><rect x="13.6" y="3.2" width="7.2" height="7.2" rx="2.2"/><rect x="3.2" y="13.6" width="7.2" height="7.2" rx="2.2"/><rect x="13.6" y="13.6" width="7.2" height="7.2" rx="2.2"/>',
    bots: '<rect x="3.6" y="7.4" width="16.8" height="12.6" rx="4.2"/><path d="M12 2.8v4.6M8.6 13.2h.01M15.4 13.2h.01M9.4 16.6h5.2"/>',
    about: '<circle cx="12" cy="8.2" r="3.9"/><path d="M4.4 21a7.8 7.8 0 0 1 15.2 0"/>',
    awards: '<path d="M8.2 21h7.6M12 17.4V21M7.2 3.6h9.6v5.2a4.8 4.8 0 0 1-9.6 0zM7.2 5.6H4.4v2.2a4.3 4.3 0 0 0 4.1 4.3M16.8 5.6h2.8v2.2a4.3 4.3 0 0 1-4.1 4.3"/>',
    students: '<path d="M15.8 21v-2.1a4.2 4.2 0 0 0-4.2-4.2H7.8a4.2 4.2 0 0 0-4.2 4.2V21M9.7 10.8a3.9 3.9 0 1 0 0-7.8 3.9 3.9 0 0 0 0 7.8zM20.4 21v-2.1a4.2 4.2 0 0 0-3.1-4M15.9 3.3a3.9 3.9 0 0 1 0 7.6"/>',
    channel: '<path d="M21.4 3.1 10.9 13.6M21.4 3.1l-6.6 18.2-3.9-7.7-7.7-3.9z"/>',
    contact: '<rect x="3.2" y="5.2" width="17.6" height="13.6" rx="3.4"/><path d="m4.4 7.6 7.6 5.6 7.6-5.6"/>',
    grid: '<circle cx="7" cy="7" r="1.7"/><circle cx="12" cy="7" r="1.7"/><circle cx="17" cy="7" r="1.7"/><circle cx="7" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="17" cy="12" r="1.7"/><circle cx="7" cy="17" r="1.7"/><circle cx="12" cy="17" r="1.7"/><circle cx="17" cy="17" r="1.7"/>',
    default: '<circle cx="12" cy="12" r="8.4"/><path d="M8.6 12h6.8M12 8.6v6.8"/>'
  };

  /* ------------------------------------------------------------------
     Yordamchi funksiyalar
     ------------------------------------------------------------------ */
  function normPath(value) {
    var path = String(value || "/").split("?")[0].split("#")[0];
    try { path = decodeURI(path); } catch (e) { /* e'tiborsiz */ }
    path = path.replace(/\/{2,}/g, "/");
    if (/\/$/.test(path)) path += "index.html";
    if (!/\.html?$/.test(path) && path.charAt(path.length - 1) !== "/") path += "/index.html";
    return path;
  }

  function hrefOf(link) {
    return link.getAttribute("href") || "";
  }

  function absolutePath(href) {
    try { return normPath(new URL(href || "/", window.location.href).pathname); }
    catch (e) { return normPath(href); }
  }

  function samePath(a, b) { return absolutePath(a) === absolutePath(b); }

  function iconKey(link) {
    var text = (link.textContent || "").toLowerCase();
    var href = hrefOf(link).toLowerCase();
    var both = text + " " + href;

    if (both.indexOf("portfolio") > -1 || both.indexOf("ishlar") > -1) return "portfolio";
    if (both.indexOf("bot") > -1) return "bots";
    if (both.indexOf("haqimda") > -1 || both.indexOf("about") > -1) return "about";
    if (both.indexOf("yutuq") > -1 || both.indexOf("award") > -1) return "awards";
    if (both.indexOf("o\u2018quvchi") > -1 || both.indexOf("o'quvchi") > -1 || both.indexOf("student") > -1) return "students";
    if (both.indexOf("kanal") > -1 || both.indexOf("channel") > -1) return "channel";
    if (both.indexOf("aloqa") > -1 || both.indexOf("contact") > -1) return "contact";
    if (href === "./" || href === "index.html" || href === "" || both.indexOf("bosh") > -1) return "home";
    return "default";
  }

  function shortLabel(link) {
    var text = (link.textContent || "").replace(/\s+/g, " ").trim();
    if (!text) return "Sahifa";
    /* uzun nomlarni qisqartiramiz: "Men haqimda" -> "Haqimda" */
    var map = {
      "bosh sahifa": "Bosh",
      "men haqimda": "Haqimda",
      "yutuqlarim": "Yutuqlar",
      "o\u2018quvchilarim": "O\u2018quvchi",
      "o'quvchilarim": "O'quvchi",
      "kanalim": "Kanal",
      "aloqa": "Aloqa",
      "botlarim": "Botlar",
      "portfolio": "Portfolio"
    };
    var key = text.toLowerCase();
    if (map[key]) return map[key];
    if (text.length > 10) return text.slice(0, 9).trim() + "\u2026";
    return text;
  }

  function svgFor(key) {
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.innerHTML = ICONS[key] || ICONS.default;
    return svg;
  }

  /* ------------------------------------------------------------------
     Holat
     ------------------------------------------------------------------ */
  var sourceNav = null;
  var sourceLinks = [];
  var activeIndex = 0;
  var capsule = null;
  var dock = null;
  var sheet = null;
  var lastFocused = null;

  /* ------------------------------------------------------------------
     DESKTOP: suzuvchi kapsula
     ------------------------------------------------------------------ */
  function placeCapsule(link, ghost) {
    if (!capsule || !sourceNav) return;
    if (!link) {
      capsule.classList.add("is-ghost");
      return;
    }
    var navBox = sourceNav.getBoundingClientRect();
    var linkBox = link.getBoundingClientRect();
    var offset = linkBox.left - navBox.left;
    capsule.style.width = linkBox.width + "px";
    capsule.style.transform = "translateX(" + offset + "px)";
    capsule.classList.remove("is-ghost");
    capsule.style.opacity = "1";
    if (ghost) capsule.classList.add("is-ghost");
  }

  function initCapsule() {
    if (!sourceNav || capsule) return;
    capsule = document.createElement("span");
    capsule.className = "mnav-capsule";
    capsule.setAttribute("aria-hidden", "true");
    sourceNav.appendChild(capsule);

    var activeLink = sourceLinks[activeIndex];
    var settle = function () {
      placeCapsule(activeLink, false);
      capsule.style.opacity = "1";
    };

    requestAnimationFrame(function () { requestAnimationFrame(settle); });
    window.addEventListener("load", settle);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(settle);
    window.addEventListener("resize", function () { placeCapsule(activeLink, false); });

    if (window.ResizeObserver) {
      new ResizeObserver(function () { placeCapsule(activeLink, false); }).observe(sourceNav);
    }

    sourceLinks.forEach(function (link) {
      link.addEventListener("pointerenter", function () { placeCapsule(link, true); });
      link.addEventListener("focus", function () { placeCapsule(link, true); });
      link.addEventListener("pointerleave", function () { placeCapsule(activeLink, false); });
      link.addEventListener("blur", function () { placeCapsule(activeLink, false); });
    });

    sourceNav.addEventListener("pointerleave", function () { placeCapsule(activeLink, false); });
  }

  function initScrollState() {
    var shell = document.querySelector("header .nav");
    if (!shell) return;
    var onScroll = function () {
      if (window.scrollY > 24) shell.classList.add("is-scrolled");
      else shell.classList.remove("is-scrolled");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------
     MOBIL: dock + "Ko'proq" paneli
     ------------------------------------------------------------------ */
  function pickPrimary() {
    /* 1) home / portfolio / contact — mavjud bo'lsa */
    var wanted = [];
    var used = {};

    function find(predicate) {
      for (var i = 0; i < sourceLinks.length; i++) {
        if (used[i]) continue;
        if (predicate(sourceLinks[i], i)) return i;
      }
      return -1;
    }

    var homeIdx = find(function (link) {
      var h = hrefOf(link);
      return h === "./" || h === "index.html" || /(^|\/)index\.html$/.test(h);
    });
    if (homeIdx > -1) { wanted.push(homeIdx); used[homeIdx] = true; }

    var portIdx = find(function (link) { return /portfolio/i.test(hrefOf(link)); });
    if (portIdx > -1) { wanted.push(portIdx); used[portIdx] = true; }

    /* faol sahifa albatta dock'da bo'lishi kerak */
    if (wanted.indexOf(activeIndex) === -1) {
      if (activeIndex > -1) { wanted.push(activeIndex); used[activeIndex] = true; }
    } else {
      var contactIdx = find(function (link) { return /contact|aloqa/i.test(hrefOf(link)); });
      if (contactIdx > -1) { wanted.push(contactIdx); used[contactIdx] = true; }
    }

    /* 3 taga to'ldiramiz */
    for (var i = 0; i < sourceLinks.length && wanted.length < 3; i++) {
      if (used[i]) continue;
      if (i === activeIndex) continue;
      wanted.push(i);
      used[i] = true;
    }

    return wanted.slice(0, 3);
  }

  function makeDockItem(link, isActive) {
    var item = document.createElement("a");
    item.className = "mnav-dock__item" + (isActive ? " is-active" : "");
    item.href = hrefOf(link) || "#";
    if (isActive) item.setAttribute("aria-current", "page");
    item.setAttribute("aria-label", (link.textContent || "").trim() || "Sahifa");

    item.appendChild(svgFor(iconKey(link)));

    var label = document.createElement("span");
    label.className = "mnav-dock__label";
    label.textContent = shortLabel(link);
    item.appendChild(label);

    return item;
  }

  function buildDock() {
    var primary = pickPrimary();
    dock = document.createElement("nav");
    dock.className = "mnav-dock";
    dock.setAttribute("aria-label", "Asosiy menyu");

    primary.forEach(function (index) {
      dock.appendChild(makeDockItem(sourceLinks[index], index === activeIndex));
    });

    /* "Ko'proq" */
    var more = document.createElement("button");
    more.type = "button";
    more.className = "mnav-dock__item mnav-dock__more";
    more.setAttribute("aria-label", "Barcha sahifalar");
    more.setAttribute("aria-expanded", "false");
    more.setAttribute("aria-controls", "mnav-sheet");
    more.dataset.hasActive = primary.indexOf(activeIndex) > -1 ? "false" : "true";

    var moreSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    moreSvg.setAttribute("viewBox", "0 0 24 24");
    moreSvg.setAttribute("aria-hidden", "true");
    moreSvg.setAttribute("focusable", "false");
    moreSvg.innerHTML = ICONS.grid;
    more.appendChild(moreSvg);

    var moreLabel = document.createElement("span");
    moreLabel.className = "mnav-dock__label";
    moreLabel.textContent = "Ko\u2018proq";
    more.appendChild(moreLabel);

    more.addEventListener("click", function (event) {
      event.stopPropagation();
      openSheet();
    });

    dock.appendChild(more);
    document.body.appendChild(dock);
    return more;
  }

  function buildSheet() {
    sheet = document.createElement("div");
    sheet.className = "mnav-sheet";
    sheet.id = "mnav-sheet";
    sheet.setAttribute("aria-hidden", "true");
    sheet.dataset.open = "false";

    var scrim = document.createElement("div");
    scrim.className = "mnav-sheet__scrim";
    scrim.addEventListener("click", closeSheet);
    sheet.appendChild(scrim);

    var panel = document.createElement("div");
    panel.className = "mnav-sheet__panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-labelledby", "mnav-sheet-title");

    var handle = document.createElement("div");
    handle.className = "mnav-sheet__handle";
    handle.setAttribute("aria-hidden", "true");
    panel.appendChild(handle);

    var head = document.createElement("div");
    head.className = "mnav-sheet__head";
    var title = document.createElement("h2");
    title.className = "mnav-sheet__title";
    title.id = "mnav-sheet-title";
    title.textContent = "Barcha sahifalar";
    var hint = document.createElement("span");
    hint.className = "mnav-sheet__hint";
    hint.textContent = sourceLinks.length + " ta";
    head.appendChild(title);
    head.appendChild(hint);
    panel.appendChild(head);

    var grid = document.createElement("div");
    grid.className = "mnav-sheet__grid";

    sourceLinks.forEach(function (link, index) {
      var item = document.createElement("a");
      item.className = "mnav-sheet__link";
      item.href = hrefOf(link) || "#";
      if (index === activeIndex) item.setAttribute("aria-current", "page");
      item.appendChild(svgFor(iconKey(link)));

      var text = document.createElement("span");
      text.textContent = (link.textContent || "").trim() || "Sahifa";
      item.appendChild(text);

      grid.appendChild(item);
    });

    panel.appendChild(grid);
    sheet.appendChild(panel);
    document.body.appendChild(sheet);

    /* focus trap */
    sheet.addEventListener("keydown", function (event) {
      if (event.key !== "Tab") return;
      var focusables = panel.querySelectorAll("a[href], button");
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  function openSheet() {
    if (!sheet) return;
    lastFocused = document.activeElement;
    sheet.dataset.open = "true";
    sheet.setAttribute("aria-hidden", "false");
    document.body.classList.add("mnav-sheet-open");
    var more = document.querySelector(".mnav-dock__more");
    if (more) more.setAttribute("aria-expanded", "true");
    var first = sheet.querySelector("a[href]");
    if (first) setTimeout(function () { first.focus(); }, 180);
  }

  function closeSheet() {
    if (!sheet || sheet.dataset.open !== "true") return;
    sheet.dataset.open = "false";
    sheet.setAttribute("aria-hidden", "true");
    document.body.classList.remove("mnav-sheet-open");
    var more = document.querySelector(".mnav-dock__more");
    if (more) more.setAttribute("aria-expanded", "false");
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  /* ------------------------------------------------------------------
     Ishga tushirish
     ------------------------------------------------------------------ */
  function init() {
    sourceNav = document.querySelector(NAV_SELECTOR);
    if (!sourceNav) return;

    sourceLinks = Array.prototype.slice.call(sourceNav.querySelectorAll("a[href]"));
    if (!sourceLinks.length) return;

    /* faol sahifani aniqlash */
    var current = normPath(window.location.pathname);
    activeIndex = -1;
    for (var i = 0; i < sourceLinks.length; i++) {
      if (absolutePath(hrefOf(sourceLinks[i])) === current) { activeIndex = i; break; }
    }
    if (activeIndex < 0) {
      for (var j = 0; j < sourceLinks.length; j++) {
        if (sourceLinks[j].getAttribute("aria-current")) { activeIndex = j; break; }
      }
    }
    if (activeIndex < 0) activeIndex = 0;

    /* faol havolani belgilash (repodagi sahifalarda ba'zilari belgilanmagan) */
    sourceLinks.forEach(function (link, index) {
      if (index === activeIndex) link.setAttribute("aria-current", "page");
    });

    initCapsule();
    initScrollState();
    buildDock();
    buildSheet();

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeSheet();
    });

    var desktop = window.matchMedia(DESKTOP_QUERY);
    var onModeChange = function (event) {
      if (event.matches) closeSheet();
      else placeCapsule(sourceLinks[activeIndex], false);
    };
    if (desktop.addEventListener) desktop.addEventListener("change", onModeChange);
    else if (desktop.addListener) desktop.addListener(onModeChange);

    window.addEventListener("resize", function () {
      if (window.innerWidth > 980) closeSheet();
    });

    document.documentElement.classList.add("has-glass-nav");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
