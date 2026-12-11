/* =====================================================================
   Muhammadamin AI Lab — yengil scroll-reveal
   ---------------------------------------------------------------------
   Faqat IntersectionObserver ishlatadi (tashqi kutubxona yo'q).
   Elementlar ko'rinish maydoniga kirganda .reveal-in qo'shiladi.
   Harakatni kamaytirish sozlamasi yoqilgan bo'lsa — hech narsa qilmaydi
   (CSS o'zi ularni ko'rinadigan qilib qo'yadi).
   ===================================================================== */
(function () {
  "use strict";

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;

  // Reveal qilinadigan elementlar — mavjud sinflarga moslashamiz.
  var selectors = [
    ".section-head",
    ".project-card",
    ".service",
    ".price-card",
    ".about-card",
    ".meta-card",
    ".timeline-item",
    ".stat",
    ".feature",
    ".skill",
    ".process article",
    ".detail-cta",
    ".lead"
  ];

  var nodes = [];
  selectors.forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el) {
      // app.js allaqachon .rv bilan boshqarayotgan bo'lsa, tegmaymiz.
      if (el.classList.contains("rv") || el.classList.contains("reveal")) return;
      el.classList.add("reveal");
      nodes.push(el);
    });
  });

  if (!nodes.length) return;

  // Bir guruhdagi elementlarga kichik ketma-ket kechikish berish.
  var io = new IntersectionObserver(function (entries) {
    var shown = 0;
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      el.style.transitionDelay = Math.min(shown, 4) * 60 + "ms";
      el.classList.add("reveal-in");
      io.unobserve(el);
      shown++;
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

  nodes.forEach(function (el) { io.observe(el); });
})();
