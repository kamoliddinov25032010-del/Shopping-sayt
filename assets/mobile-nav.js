/* =========================================================
   PREMIUM 3D MOBILE NAVIGATION
   Muhammadamin AI Lab / Shopping-sayt
   Vanilla JavaScript — no libraries required
   ========================================================= */
(() => {
  "use strict";

  const NAV_SELECTOR = "#navlinks, header nav.navlinks";
  const DOCK_CLASS = "mobile-dock";

  const ICONS = {
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    portfolio: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    bots: '<rect x="4" y="7" width="16" height="13" rx="4"/><path d="M12 3v4M9 13h.01M15 13h.01M9 17h6"/>',
    about: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    awards: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4"/>',
    students: '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    channel: '<path d="m22 2-7 20-4-9-9-4zM22 2 11 13"/>',
    contact: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
    default: '<circle cx="12" cy="12" r="9"/><path d="M8 12h8M12 8v8"/>'
  };

  function normalizePath(path) {
    let value = decodeURI(path || "/").replace(/\\/+/g, "/");
    value = value.replace(/\\/+$/, "");
    if (!value || value.endsWith("/index.html")) {
      value = value.replace(/\\/index\\.html$/, "") + "/index.html";
    }
    return value;
  }

  function iconName(link) {
    const label = (link.textContent + " " + link.getAttribute("href")).toLowerCase();
    if (label.includes("portfolio")) return "portfolio";
    if (label.includes("bot")) return "bots";
    if (label.includes("haqimda") || label.includes("about")) return "about";
    if (label.includes("yutuq") || label.includes("award")) return "awards";
    if (label.includes("oquvchi") || label.includes("student")) return "students";
    if (label.includes("kanal") || label.includes("channel")) return "channel";
    if (label.includes("aloqa") || label.includes("contact")) return "contact";
    if (label.includes("bosh") || label.includes("./") || label.includes("index")) return "home";
    return "default";
  }

  function createDockLink(sourceLink, position) {
    const link = document.createElement("a");
    link.className = `mobile-dock__link mobile-dock__link--${position}`;
    link.href = sourceLink.getAttribute("href") || sourceLink.href;
    link.setAttribute("aria-label", sourceLink.textContent.trim() || "Sahifa");
    if (position === "active") link.setAttribute("aria-current", "page");

    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = ICONS[iconName(sourceLink)] || ICONS.default;
    link.appendChild(svg);

    if (position === "active") {
      const label = document.createElement("span");
      label.className = "mobile-dock__label";
      label.textContent = sourceLink.textContent.trim();
      link.appendChild(label);
    }
    return link;
  }

  function initMobileDock() {
    if (document.querySelector(`.${DOCK_CLASS}`)) return;

    const sourceNav = document.querySelector(NAV_SELECTOR);
    if (!sourceNav) {
      console.warn("[Mobile dock] Navigatsiya topilmadi. HTML ichida #navlinks bo‘lishi kerak.");
      return;
    }

    const sourceLinks = Array.from(sourceNav.querySelectorAll("a[href]"));
    if (sourceLinks.length < 3) {
      console.warn("[Mobile dock] Kamida 3 ta navigatsiya havolasi kerak.");
      return;
    }

    const currentPath = normalizePath(window.location.pathname);
    let activeIndex = sourceLinks.findIndex((link) => {
      const target = new URL(link.getAttribute("href"), window.location.href);
      return normalizePath(target.pathname) === currentPath;
    });

    if (activeIndex < 0) {
      activeIndex = sourceLinks.findIndex((link) => link.getAttribute("aria-current") === "page");
    }
    if (activeIndex < 0) activeIndex = 0;

    const getLink = (index) => sourceLinks[(index + sourceLinks.length) % sourceLinks.length];
    const dock = document.createElement("nav");
    dock.className = DOCK_CLASS;
    dock.setAttribute("aria-label", "Mobil asosiy menyu");
    dock.append(
      createDockLink(getLink(activeIndex - 1), "side"),
      createDockLink(getLink(activeIndex), "active"),
      createDockLink(getLink(activeIndex + 1), "side")
    );

    document.body.appendChild(dock);
    document.documentElement.classList.add("has-mobile-dock");
    console.info("[Mobile dock] Premium 3D menyu tayyor.");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMobileDock, { once: true });
  } else {
    initMobileDock();
  }
})();
