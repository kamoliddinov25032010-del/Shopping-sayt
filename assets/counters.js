/* ==========================================================================
   REAL KO'RISH VA LAYK HISOBLAGICHI
   Abacus (bepul, ochiq hisoblagich API) orqali ishlaydi.
   Ko'rishlar 108 dan, layklar 77 dan boshlanadi.
   ========================================================================== */
(function () {
  "use strict";

  var API = "https://abacus.jasoncameron.dev";
  var NS = "malab-yutuqlar-2026";

  var viewsEl = document.getElementById("viewCount");
  var likeBtn = document.getElementById("likeBtn");
  var likeCountEl = document.getElementById("likeCount");
  var likeLabel = document.getElementById("likeLabel");

  function fmt(n) {
    try {
      return Number(n).toLocaleString("uz-UZ");
    } catch (e) {
      return String(n);
    }
  }

  function animateNumber(el, from, to, ms) {
    if (!el) return;
    var start = null;
    var dur = ms || 900;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(from + (to - from) * eased));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function getJSON(url) {
    return fetch(url, { cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    });
  }

  /* ---------- KO'RISHLAR: har bir ochilishda +1 ---------- */
  if (viewsEl) {
    var base = 108;
    viewsEl.textContent = fmt(base);
    getJSON(API + "/hit/" + NS + "/views")
      .then(function (data) {
        if (data && typeof data.value === "number") {
          animateNumber(viewsEl, base, data.value, 1100);
        }
      })
      .catch(function () {
        /* tarmoq yo'q bo'lsa boshlang'ich qiymat qoladi */
        viewsEl.textContent = fmt(base);
      });
  }

  /* ---------- LAYK: bosilganda +1 ---------- */
  if (likeBtn && likeCountEl) {
    var LIKE_BASE = 77;
    var STORE_KEY = "malab_liked_yutuqlar_v1";
    var liked = false;
    try {
      liked = localStorage.getItem(STORE_KEY) === "1";
    } catch (e) {
      liked = false;
    }

    likeCountEl.textContent = fmt(LIKE_BASE);

    getJSON(API + "/get/" + NS + "/likes")
      .then(function (data) {
        if (data && typeof data.value === "number") {
          animateNumber(likeCountEl, LIKE_BASE, data.value, 900);
        }
      })
      .catch(function () {});

    function paintLiked() {
      likeBtn.setAttribute("aria-pressed", liked ? "true" : "false");
      if (likeLabel) likeLabel.textContent = liked ? "Yoqdi" : "Yoqdi";
      likeBtn.title = liked ? "Siz allaqachon layk bosgansiz" : "Layk bosish";
    }
    paintLiked();

    likeBtn.addEventListener("click", function () {
      if (liked) {
        likeBtn.classList.remove("bump");
        void likeBtn.offsetWidth;
        likeBtn.classList.add("bump");
        return;
      }
      liked = true;
      try {
        localStorage.setItem(STORE_KEY, "1");
      } catch (e) {}
      paintLiked();
      likeBtn.classList.remove("bump");
      void likeBtn.offsetWidth;
      likeBtn.classList.add("bump");

      var current = parseInt(String(likeCountEl.textContent).replace(/[^\d]/g, ""), 10) || LIKE_BASE;
      animateNumber(likeCountEl, current, current + 1, 420);

      getJSON(API + "/hit/" + NS + "/likes")
        .then(function (data) {
          if (data && typeof data.value === "number") {
            animateNumber(likeCountEl, current + 1, data.value, 500);
          }
        })
        .catch(function () {});
    });
  }

  /* ---------- Ko'nikma chiziqlarini ko'ringanda to'ldirish ---------- */
  var fills = document.querySelectorAll(".bar-fill");
  if (fills.length) {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) {
              en.target.classList.add("go");
              io.unobserve(en.target);
            }
          });
        },
        { threshold: 0.35 }
      );
      fills.forEach(function (f) {
        io.observe(f);
      });
    } else {
      fills.forEach(function (f) {
        f.classList.add("go");
      });
    }
  }
})();
