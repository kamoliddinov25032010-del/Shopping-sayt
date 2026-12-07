/* ============================================================
   PRO KIT — interaktiv dvigatel
   Savat, filtr, qidiruv, formalar, bron, modal, toast, tab, akkordeon,
   galereya, hisoblagichlar, sahifa o'tish animatsiyasi.
   Har bir sahifa <body data-pro="savdo|bron|aloqa|..."> bilan ishlatadi.
   ============================================================ */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- toast ---------------- */
  var toastBox = null;
  function toast(msg, kind) {
    if (!toastBox) {
      toastBox = document.createElement("div");
      toastBox.className = "toasts";
      document.body.appendChild(toastBox);
    }
    var t = document.createElement("div");
    t.className = "toast " + (kind || "");
    t.innerHTML = (kind === "ok" ? "✓ " : kind === "err" ? "! " : "") + msg;
    toastBox.appendChild(t);
    setTimeout(function () {
      t.style.transition = "opacity .3s,transform .3s";
      t.style.opacity = "0";
      t.style.transform = "translateY(10px)";
      setTimeout(function () { t.remove(); }, 320);
    }, 2600);
  }
  window.proToast = toast;

  /* ---------------- nav ---------------- */
  var nav = $(".pnav");
  if (nav) {
    var onScroll = function () { nav.classList.toggle("scrolled", scrollY > 24); };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    var tg = $(".nav-toggle", nav), links = $(".pnav-links", nav);
    if (tg && links) {
      tg.addEventListener("click", function () {
        var open = links.classList.toggle("open");
        tg.setAttribute("aria-expanded", open ? "true" : "false");
      });
      $$("a", links).forEach(function (a) {
        a.addEventListener("click", function () {
          links.classList.remove("open");
          tg.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  /* ---------------- reveal ---------------- */
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 6, 5) * 60 + "ms";
      io.observe(el);
    });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------------- counters ---------------- */
  function animateCount(el) {
    var to = parseFloat(el.dataset.count || el.textContent.replace(/[^\d.]/g, ""));
    if (isNaN(to)) return;
    var suffix = el.dataset.suffix || "";
    var prefix = el.dataset.prefix || "";
    var dec = (el.dataset.dec | 0);
    var dur = 1400, start = null;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var e = 1 - Math.pow(1 - p, 3);
      var v = to * e;
      el.textContent = prefix + (dec ? v.toFixed(dec) : Math.round(v).toLocaleString("uz-UZ")) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { animateCount(e.target); cio.unobserve(e.target); }
      });
    }, { threshold: 0.4 });
    $$("[data-count]").forEach(function (el) { cio.observe(el); });
  }

  /* ---------------- tabs ---------------- */
  $$("[data-tabs]").forEach(function (root) {
    var tabs = $$(".tab", root), panes = $$(".tabpane", root);
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () {
        tabs.forEach(function (x) { x.classList.remove("active"); });
        panes.forEach(function (x) { x.classList.remove("active"); });
        t.classList.add("active");
        if (panes[i]) panes[i].classList.add("active");
      });
    });
  });

  /* ---------------- accordion ---------------- */
  $$(".acc-q").forEach(function (q) {
    q.addEventListener("click", function () {
      var acc = q.closest(".acc"), a = $(".acc-a", acc);
      var open = acc.classList.toggle("open");
      a.style.maxHeight = open ? a.scrollHeight + "px" : "0px";
    });
  });

  /* ---------------- lightbox ---------------- */
  var lb = null;
  function openLightbox(src, alt) {
    if (!lb) {
      lb = document.createElement("div");
      lb.className = "lightbox";
      lb.innerHTML = '<button aria-label="Yopish">✕</button><img alt="">';
      document.body.appendChild(lb);
      lb.addEventListener("click", function (e) {
        if (e.target === lb || e.target.tagName === "BUTTON") lb.classList.remove("open");
      });
      addEventListener("keydown", function (e) { if (e.key === "Escape") lb.classList.remove("open"); });
    }
    $("img", lb).src = src;
    $("img", lb).alt = alt || "";
    lb.classList.add("open");
  }
  $$(".gal figure").forEach(function (f) {
    f.addEventListener("click", function () {
      var img = $("img", f);
      if (img) openLightbox(img.src, img.alt);
    });
  });

  /* ---------------- filter + search ---------------- */
  $$("[data-filter-root]").forEach(function (root) {
    var chips = $$(".chip", root);
    var search = $(".search input", root);
    var items = $$("[data-cat]:not(.chip)", root);
    var empty = $(".empty", root);
    var activeCat = "all";
    function apply() {
      var q = (search ? search.value : "").trim().toLowerCase();
      var shown = 0;
      items.forEach(function (it) {
        var cat = it.dataset.cat || "";
        var text = (it.dataset.search || it.textContent).toLowerCase();
        var okCat = activeCat === "all" || cat.split(" ").indexOf(activeCat) > -1;
        var okQ = !q || text.indexOf(q) > -1;
        var show = okCat && okQ;
        it.style.display = show ? "" : "none";
        if (show) shown++;
      });
      if (empty) empty.classList.toggle("show", shown === 0);
    }
    chips.forEach(function (c) {
      c.addEventListener("click", function () {
        chips.forEach(function (x) { x.classList.remove("active"); });
        c.classList.add("active");
        activeCat = c.dataset.cat || "all";
        apply();
      });
    });
    if (search) search.addEventListener("input", apply);
    apply();
  });

  /* ---------------- cart ---------------- */
  var CART_KEY = "pro_cart_" + (document.body.dataset.pro || "x");
  function readCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { return []; }
  }
  function writeCart(c) {
    try { localStorage.setItem(CART_KEY, JSON.stringify(c)); } catch (e) {}
  }
  function money(n) { return n.toLocaleString("uz-UZ") + " so'm"; }

  var cart = readCart();
  var fab = $(".cart-fab"), drawer = $(".drawer"), overlay = $(".overlay");

  function cartCount() { return cart.reduce(function (s, i) { return s + i.qty; }, 0); }
  function cartSum() { return cart.reduce(function (s, i) { return s + i.qty * i.price; }, 0); }

  function renderCart() {
    if (fab) {
      var b = $(".badge", fab);
      if (!b) { b = document.createElement("span"); b.className = "badge"; fab.appendChild(b); }
      b.textContent = cartCount();
      b.style.display = cartCount() ? "grid" : "none";
    }
    var body = drawer && $(".drawer-body", drawer);
    if (!body) return;
    if (!cart.length) {
      body.innerHTML = '<div class="cart-empty"><div style="font-size:40px;margin-bottom:10px">🛒</div><b>Savat bo\'sh</b><p class="small" style="margin-top:6px">Mahsulot qo\'shish uchun «+» tugmasini bosing.</p></div>';
    } else {
      body.innerHTML = cart.map(function (i, idx) {
        return '<div class="cart-line"><div class="nm"><b>' + i.name + '</b><span>' + money(i.price) + '</span></div>' +
          '<div class="qty"><button data-dec="' + idx + '" aria-label="Kamaytirish">−</button><span>' + i.qty + '</span><button data-inc="' + idx + '" aria-label="Ko\'paytirish">+</button></div>' +
          '<button data-del="' + idx + '" aria-label="O\'chirish" style="opacity:.5;font-size:16px">✕</button></div>';
      }).join("");
    }
    var tot = drawer && $(".cart-total b", drawer);
    if (tot) tot.textContent = money(cartSum());
    var co = drawer && $("[data-checkout]", drawer);
    if (co) co.disabled = !cart.length;
  }

  function addToCart(name, price) {
    var ex = cart.filter(function (i) { return i.name === name; })[0];
    if (ex) ex.qty++; else cart.push({ name: name, price: price, qty: 1 });
    writeCart(cart); renderCart();
    toast(name + " savatga qo'shildi", "ok");
  }
  window.proAddToCart = addToCart;

  if (drawer) {
    function openCart() { drawer.classList.add("open"); overlay && overlay.classList.add("show"); }
    function closeCart() { drawer.classList.remove("open"); overlay && overlay.classList.remove("show"); }
    if (fab) fab.addEventListener("click", openCart);
    $$("[data-close-cart]").forEach(function (b) { b.addEventListener("click", closeCart); });
    if (overlay) overlay.addEventListener("click", closeCart);
    addEventListener("keydown", function (e) { if (e.key === "Escape") closeCart(); });

    drawer.addEventListener("click", function (e) {
      var t = e.target.closest("[data-inc],[data-dec],[data-del]");
      if (!t) return;
      if (t.dataset.inc != null) cart[+t.dataset.inc].qty++;
      if (t.dataset.dec != null) {
        var i = +t.dataset.dec;
        cart[i].qty--; if (cart[i].qty <= 0) cart.splice(i, 1);
      }
      if (t.dataset.del != null) cart.splice(+t.dataset.del, 1);
      writeCart(cart); renderCart();
    });

    var co = $("[data-checkout]", drawer);
    if (co) co.addEventListener("click", function () {
      if (!cart.length) return;
      var total = money(cartSum());
      var lines = cart.map(function (i) { return "• " + i.name + " × " + i.qty + " — " + money(i.price * i.qty); }).join("\n");
      var msg = "Buyurtma:\n" + lines + "\n\nJami: " + total;
      var tg = document.body.dataset.telegram || "Muhammad1y_20";
      window.open("https://t.me/" + tg + "?text=" + encodeURIComponent(msg), "_blank");
      toast("Buyurtma Telegram'ga yuborilmoqda…", "ok");
    });
  }
  renderCart();

  /* ---------------- add buttons ---------------- */
  $$("[data-add]").forEach(function (b) {
    b.addEventListener("click", function () {
      addToCart(b.dataset.add, +b.dataset.price || 0);
    });
  });

  /* ---------------- forms: local draft + explicit copy ---------------- */
  $$('form[data-validate]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      $$('[required]', form).forEach(function (inp) {
        var f = inp.closest('.field'), v = (inp.value || '').trim(), bad = !v;
        if (!bad && inp.type === 'email') bad = !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
        if (!bad && inp.type === 'tel') bad = v.replace(/\D/g, '').length < 7;
        if (f) f.classList.toggle('invalid', bad); if (bad) ok = false;
      });
      if (!ok) { toast('Iltimos, maydonlarni to‘g‘ri to‘ldiring', 'err'); return; }
      var rows = [];
      $$('input,select,textarea', form).forEach(function (el) {
        if (!el.name || el.type === 'submit' || el.type === 'button' || (el.type === 'radio' && !el.checked)) return;
        var value = (el.value || '').trim(); if (value) rows.push((el.name || el.getAttribute('aria-label') || 'Maydon') + ': ' + value);
      });
      var summary = (document.title || 'Sayt') + '\n' + rows.join('\n');
      var okBox = $('.form-ok', form);
      if (okBox) {
        okBox.textContent = 'Ma’lumotlaringiz tekshirildi. Ariza matni tayyor — “Nusxalash” tugmasi orqali uni o‘zingiz yuborishingiz mumkin.';
        okBox.classList.add('show');
        var copy = document.createElement('button'); copy.type = 'button'; copy.className = 'btn'; copy.textContent = 'Ariza matnini nusxalash'; copy.style.marginTop = '12px';
        copy.addEventListener('click', function () {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(summary).then(function(){copy.textContent='Nusxalandi ✓';toast('Ariza matni nusxalandi','ok')}).catch(function(){window.prompt('Matnni nusxalash uchun:',summary)});
          } else { window.prompt('Matnni nusxalash uchun:',summary); }
        });
        okBox.appendChild(document.createElement('br')); okBox.appendChild(copy);
        okBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      toast('Ariza tayyorlandi — hali hech qayerga yuborilmadi.', 'ok');
    });
    $$('input,select,textarea', form).forEach(function (inp) {
      inp.addEventListener('input', function () { var f=inp.closest('.field'); if(f)f.classList.remove('invalid'); });
    });
  });

  /* ---------------- booking slots ---------------- */
  $$("[data-slots]").forEach(function (root) {
    var slots = $$(".slot", root);
    var out = $("[data-slot-out]", root);
    slots.forEach(function (s) {
      s.addEventListener("click", function () {
        slots.forEach(function (x) { x.classList.remove("active"); });
        s.classList.add("active");
        if (out) out.value = s.textContent.trim();
        toast("Vaqt tanlandi: " + s.textContent.trim(), "ok");
      });
    });
  });

  /* ---------------- modal ---------------- */
  $$("[data-modal-open]").forEach(function (b) {
    b.addEventListener("click", function () {
      var m = document.getElementById(b.dataset.modalOpen);
      if (m) m.classList.add("open");
    });
  });
  $$(".modal").forEach(function (m) {
    m.addEventListener("click", function (e) {
      if (e.target === m || e.target.closest(".modal-close")) m.classList.remove("open");
    });
  });
  addEventListener("keydown", function (e) {
    if (e.key === "Escape") $$(".modal.open").forEach(function (m) { m.classList.remove("open"); });
  });

  /* ---------------- page transition ---------------- */
  if (!reduce) {
    var veil = document.createElement("div");
    veil.style.cssText = "position:fixed;inset:0;z-index:9999;pointer-events:none;opacity:0;background:linear-gradient(120deg,var(--brand,#111),color-mix(in srgb,var(--brand,#111) 55%,#000));transition:opacity .55s ease";
    document.body.appendChild(veil);
    requestAnimationFrame(function () { veil.style.opacity = "0"; });
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a");
      if (!a) return;
      var href = a.getAttribute("href") || "";
      if (!href || href[0] === "#" || a.target === "_blank" || /^(https?:|mailto:|tel:)/.test(href)) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      veil.style.opacity = "1";
      setTimeout(function () { location.href = href; }, 420);
    });
  }

  /* ---------------- year ---------------- */
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
