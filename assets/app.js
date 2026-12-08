/* MOBILE DOCK BOOTSTRAP — runs before other page scripts */
(() => {
  const buildDock = () => {
    const source = document.querySelector("#navlinks");
    if (!source || document.querySelector(".mobile-dock")) return;
    const links = [...source.querySelectorAll("a[href]")];
    if (links.length < 3) return;
    const currentPath = location.pathname.replace(/\\/$/, "/index.html");
    let activeIndex = links.findIndex(a => a.hasAttribute("aria-current") || new URL(a.href, location.href).pathname === currentPath);
    if (activeIndex < 0) activeIndex = 0;
    const pick = (i) => links[(i + links.length) % links.length];
    const iconPaths = {
      home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
      grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
      bot:'<rect x="4" y="7" width="16" height="13" rx="4"/><path d="M12 3v4M9 13h.01M15 13h.01M9 17h6"/>',
      user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
      trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4"/>',
      users:'<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
      send:'<path d="m22 2-7 20-4-9-9-4zM22 2 11 13"/>',
      mail:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>'
    };
    const iconFor = a => {
      const key = (a.textContent + " " + a.getAttribute("href")).toLowerCase();
      if (key.includes("bosh") || key.includes("./")) return "home";
      if (key.includes("portfolio")) return "grid";
      if (key.includes("bot")) return "bot";
      if (key.includes("haqimda") || key.includes("about")) return "user";
      if (key.includes("yutuq")) return "trophy";
      if (key.includes("oquvchi")) return "users";
      if (key.includes("kanal")) return "send";
      return "mail";
    };
    const makeLink = (item, role) => {
      const a = document.createElement("a");
      a.className = "dock-link dock-" + role;
      a.href = item.getAttribute("href");
      a.setAttribute("aria-label", item.textContent.trim());
      if (role === "active") a.setAttribute("aria-current", "page");
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("aria-hidden", "true");
      svg.innerHTML = iconPaths[iconFor(item)]; a.append(svg);
      if (role === "active") { const label = document.createElement("span"); label.textContent = item.textContent.trim(); a.append(label); }
      return a;
    };
    const dock = document.createElement("nav");
    dock.className = "mobile-dock"; dock.setAttribute("aria-label", "Asosiy navigatsiya");
    dock.append(makeLink(pick(activeIndex - 1), "side"), makeLink(pick(activeIndex), "active"), makeLink(pick(activeIndex + 1), "side"));
    document.body.append(dock);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", buildDock, {once:true});
  else buildDock();
})();

"use strict";
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const root = document.documentElement;

/* UstaTop promo banner: bosh sahifaning boshida ko‘rinadi */
/* Papka nomidan mustaqil: ildiz yoki istalgan papka ichidagi index.html */
if (/(\/|\/index\.html)$/.test(location.pathname)) {
  const main = $("main");
  if (main && !document.getElementById("ustatop-promo")) {
    const banner = document.createElement("section");
    banner.id = "ustatop-promo";
    banner.className = "ustatop-promo";
    banner.setAttribute("aria-labelledby", "ustatop-promo-title");
    banner.innerHTML = `
      <div class="ustatop-promo-inner">
        <div class="ustatop-promo-copy">
          <a class="ustatop-brand" href="https://ustatop-live.surge.sh" target="_blank" rel="noopener noreferrer" aria-label="UstaTop saytini yangi oynada ochish">
            <span class="ustatop-logo" aria-hidden="true"><svg viewBox="0 0 120 120"><path d="M12 56 60 17l48 39v13L60 31 12 69zm70-28V12h13v27zM29 61v25a31 31 0 0 0 62 0V61L78 50v36a18 18 0 0 1-36 0V50zM60 62a17 17 0 0 1-12-29l8 9v9h8v-9l8-9a17 17 0 0 1-12 29z"/></svg></span>
            <span>UstaTop</span>
          </a>
          <span class="ustatop-kicker">HAQIQIY ISHGA TUSHGAN LOYIHA</span>
          <h2 id="ustatop-promo-title">Usta qidiryapsizmi?<br><span>UstaTop’ga kiring.</span></h2>
          <p>Ustalar bir joyda. Kerakli mutaxassisni qulay toping va haqiqiy saytni o‘zingiz sinab ko‘ring.</p>
          <div class="ustatop-points"><span>▪ Ustalar bir joyda</span><span>▪ Oson qidiruv</span><span>▪ Vaqt tejaydi</span></div>
          <a class="ustatop-cta" href="https://ustatop-live.surge.sh" target="_blank" rel="noopener noreferrer">Hozir UstaTop’ga o‘tish <span aria-hidden="true">↗</span></a>
        </div>
        <a class="ustatop-promo-art" href="https://ustatop-live.surge.sh" target="_blank" rel="noopener noreferrer" aria-label="UstaTop haqiqiy saytini ochish">
          <span class="art-glow"></span><span class="art-logo" aria-hidden="true"><svg viewBox="0 0 120 120"><path d="M12 56 60 17l48 39v13L60 31 12 69zm70-28V12h13v27zM29 61v25a31 31 0 0 0 62 0V61L78 50v36a18 18 0 0 1-36 0V50zM60 62a17 17 0 0 1-12-29l8 9v9h8v-9l8-9a17 17 0 0 1-12 29z"/></svg></span>
          <span class="art-caption">USTALAR BIR JOYDA</span><span class="art-title">UstaTop</span><span class="art-button">Saytni sinab ko‘ring →</span>
        </a>
      </div>`;
    const style = document.createElement("style");
    style.textContent = `
      #ustatop-promo{position:relative;isolation:isolate;overflow:hidden;padding:clamp(28px,5vw,64px) 20px;margin:0;background:#f7f8fa;color:#101114;font-family:Manrope,Inter,system-ui,sans-serif}
      #ustatop-promo *{box-sizing:border-box}
      #ustatop-promo .ustatop-promo-inner{width:min(1240px,100%);min-height:380px;margin:auto;display:grid;grid-template-columns:1.25fr .75fr;border-radius:22px;overflow:hidden;background:#fff;box-shadow:0 20px 70px #00172e18}
      #ustatop-promo .ustatop-promo-copy{padding:clamp(26px,5vw,62px);display:flex;align-items:flex-start;flex-direction:column;justify-content:center}
      #ustatop-promo .ustatop-brand{display:inline-flex;align-items:center;gap:10px;margin-bottom:28px;color:#101114;text-decoration:none;font-size:23px;font-weight:900}
      #ustatop-promo .ustatop-logo{width:37px;height:37px;display:grid;place-items:center}.ustatop-logo svg{width:100%;height:100%;fill:#111}
      #ustatop-promo .ustatop-kicker{font-size:10px;font-weight:900;letter-spacing:1.7px;color:#526174}
      #ustatop-promo h2{margin:12px 0;font-size:clamp(34px,5vw,62px);line-height:1.06;letter-spacing:-.055em;font-weight:900}
      #ustatop-promo h2 span{color:#175fc3}
      #ustatop-promo p{max-width:620px;margin:8px 0 18px;color:#58606b;font-size:clamp(14px,1.8vw,18px);line-height:1.6}
      #ustatop-promo .ustatop-points{display:flex;flex-wrap:wrap;gap:10px 22px;font-size:12px;font-weight:800}
      #ustatop-promo .ustatop-cta{display:inline-flex;align-items:center;gap:12px;margin-top:24px;padding:13px 19px;border-radius:99px;background:#111;color:#fff;text-decoration:none;font-size:13px;font-weight:900;transition:transform .18s,background .18s}
      #ustatop-promo .ustatop-cta:hover{transform:translateY(-2px);background:#175fc3}
      #ustatop-promo .ustatop-promo-art{position:relative;min-height:340px;display:flex;align-items:center;justify-content:center;flex-direction:column;overflow:hidden;background:#111;color:#fff;text-decoration:none}
      #ustatop-promo .art-glow{position:absolute;width:270px;height:270px;border-radius:50%;background:#286dd933;filter:blur(40px)}
      #ustatop-promo .art-logo{position:relative;width:90px;height:90px;margin-bottom:25px;padding:10px}.art-logo svg{width:100%;height:100%;fill:#fff}
      #ustatop-promo .art-caption{position:relative;color:#d4d8df;font-size:10px;font-weight:800;letter-spacing:3px}
      #ustatop-promo .art-title{position:relative;margin:4px 0 18px;color:#fff;font-size:clamp(38px,5vw,60px);font-weight:900;letter-spacing:-3px}
      #ustatop-promo .art-button{position:relative;padding:11px 20px;border-radius:99px;background:#fff;color:#111;font-size:12px;font-weight:900}
      @media(max-width:720px){#ustatop-promo{padding:20px 14px}#ustatop-promo .ustatop-promo-inner{grid-template-columns:1fr}#ustatop-promo .ustatop-promo-copy{padding:28px 22px}#ustatop-promo .ustatop-brand{margin-bottom:20px}#ustatop-promo .ustatop-promo-art{min-height:260px}#ustatop-promo .ustatop-points{gap:8px 14px}}
      @media(prefers-reduced-motion:reduce){#ustatop-promo .ustatop-cta{transition:none}}
    `;
    document.head.append(style);
    main.prepend(banner);
  }
}

/* Sarlavha harflari */
let n = 0;
$$("h1[data-split]").forEach((h) => {
  h.setAttribute("aria-label", h.textContent.replace(/\s+/g, " ").trim());
  const walk = (node) => [...node.childNodes].forEach((child) => {
    if (child.nodeType === 3) {
      const fragment = document.createDocumentFragment();
      child.textContent.split(/(\s+)/).forEach((word) => {
        if (!word.trim()) { fragment.append(word); return; }
        const wrapper = document.createElement("span");
        wrapper.className = "w";
        wrapper.setAttribute("aria-hidden", "true");
        [...word].forEach((character) => {
          const span = document.createElement("span");
          span.className = "ch";
          span.style.setProperty("--i", n++);
          span.textContent = character;
          wrapper.append(span);
        });
        fragment.append(wrapper);
      });
      child.replaceWith(fragment);
    } else if (child.nodeName !== "BR") walk(child);
  });
  walk(h);
});

/* Bloklar kirish animatsiyalari */
const effects = [
  [".stat", [{ opacity: 0, transform: "scale(.3) rotate(-12deg)" }, { opacity: 1, transform: "none" }]],
  [".feature", [{ opacity: 0, transform: "perspective(800px) rotateY(-80deg)" }, { opacity: 1, transform: "none" }]],
  [".process article", [{ opacity: 0, transform: "translateY(90px) skewY(8deg)" }, { opacity: 1, transform: "none" }]],
  [".skill", [{ opacity: 0, transform: "scale(1.35)", filter: "blur(14px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }]],
  [".service", [{ opacity: 0, transform: "perspective(800px) rotateX(75deg) translateY(50px)" }, { opacity: 1, transform: "none" }]],
  [".price-card", [{ opacity: 0, transform: "translateY(110px) rotate(7deg)" }, { opacity: 1, transform: "none" }]],
  [".timeline-item", [{ opacity: 0, transform: "translateX(-140px)" }, { opacity: 1, transform: "none" }]],
  [".project-card", [{ opacity: 0, transform: "translateY(90px) scale(.85)", clipPath: "inset(100% 0 0 0 round 30px)" }, { opacity: 1, transform: "none", clipPath: "inset(0% 0 0 0 round 30px)" }]],
  [".about-card:nth-child(odd),.contact-actions>*", [{ opacity: 0, transform: "translateX(-90px) rotate(-5deg)" }, { opacity: 1, transform: "none" }]],
  [".about-card:nth-child(even),.meta-card", [{ opacity: 0, transform: "translateX(90px) rotate(5deg)" }, { opacity: 1, transform: "none" }]],
  [".section-head,.detail-cta,.lead", [{ opacity: 0, transform: "translateY(40px)", filter: "blur(8px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }]],
];
if (!calm && "IntersectionObserver" in window) {
  const map = new Map();
  const observer = new IntersectionObserver((entries) => entries.filter((entry) => entry.isIntersecting).forEach((entry, index) => {
    const element = entry.target;
    observer.unobserve(element);
    element.animate(map.get(element), { duration: 850, delay: index * 90, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" });
    element.classList.add("in");
    const count = element.querySelector("strong");
    if (element.matches(".stat,.meta-card") && count) countUp(count);
  }), { threshold: .08 });
  effects.forEach(([selector, frames]) => $$(selector).forEach((element) => {
    if (!map.has(element)) { map.set(element, frames); element.classList.add("rv"); observer.observe(element); }
  }));
}
function countUp(element) {
  const match = element.textContent.match(/^(\d+)(\+?)$/);
  if (!match) return;
  const start = performance.now(), end = +match[1], pad = match[1].length;
  (function step(time) {
    const progress = Math.min(1, Math.max(0, (time - start) / 1400));
    element.textContent = String(Math.round(end * (1 - (1 - progress) ** 3))).padStart(pad, "0") + match[2];
    if (progress < 1) requestAnimationFrame(step);
  })(start);
}

/* Pufakchalar */
if (!calm) $$(".bubbles").forEach((band) => {
  for (let i = 0; i < 14; i++) {
    const bubble = document.createElement("span");
    bubble.className = "bubble";
    const size = 8 + Math.random() * 34;
    bubble.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size}px;animation-duration:${9 + Math.random() * 14}s;animation-delay:-${Math.random() * 20}s`;
    band.append(bubble);
  }
});

/* 3D egilish */
if (!calm && matchMedia("(hover:hover)").matches) $$(".project-card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    card.style.transform = `perspective(900px) rotateX(${-y * 9}deg) rotateY(${x * 11}deg) translateY(-8px)`;
  });
  card.addEventListener("pointerleave", () => { card.style.transform = ""; });
});

/* Tugma to‘lqini */
document.addEventListener("pointerdown", (event) => {
  const button = event.target.closest(".btn");
  if (!button || calm) return;
  const rect = button.getBoundingClientRect(), size = rect.width * 2.2;
  const ripple = document.createElement("span");
  ripple.className = "ripple";
  ripple.style.cssText = `width:${size}px;height:${size}px;left:${event.clientX - rect.left - size / 2}px;top:${event.clientY - rect.top - size / 2}px`;
  button.append(ripple);
  setTimeout(() => ripple.remove(), 700);
});

/* Sahifadan chiqish */
document.addEventListener("click", (event) => {
  const anchor = event.target.closest("a[href]");
  if (!anchor || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || anchor.target === "_blank" || calm) return;
  const url = new URL(anchor.href, location.href);
  if (url.origin !== location.origin || url.protocol !== location.protocol || (url.pathname === location.pathname && url.hash)) return;
  event.preventDefault();
  root.classList.add("leaving");
  $("#navlinks")?.classList.remove("open");
  setTimeout(() => { location.href = anchor.href; }, 1150);
});
addEventListener("pageshow", (event) => { if (event.persisted) root.classList.remove("leaving"); });

/* Scroll indikator va yuqoriga qaytish */
const onScroll = () => {
  const max = root.scrollHeight - innerHeight;
  $(".progress").style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  $("#backtop").classList.toggle("show", scrollY > 500);
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();
$("#backtop").onclick = () => scrollTo({ top: 0, behavior: "smooth" });
$(".menu-btn").onclick = (event) => event.currentTarget.setAttribute("aria-expanded", $("#navlinks").classList.toggle("open"));

/* Premium floating mobile navigation */
(() => {
  const source = document.querySelector("#navlinks");
  if (!source || document.querySelector(".mobile-dock")) return;
  const links = [...source.querySelectorAll("a[href]")];
  if (links.length < 3) return;

  const activeIndex = Math.max(0, links.findIndex((a) => a.hasAttribute("aria-current")));
  const previous = links[(activeIndex - 1 + links.length) % links.length];
  const active = links[activeIndex];
  const next = links[(activeIndex + 1) % links.length];

  const iconPaths = {
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    bot: '<rect x="4" y="7" width="16" height="13" rx="4"/><path d="M12 3v4M9 13h.01M15 13h.01M9 17h6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    send: '<path d="m22 2-7 20-4-9-9-4zM22 2 11 13"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>'
  };
  const iconFor = (label, href) => {
    const key = (label + " " + href).toLowerCase();
    if (key.includes("bosh") || key.includes("./")) return "home";
    if (key.includes("portfolio")) return "grid";
    if (key.includes("bot")) return "bot";
    if (key.includes("haqimda") || key.includes("about")) return "user";
    if (key.includes("yutuq")) return "trophy";
    if (key.includes("oquvchi")) return "users";
    if (key.includes("kanal")) return "send";
    return "mail";
  };
  const makeLink = (item, role) => {
    const a = document.createElement("a");
    a.className = "dock-link dock-" + role;
    a.href = item.getAttribute("href");
    a.setAttribute("aria-label", item.textContent.trim());
    if (role === "active") a.setAttribute("aria-current", "page");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = iconPaths[iconFor(item.textContent, item.getAttribute("href"))];
    a.append(svg);
    if (role === "active") {
      const label = document.createElement("span");
      label.textContent = item.textContent.trim();
      a.append(label);
    }
    return a;
  };

  const dock = document.createElement("nav");
  dock.className = "mobile-dock";
  dock.setAttribute("aria-label", "Asosiy navigatsiya");
  dock.append(makeLink(previous, "side"), makeLink(active, "active"), makeLink(next, "side"));
  document.body.append(dock);
})();


/* So‘rov oynasi */
let timer;
function toast(message) {
  const element = $("#toast");
  element.textContent = message;
  element.classList.add("show");
  clearTimeout(timer);
  timer = setTimeout(() => element.classList.remove("show"), 2500);
}
async function copyPhone() {
  try { await navigator.clipboard.writeText("+998889822227"); toast("Telefon raqami nusxalandi"); }
  catch { toast("Raqam: +998 88 982 22 27"); }
}
function openRequest(type = "Yangi loyiha") {
  $("#modalTitle").textContent = type;
  $("#modal").classList.add("show");
  document.body.classList.add("lock");
  setTimeout(() => $("#requestName").focus(), 150);
}
function closeModal() { $("#modal").classList.remove("show"); document.body.classList.remove("lock"); }
$("#modal").addEventListener("click", (event) => { if (event.target.id === "modal") closeModal(); });
$("#modalForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = $("#requestName").value.trim(), contact = $("#requestContact").value.trim(), details = $("#requestDetails").value.trim();
  if (!name || !contact) { toast("Ism va aloqa ma’lumotlarini kiriting"); return; }
  const message = ["Yangi loyiha so‘rovi", "", "Loyiha: " + $("#modalTitle").textContent, "Ism: " + name, "Aloqa: " + contact, "Tafsilotlar: " + (details || "Hozircha kiritilmagan")].join("\n");
  open("https://t.me/share/url?url=&text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  closeModal();
  toast("Telegram orqali yuborish oynasi ochildi");
});

/* Demo oynasi */
const viewer = $("#viewer"), frame = $("#embeddedDemoFrame");
document.addEventListener("click", (event) => {
  const card = event.target.closest(".project-card");
  if (!card || event.metaKey || event.ctrlKey || event.shiftKey || event.button) return;
  event.preventDefault();
  const rect = card.getBoundingClientRect();
  viewer.style.setProperty("--x", (event.clientX || rect.left + rect.width / 2) + "px");
  viewer.style.setProperty("--y", (event.clientY || rect.top + rect.height / 2) + "px");
  $("#embeddedDemoName").textContent = card.querySelector("h3").textContent;
  $("#openFull").href = card.href;
  frame.src = card.href;
  viewer.classList.add("open");
  viewer.inert = false;
  document.body.classList.add("demo-open");
}, true);
function closeDemo() {
  viewer.classList.remove("open");
  viewer.inert = true;
  document.body.classList.remove("demo-open");
  setTimeout(() => { if (!viewer.classList.contains("open")) frame.src = "about:blank"; }, 750);
}
addEventListener("keydown", (event) => { if (event.key === "Escape") viewer.classList.contains("open") ? closeDemo() : closeModal(); });

/* Portfolio qidiruvi */
$("#portfolioSearch")?.addEventListener("input", (event) => {
  const query = event.target.value.trim().toLowerCase();
  let found = 0;
  $$("#portfolioGrid .project-card").forEach((card) => {
    const matches = card.textContent.toLowerCase().includes(query);
    if (matches) { found++; if (card.hidden) card.classList.add("pop", "in"); }
    card.hidden = !matches;
  });
  $("#noResult").hidden = found > 0;
});

/* Rasm yuklanmasa */
$$("img").forEach((image) => {
  const hide = () => { image.style.visibility = "hidden"; };
  image.addEventListener("error", hide);
  if (image.complete && !image.naturalWidth && image.loading !== "lazy") hide();
});
