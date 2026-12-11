/* ============================================================
   INTERACT — sahifaga xos interaktiv dvigatel.
   Faqat sahifada mavjud elementlarni ishga tushiradi.
   ============================================================ */
(function () {
  "use strict";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function money(n) { return Math.round(n).toLocaleString("uz-UZ").replace(/\u00a0/g, " ") + " so'm"; }
  function toast(msg, kind) { if (window.proToast) window.proToast(msg, kind || "ok"); }

  /* ---------- 1) KALKULYATOR ---------- */
  $$("[data-calc]").forEach(function (root) {
    var unit = +root.dataset.calcUnit || 1;
    var out = $("[data-calc-out]", root);
    var ranges = $$(".ix-range", root);
    var multi = $$("[data-multi]", root);
    var opts = $$(".ix-opt", root);

    function recalc() {
      var total = 0;
      ranges.forEach(function (r) {
        var v = +r.value;
        var valEl = $("[data-for='" + r.id + "']", root);
        if (valEl) valEl.textContent = v.toLocaleString("uz-UZ").replace(/\u00a0/g, " ");
        total += v * (+r.dataset.per || 0);
      });
      multi.forEach(function (g) {
        var sum = 0;
        $$(".ix-opt.on", g).forEach(function (o) { sum += +o.dataset.price || 0; });
        total += sum;
      });
      if (out) {
        out.classList.add("flash");
        setTimeout(function () {
          out.textContent = money(total * unit);
          out.classList.remove("flash");
        }, 90);
      }
    }

    ranges.forEach(function (r) { r.addEventListener("input", recalc); });
    opts.forEach(function (o) {
      o.addEventListener("click", function () {
        var group = o.closest("[data-multi]");
        var solo = group && group.dataset.multi === "solo";
        if (solo) { $$(".ix-opt", group).forEach(function (x) { x.classList.remove("on"); }); o.classList.add("on"); }
        else o.classList.toggle("on");
        recalc();
      });
    });
    recalc();
  });

  /* ---------- 2) STEP WIZARD ---------- */
  $$("[data-wizard]").forEach(function (root) {
    var steps = $$(".ix-step", root);
    var dots = $$(".ix-dot", root);
    var idx = 0;
    var state = {};

    function paint() {
      steps.forEach(function (s, i) { s.classList.toggle("on", i === idx); });
      dots.forEach(function (d, i) { d.classList.toggle("on", i <= idx); });
      var back = $("[data-wiz-back]", root);
      if (back) back.style.visibility = idx === 0 ? "hidden" : "visible";
    }

    $$("[data-wiz-next]", root).forEach(function (b) {
      b.addEventListener("click", function () {
        if (idx < steps.length - 1) { idx++; paint(); }
        else {
          var res = $("[data-wiz-result]", root);
          var keys = Object.keys(state);
          if (res) {
            res.classList.add("on");
            var txt = keys.map(function (k) {
              return "<b>" + k + ":</b> " + state[k];
            }).join("<br>");
            res.innerHTML = "<b>Arizangiz tayyor.</b><br>" + txt +
              "<br><span style='opacity:.7;font-size:12px'>Pastdagi tugma orqali nusxalab, yuborishingiz mumkin.</span>";
          }
          toast("Barcha qadamlar to'ldirildi", "ok");
        }
      });
    });

    var back = $("[data-wiz-back]", root);
    if (back) back.addEventListener("click", function () { if (idx > 0) { idx--; paint(); } });

    $$(".ix-choice", root).forEach(function (c) {
      c.addEventListener("click", function () {
        var group = c.closest("[data-choice-group]");
        if (group) {
          $$(".ix-choice", group).forEach(function (x) { x.classList.remove("on"); });
          c.dataset.wizKey && (state[c.dataset.wizKey] = c.dataset.wizVal || c.textContent.trim().replace(/\s+/g, " "));
        }
        c.classList.add("on");
      });
    });
    paint();
  });

  /* ---------- 3) TYPEWRITER TERMINAL ---------- */
  $$("[data-term]").forEach(function (root) {
    var body = $(".ix-term-body", root);
    var input = $(".ix-term-input input", root);
    if (!body) return;
    var lines = body.dataset.lines ? JSON.parse(body.dataset.lines) : [];
    var i = 0;

    function typeLine() {
      if (i >= lines.length) {
        var caret = document.createElement("span");
        caret.className = "ix-caret";
        body.appendChild(caret);
        if (input) input.focus();
        return;
      }
      var l = lines[i];
      var el = document.createElement("div");
      el.className = l.c || "";
      if (l.p) { var p = document.createElement("span"); p.className = "p"; p.textContent = l.p; el.appendChild(p); }
      var txt = document.createElement("span");
      el.appendChild(txt);
      body.appendChild(el);
      if (reduce) { txt.textContent = l.t; i++; typeLine(); return; }
      var n = 0;
      var t = setInterval(function () {
        txt.textContent = l.t.slice(0, ++n);
        body.scrollTop = body.scrollHeight;
        if (n >= l.t.length) { clearInterval(t); i++; setTimeout(typeLine, l.d || 220); }
      }, l.s || 18);
    }
    typeLine();

    if (input) {
      input.addEventListener("keydown", function (e) {
        if (e.key !== "Enter") return;
        var v = input.value.trim();
        if (!v) return;
        var row = document.createElement("div");
        row.innerHTML = '<span class="p">visitor@pro:~$ </span><span class="c"></span>';
        row.lastChild.textContent = v;
        body.appendChild(row);
        var ans = document.createElement("div");
        ans.className = "m";
        var map = {
          help: "buyruqlar: about, stack, loyiha, aloqa, clear",
          about: "Frontend/Backend dasturchi. 6+ yil, 40+ loyiha.",
          stack: "HTML CSS JS · React · Node · Postgres · Docker",
          loyiha: "portfolio bo'limida 16 ta ishlaydigan demo bor.",
          aloqa: "Telegram: @Muhammad1y_20",
          clear: ""
        };
        if (v === "clear") { body.innerHTML = ""; input.value = ""; return; }
        ans.textContent = map[v.toLowerCase()] || "noma'lum buyruq: " + v + " — 'help' yozing";
        body.appendChild(ans);
        input.value = "";
        body.scrollTop = body.scrollHeight;
      });
    }
  });

  /* ---------- 4) CHECKLIST ---------- */
  $$("[data-checklist]").forEach(function (root) {
    var items = $$(".ix-check", root);
    var bar = $(".ix-prog i", root);
    var out = $("[data-check-out]", root);
    function paint() {
      var on = items.filter(function (x) { return x.classList.contains("on"); }).length;
      if (bar) bar.style.width = (on / items.length * 100) + "%";
      if (out) out.textContent = on + " / " + items.length + " bajarildi";
    }
    items.forEach(function (it) {
      it.addEventListener("click", function () { it.classList.toggle("on"); paint(); });
    });
    paint();
  });

  /* ---------- 5) MENU TABS ---------- */
  $$("[data-menu]").forEach(function (root) {
    var tabs = $$(".ix-tab", root);
    var dishes = $$(".ix-dish", root);
    tabs.forEach(function (t) {
      t.addEventListener("click", function () {
        tabs.forEach(function (x) { x.classList.remove("on"); });
        t.classList.add("on");
        var cat = t.dataset.cat;
        dishes.forEach(function (d) {
          var show = cat === "all" || d.dataset.cat === cat;
          d.style.display = show ? "" : "none";
        });
      });
    });
  });

  /* ---------- 6) DRAG STRIP ---------- */
  $$("[data-strip]").forEach(function (root) {
    var strip = $(".ix-strip", root);
    var wrap = $(".ix-strip-wrap", root);
    var track = $(".ix-strip-track i", root);
    if (!strip) return;
    var x = 0, startX = 0, dragging = false, min = 0;
    function clamp() {
      var max = 0;
      min = Math.min(0, wrap.clientWidth - strip.scrollWidth);
      if (x > max) x = max;
      if (x < min) x = min;
      strip.style.transform = "translateX(" + x + "px)";
      if (track) {
        var pct = min === 0 ? 100 : Math.max(8, (x / min) * 100);
        track.style.width = Math.max(10, Math.min(100, pct)) + "%";
      }
    }
    function down(e) {
      dragging = true; wrap.classList.add("drag");
      startX = (e.touches ? e.touches[0].clientX : e.clientX) - x;
    }
    function move(e) {
      if (!dragging) return;
      if (e.cancelable) e.preventDefault();
      x = (e.touches ? e.touches[0].clientX : e.clientX) - startX;
      clamp();
    }
    function up() { dragging = false; wrap.classList.remove("drag"); }
    wrap.addEventListener("mousedown", down);
    addEventListener("mousemove", move);
    addEventListener("mouseup", up);
    wrap.addEventListener("touchstart", down, { passive: true });
    wrap.addEventListener("touchmove", move, { passive: false });
    wrap.addEventListener("touchend", up);
    $$(".ix-nudge", root).forEach(function (b) {
      b.addEventListener("click", function () {
        x += (+b.dataset.dir || 1) * -260; clamp();
      });
    });
    addEventListener("resize", clamp);
    clamp();
  });

  /* ---------- 7) COUNTDOWN ---------- */
  $$("[data-countdown]").forEach(function (root) {
    var target = new Date(root.dataset.countdown).getTime();
    var units = $$(".u b", root);
    function tick() {
      var d = Math.max(0, target - Date.now());
      var s = Math.floor(d / 1000);
      var vals = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
      units.forEach(function (u, i) { u.textContent = String(vals[i]).padStart(2, "0"); });
    }
    tick(); setInterval(tick, 1000);
  });

  /* ---------- 8) BOOKING (kun + vaqt) ---------- */
  $$("[data-booking]").forEach(function (root) {
    var days = $$(".ix-day", root);
    var slots = $$(".slot", root);
    var totalEl = $("[data-book-total]", root);
    var basePrice = +root.dataset.bookingPrice || 0;
    var dayPrice = 0;

    function recalc() {
      var on = slots.filter(function (s) { return s.classList.contains("active"); }).length;
      if (totalEl) totalEl.textContent = money(basePrice * (dayPrice || 1) * Math.max(1, on));
    }
    days.forEach(function (d) {
      d.addEventListener("click", function () {
        days.forEach(function (x) { x.classList.remove("on"); });
        d.classList.add("on");
        dayPrice = +d.dataset.mult || 1;
        slots.forEach(function (s) { s.classList.remove("active"); });
        recalc();
        toast("Kun tanlandi: " + d.querySelector("b").textContent, "ok");
      });
    });
    slots.forEach(function (s) { s.addEventListener("click", recalc); });
    if (days[0]) days[0].click();
  });

  /* ---------- 9) SCORE / MARKS ---------- */
  $$("[data-score]").forEach(function (root) {
    var inputs = $$(".ix-range", root);
    var out = $("[data-score-out]", root);
    var marks = $$(".ix-marks i", root);
    var label = $("[data-score-label]", root);
    function paint() {
      var vals = inputs.map(function (i) { return +i.value; });
      var avg = vals.reduce(function (a, b) { return a + b; }, 0) / (vals.length || 1);
      var band = (Math.round(avg * 2) / 2).toFixed(1);
      if (band < 4) band = "4.0";
      if (band > 9) band = "9.0";
      if (out) out.textContent = band;
      var full = Math.round(parseFloat(band));
      marks.forEach(function (m, i) { m.classList.toggle("on", i < full); });
      if (label) {
        var t = band >= 8 ? "Juda yaxshi" : band >= 7 ? "Yaxshi" : band >= 6 ? "Qoniqarli" : "Mashq kerak";
        label.textContent = t;
      }
      inputs.forEach(function (i) {
        var v = $("[data-for='" + i.id + "']", root);
        if (v) v.textContent = (+i.value).toFixed(1);
      });
    }
    inputs.forEach(function (i) { i.addEventListener("input", paint); });
    paint();
  });

  /* ---------- 10) SWISS PLAYGROUND ---------- */
  $$("[data-play]").forEach(function (root) {
    var sample = $(".ix-sample", root);
    var title = $("h3", sample);
    var radius = $("[data-play-radius]", root);
    var weight = $("[data-play-weight]", root);
    var track = $("[data-play-track]", root);
    var invert = $("[data-play-invert]", root);
    var outSize = $("[data-play-size]", root);
    var outTrack = $("[data-play-trackout]", root);

    function paint() {
      sample.style.borderRadius = radius.value + "px";
      title.style.fontWeight = weight.value;
      title.style.letterSpacing = (track.value / 100) + "em";
      if (outSize) outSize.textContent = radius.value + "px";
      if (outTrack) outTrack.textContent = (track.value / 100).toFixed(2) + "em";
    }
    [radius, weight, track].forEach(function (r) { if (r) r.addEventListener("input", paint); });
    if (invert) invert.addEventListener("click", function () { sample.classList.toggle("inv"); invert.classList.toggle("on"); });
    paint();
  });

  /* ---------- 11) DESTINATION PICKER ---------- */
  $$("[data-trip]").forEach(function (root) {
    var picked = [];
    var out = $("[data-trip-out]", root);
    $$(".ix-dest button", root).forEach(function (b) {
      b.addEventListener("click", function () {
        var card = b.closest(".ix-dest");
        var name = card.dataset.name || card.querySelector(".nm").textContent;
        var i = picked.indexOf(name);
        if (i > -1) { picked.splice(i, 1); card.classList.remove("added"); b.textContent = "+ Qo'shish"; }
        else { picked.push(name); card.classList.add("added"); b.textContent = "✓ Tanlandi"; }
        if (out) {
          out.innerHTML = picked.length
            ? "<b>" + picked.length + " ta yo'nalish:</b> " + picked.join(" · ")
            : "Hozircha yo'nalish tanlanmagan.";
        }
        toast(picked.length ? picked.length + " ta yo'nalish tanlandi" : name + " olib tashlandi", "ok");
      });
    });
  });

  /* ---------- 12) REVEAL for injected sections ---------- */
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    $$(".reveal:not(.in)").forEach(function (el) { io.observe(el); });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("in"); });
  }
})();
