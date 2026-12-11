/* =====================================================================
   Muhammadamin AI Lab — yengil UI yordamchisi
   ---------------------------------------------------------------------
   Ilgari bu fayl "ko'rish" va "layk" hisoblagichlarini ko'rsatardi.
   Ular sun'iy (190 dan boshlanadigan) raqamlarga va tashqi bepul API'ga
   tayanardi — bu halol emas edi va API o'chganda butunlay ishlamay qoldi.
   Endi bu yerda faqat haqiqiy, foydali narsa qoldi:
     • .bar-fill — ko'nikma chiziqlarini ko'ringanda to'ldirish.
   Hech qanday soxta raqam, hech qanday tashqi so'rov yo'q.
   ===================================================================== */
(function () {
  "use strict";

  var fills = document.querySelectorAll(".bar-fill");
  if (!fills.length) return;

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("go");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });
    fills.forEach(function (el) { io.observe(el); });
  } else {
    fills.forEach(function (el) { el.classList.add("go"); });
  }
})();
