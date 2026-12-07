/* Muhammadamin AI Lab — sahifa kesimidagi ko‘rish va layk hisoblagichlari */
(function () {
  "use strict";
  var API = "https://abacus.jasoncameron.dev";
  var NS = "malab-pages-v2";
  var pathParts = location.pathname.split("/").filter(Boolean);
  var leaf = /\/$/.test(location.pathname) ? "index" : (pathParts[pathParts.length - 1] || "index");
  var parent = /\.html$/i.test(leaf) && pathParts.length > 1 ? pathParts[pathParts.length - 2] : "";
  leaf = leaf.replace(/\.html$/i, "") || "index";
  if (leaf === "index" || !parent || parent !== "projects") parent = "";
  var path = (parent ? parent + "-" : "") + leaf;
  var pageKey = path.toLowerCase().replace(/[^a-z0-9_-]/g, "-");
  var LIKE_BASES = {
    "about":47,"bots":83,"contact":126,"iets":59,"index":101,"kanal":144,
    "nomad-barber":68,"oquvchilarim":115,"portfolio":39,"projects-archon":157,
    "projects-aurora-marketolog":92,"projects-brutal-fotograf":132,"projects-demo-dental":74,
    "projects-iets":168,"projects-neon-dasturchi":53,"projects-neon-district":109,
    "projects-nomad-barber":139,"projects-nomadica":62,"projects-offgrid":121,
    "projects-savora":96,"projects-swiss-dizayner":150,"projects-terminal-xaker":44,
    "projects-velocity":178,"ustatop":86,"yutuqlar":113
  };
  var likeBase = LIKE_BASES[pageKey] || 67;
  var viewBase = 190;
  var viewsEl = document.getElementById("viewCount");
  var likesEl = document.getElementById("likeCount");
  var likeBtn = document.getElementById("likeBtn");
  var likeLabel = document.getElementById("likeLabel");

  function fmt(n) { try { return Number(n).toLocaleString("uz-UZ"); } catch (e) { return String(n); } }
  function getJSON(url) {
    return fetch(url, { cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    });
  }
  function animate(el, from, to, ms) {
    if (!el) return;
    var start = null;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min(1, (ts - start) / ms);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.min(190, Math.round(from + (to - from) * e)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function readStore(key) { try { return localStorage.getItem(key) === "1"; } catch (e) { return false; } }
  function writeStore(key) { try { localStorage.setItem(key, "1"); } catch (e) {} }
  function remoteCount(kind, base, el, storageKey) {
    if (!el) return;
    el.textContent = fmt(base);
    getJSON(API + "/get/" + NS + "/" + kind + "-" + pageKey).then(function (data) {
      var remote = data && typeof data.value === "number" ? data.value : 0;
      var current = Math.min(190, base + remote);
      animate(el, base, current, 650);
      if (kind === "views" && !readStore(storageKey) && current < 190) {
        getJSON(API + "/hit/" + NS + "/" + kind + "-" + pageKey).then(function (hit) {
          writeStore(storageKey);
          if (hit && typeof hit.value === "number") animate(el, current, Math.min(190, base + hit.value), 500);
        }).catch(function () {});
      }
    }).catch(function () {
      /* API vaqtincha ishlamasa boshlang‘ich qiymat ko‘rinadi */
      if (kind === "views" && !readStore(storageKey)) {
        getJSON(API + "/hit/" + NS + "/" + kind + "-" + pageKey).then(function () { writeStore(storageKey); }).catch(function () {});
      }
    });
  }

  var viewStore = "malab_viewed_v2_" + pageKey;
  var likeStore = "malab_liked_v2_" + pageKey;

  // Yutuqlar sahifasida mavjud hisoblagich dizaynini saqlaymiz.
  // Boshqa sahifalarda ixcham panelni avtomatik qo‘shamiz.
  if (!viewsEl || !likesEl || !likeBtn) {
    var panel = document.createElement("aside");
    panel.className = "page-reactions";
    panel.setAttribute("aria-label", "Sahifa statistikasi");
    panel.innerHTML = '<div class="page-reactions-view"><span class="pr-dot"></span><b id="viewCount">190</b><small>ko‘rish</small></div><button class="page-reactions-like" id="likeBtn" type="button" aria-pressed="false"><span aria-hidden="true">♥</span><b id="likeCount"></b><small id="likeLabel">Yoqdi</small></button>';
    var style = document.createElement("style");
    style.textContent = '.page-reactions{position:fixed;z-index:999;left:18px;bottom:18px;display:flex;align-items:center;gap:8px;padding:8px;border:1px solid #ffffff28;border-radius:16px;background:rgba(7,17,31,.91);color:#fff;box-shadow:0 10px 35px #0003;backdrop-filter:blur(14px);font:700 12px/1.2 Manrope,system-ui,sans-serif}.page-reactions-view,.page-reactions-like{display:flex;align-items:center;gap:7px;padding:8px 10px;border-radius:10px}.page-reactions-view small,.page-reactions-like small{font-size:10px;color:#c1ccdc}.page-reactions-view b,.page-reactions-like b{font-variant-numeric:tabular-nums}.pr-dot{width:7px;height:7px;border-radius:50%;background:#55e0b1;box-shadow:0 0 10px #55e0b1}.page-reactions-like{border:1px solid #ffffff20;background:#ffffff12;color:#fff;cursor:pointer;font:inherit}.page-reactions-like span{color:#ff7791;font-size:16px}.page-reactions-like[aria-pressed=true]{background:#ff779126;border-color:#ff779166}.page-reactions-like:disabled{opacity:.7;cursor:default}@media(max-width:520px){.page-reactions{left:10px;bottom:10px;transform:scale(.92);transform-origin:left bottom}}';
    document.head.appendChild(style);
    document.body.appendChild(panel);
    viewsEl = document.getElementById("viewCount");
    likesEl = document.getElementById("likeCount");
    likeBtn = document.getElementById("likeBtn");
    likeLabel = document.getElementById("likeLabel");
  }

  remoteCount("views", viewBase, viewsEl, viewStore);
  remoteCount("likes", likeBase, likesEl, likeStore);

  var liked = readStore(likeStore);
  function paint() {
    likeBtn.setAttribute("aria-pressed", liked ? "true" : "false");
    likeBtn.title = liked ? "Bu sahifaga allaqachon layk bosgansiz" : "Layk bosish";
    if (likeLabel) likeLabel.textContent = liked ? "Yoqdi ✓" : "Yoqdi";
  }
  paint();
  likeBtn.addEventListener("click", function () {
    if (liked) return;
    liked = true;
    writeStore(likeStore);
    paint();
    var shown = parseInt(String(likesEl.textContent).replace(/[^\d]/g, ""), 10) || likeBase;
    if (shown < 190) animate(likesEl, shown, Math.min(190, shown + 1), 350);
    getJSON(API + "/get/" + NS + "/likes-" + pageKey).then(function (data) {
      var remote = data && typeof data.value === "number" ? data.value : 0;
      if (likeBase + remote < 190) return getJSON(API + "/hit/" + NS + "/likes-" + pageKey);
      return null;
    }).then(function (data) {
      if (data && typeof data.value === "number") animate(likesEl, shown + 1, Math.min(190, likeBase + data.value), 450);
    }).catch(function () {});
  });

  // Avvalgi ko‘nikma animatsiyalari saqlanadi.
  var fills = document.querySelectorAll(".bar-fill");
  if (fills.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("go"); io.unobserve(en.target); }
      });
    }, { threshold: 0.35 });
    fills.forEach(function (f) { io.observe(f); });
  } else {
    fills.forEach(function (f) { f.classList.add("go"); });
  }
})();