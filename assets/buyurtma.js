/* ============================================================
   AQLLI BUYURTMA BERISH TIZIMI — mantiq
   Muhammadamin AI Lab
   ------------------------------------------------------------
   YUBORISH QANDAY ISHLAYDI (halol, yashirin narsasiz):

   1) Forma to'ldiriladi va tekshiriladi.
   2) Buyurtma matni to'liq tayyorlanadi (5-bosqichda ko'rinadi).
   3) Matn avtomatik nusxalanadi.
   4) Telegram suhbati ochiladi — foydalanuvchi matnni qo'yib
      yuboradi (Ctrl+V yoki uzun bosib "Paste").

   Sayt statik hostingda ishlaydi va hech qanday maxfiy kalit
   saqlamaydi. Shu sababli interfeys hech qachon "yuborildi"
   deb yolg'on aytmaydi — faqat haqiqiy holatni ko'rsatadi.
   ============================================================ */

const ORD_CONFIG = {
  telegram: {
    // Buyurtmalar qabul qilinadigan Telegram manzili
    username: "Muhammad1y_20"
  },
  currency: "so'm",
  storageKey: "malab_order_draft_v1"
};

(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const form = $("#ordForm");
  if (!form) return;

  const steps = $$(".ord-step", form);
  const railItems = $$(".ord-rail-item");
  const total = steps.length;
  let current = 0;

  /* ---------------- Narx modeli ---------------- */
  const PRICE = {
    type: {
      landing: { label: "Landing page", base: 1500000 },
      corporate: { label: "Ko'p sahifali sayt", base: 3000000 },
      shop: { label: "Internet do'kon", base: 5000000 },
      bot: { label: "Telegram bot", base: 2000000 },
      ai: { label: "AI integratsiya", base: 2500000 },
      custom: { label: "Maxsus platforma", base: 6000000 }
    },
    feature: {
      admin: { label: "Admin panel", add: 1200000 },
      auth: { label: "Login / ro'yxatdan o'tish", add: 900000 },
      catalog: { label: "Katalog va filtrlar", add: 800000 },
      cart: { label: "Savat va buyurtma", add: 1000000 },
      payment: { label: "Onlayn to'lov", add: 1500000 },
      booking: { label: "Bron qilish", add: 1100000 },
      crm: { label: "CRM integratsiya", add: 1600000 },
      chatbot: { label: "AI chatbot", add: 1800000 },
      multilang: { label: "Ko'p tilli (UZ/RU/EN)", add: 700000 },
      seo: { label: "SEO va tezlik sozlash", add: 600000 },
      analytics: { label: "Analitika va hisobot", add: 500000 },
      design: { label: "Individual dizayn", add: 1000000 }
    }
  };

  const SECTORS = {
    ecommerce: "Savdo va e-commerce",
    services: "Xizmatlar va ustalar",
    education: "Ta'lim va kurslar",
    health: "Tibbiyot va salomatlik",
    food: "Restoran va oziq-ovqat",
    realestate: "Qurilish va ko'chmas mulk",
    beauty: "Go'zallik va moda",
    tech: "IT va startap",
    travel: "Sayohat va turizm",
    media: "Media va kontent",
    finance: "Moliya va sug'urta",
    other: "Boshqa soha"
  };

  const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

  /* ---------------- Holat ---------------- */
  function readState() {
    const fd = new FormData(form);
    return {
      type: fd.get("type") || "",
      sector: fd.get("sector") || "",
      features: fd.getAll("features"),
      budget: Number(fd.get("budget") || 0),
      name: (fd.get("name") || "").trim(),
      phone: (fd.get("phone") || "").trim(),
      telegram: (fd.get("telegram") || "").trim(),
      deadline: fd.get("deadline") || "",
      note: (fd.get("note") || "").trim()
    };
  }

  function estimate(s) {
    let sum = 0;
    if (s.type && PRICE.type[s.type]) sum += PRICE.type[s.type].base;
    s.features.forEach((f) => { if (PRICE.feature[f]) sum += PRICE.feature[f].add; });
    return sum;
  }

  /* ---------------- Bosqichlar ---------------- */
  function goTo(index, opts = {}) {
    if (index < 0 || index >= total) return;
    current = index;
    steps.forEach((el, i) => el.classList.toggle("is-active", i === index));
    railItems.forEach((el, i) => {
      el.classList.toggle("is-active", i === index);
      el.classList.toggle("is-done", i < index);
      el.setAttribute("aria-current", i === index ? "step" : "false");
    });

    const pct = ((index + 1) / total) * 100;
    const bar = $("#ordBar");
    if (bar) bar.style.width = pct + "%";

    const prev = $("#ordPrev");
    if (prev) prev.disabled = index === 0;

    const next = $("#ordNext");
    if (next) next.hidden = index === total - 1;

    const send = $("#ordSend");
    if (send) send.hidden = index !== total - 1;

    if (!opts.silent) {
      const card = $(".ord-card");
      if (card) {
        const top = card.getBoundingClientRect().top + window.scrollY - 90;
        if (window.scrollY > top) window.scrollTo({ top, behavior: "smooth" });
      }
    }

    if (current === total - 1) renderReview();
    updateSummary();
    saveDraft();
  }

  /* ---------------- Tekshiruv ---------------- */
  function validate(index) {
    let ok = true;
    const step = steps[index];

    if (index === 0) {
      if (!step.querySelector('input[name="type"]:checked')) {
        ok = false; flash(step, "Iltimos, sayt turini tanlang");
      }
    }
    if (index === 1) {
      if (!step.querySelector('input[name="sector"]:checked')) {
        ok = false; flash(step, "Iltimos, sohani tanlang");
      }
    }
    if (index === 2) {
      if (!step.querySelectorAll('input[name="features"]:checked').length) {
        ok = false; flash(step, "Kamida bitta funksiya tanlang");
      }
    }
    if (index === 4) {
      const name = form.querySelector('input[name="name"]');
      const phone = form.querySelector('input[name="phone"]');
      const consent = form.querySelector('input[name="consent"]');

      if (!name.value.trim() || name.value.trim().length < 2) {
        ok = false; markError(name, "Ismingizni kiriting (kamida 2 harf)");
      } else clearError(name);

      const digits = phone.value.replace(/\D/g, "");
      if (digits.length < 9) {
        ok = false; markError(phone, "To'g'ri telefon raqam kiriting");
      } else clearError(phone);

      const consentBox = consent ? consent.closest(".ord-consent") : null;
      if (consent && !consent.checked) {
        ok = false;
        if (consentBox) consentBox.classList.add("has-error");
      } else if (consentBox) {
        consentBox.classList.remove("has-error");
      }
    }
    return ok;
  }

  function markError(input, msg) {
    const field = input.closest(".ord-field");
    if (!field) return;
    field.classList.add("has-error");
    const err = field.querySelector(".ord-err");
    if (err && msg) err.textContent = msg;
  }
  function clearError(input) {
    const field = input.closest(".ord-field");
    if (field) field.classList.remove("has-error");
  }
  function flash(step, msg) {
    let box = step.querySelector(".ord-flash");
    if (!box) {
      box = document.createElement("div");
      box.className = "ord-flash";
      box.style.cssText = "margin-top:14px;padding:11px 14px;border-radius:11px;border:1px solid rgba(255,122,122,.45);background:rgba(255,122,122,.1);color:#ffd0d0;font-size:12px;font-weight:700";
      step.appendChild(box);
    }
    box.textContent = msg;
    clearTimeout(box._t);
    box._t = setTimeout(() => box.remove(), 3400);
  }

  /* ---------------- Jonli xulosa ---------------- */
  function updateSummary() {
    const s = readState();
    const set = (id, val, emptyText) => {
      const el = $(id);
      if (!el) return;
      if (val) { el.textContent = val; el.classList.remove("empty"); }
      else { el.textContent = emptyText; el.classList.add("empty"); }
    };

    set("#sumType", s.type ? PRICE.type[s.type].label : "", "Tanlanmagan");
    set("#sumSector", s.sector ? (SECTORS[s.sector] || s.sector) : "", "Tanlanmagan");
    set("#sumFeatures", s.features.length ? s.features.length + " ta tanlandi" : "", "Tanlanmagan");
    set("#sumBudget", s.budget ? fmt(s.budget) + " " + ORD_CONFIG.currency : "", "Belgilanmagan");
    set("#sumPhone", s.phone || "", "Kiritilmagan");

    const est = estimate(s);
    const priceEl = $("#sumPrice");
    if (priceEl) {
      priceEl.textContent = est ? "~ " + fmt(est) + " " + ORD_CONFIG.currency : "—";
    }

    const noteEl = $("#sumPriceNote");
    if (noteEl) {
      if (est && s.budget) {
        const diff = s.budget - est;
        if (diff >= 0) {
          noteEl.textContent = "Byudjetingiz taxminiy hisobdan " + fmt(diff) + " " + ORD_CONFIG.currency +
            " yuqori — bu qulay, zaxira imkoniyatlar uchun joy bor.";
        } else {
          noteEl.textContent = "Taxminiy hisob byudjetdan " + fmt(-diff) + " " + ORD_CONFIG.currency +
            " yuqori. Funksiyalarni qisqartirish yoki loyihani bosqichlarga bo'lish mumkin.";
        }
      } else {
        noteEl.textContent = "Yakuniy narx talablar aniqlangach yozma kelishiladi.";
      }
    }

    const filled = [s.type, s.sector, s.features.length, s.budget, s.phone].filter(Boolean).length;
    const ring = $("#ordRingFg");
    if (ring) {
      const C = 2 * Math.PI * 22;
      ring.style.strokeDasharray = C;
      ring.style.strokeDashoffset = C - (C * filled) / 5;
    }
    const ringTxt = $("#ordRingTxt");
    if (ringTxt) ringTxt.textContent = Math.round((filled / 5) * 100) + "%";
  }

  /* ---------------- Buyurtma matni ---------------- */
  function buildMessage() {
    const s = readState();
    const est = estimate(s);
    const L = [];

    L.push("🛒 YANGI BUYURTMA — Muhammadamin AI Lab");
    L.push("━━━━━━━━━━━━━━━━━━━━");
    L.push("");
    L.push("1) Sayt turi: " + (s.type ? PRICE.type[s.type].label : "—"));
    L.push("2) Soha: " + (s.sector ? (SECTORS[s.sector] || s.sector) : "—"));
    L.push("3) Funksiyalar:");
    if (s.features.length) {
      s.features.forEach((f) => L.push("   • " + (PRICE.feature[f] ? PRICE.feature[f].label : f)));
    } else {
      L.push("   • —");
    }
    L.push("4) Byudjet: " + (s.budget ? fmt(s.budget) + " " + ORD_CONFIG.currency : "—"));
    L.push("5) Aloqa:");
    L.push("   • Ism: " + (s.name || "—"));
    L.push("   • Telefon: " + (s.phone || "—"));
    if (s.telegram) L.push("   • Telegram: " + s.telegram);
    if (s.deadline) L.push("   • Muddat: " + s.deadline);

    if (s.note) {
      L.push("");
      L.push("Qo'shimcha izoh:");
      L.push(s.note);
    }

    L.push("");
    L.push("━━━━━━━━━━━━━━━━━━━━");
    L.push("Taxminiy hisob: " + (est ? fmt(est) + " " + ORD_CONFIG.currency : "—"));
    L.push("Sana: " + new Date().toLocaleString("uz-UZ"));
    return L.join("\n");
  }

  function renderReview() {
    const pre = $("#ordReviewText");
    if (pre) pre.textContent = buildMessage();
  }

  /* ---------------- Yuborishga tayyorlash ---------------- */
  async function prepareSend() {
    if (!validate(4)) return;

    const status = $("#ordStatus");
    const message = buildMessage();
    const user = ORD_CONFIG.telegram.username;

    status.className = "ord-status show";
    status.innerHTML = "<b>Tayyorlanmoqda…</b>Buyurtma matni shakllantirilmoqda.";

    // Matnni nusxalash
    const copied = await copyText(message);

    status.className = "ord-status show ok";
    status.innerHTML =
      "<b>" + (copied ? "Buyurtma matni nusxalandi ✓" : "Buyurtma matni tayyor ✓") + "</b>" +
      (copied
        ? "Endi «Telegram'ni ochish» tugmasini bosing. Suhbat maydoniga matnni qo'ying — Ctrl+V (telefonda: uzoq bosib «Paste») — va yuboring."
        : "«Matnni nusxalash» tugmasini bosing, so'ng Telegram suhbatiga qo'yib yuboring.");

    appendActions(status, message, user);
  }

  function appendActions(container, message, user) {
    const acts = document.createElement("div");
    acts.className = "acts";

    const copy = document.createElement("button");
    copy.type = "button";
    copy.textContent = "📋 Matnni nusxalash";
    copy.onclick = async () => {
      const ok = await copyText(message);
      const old = copy.textContent;
      copy.textContent = ok ? "✓ Nusxalandi" : "✗ Nusxalanmadi";
      setTimeout(() => { copy.textContent = old; }, 2000);
    };

    const openTg = document.createElement("a");
    openTg.href = "https://t.me/" + user;
    openTg.target = "_blank";
    openTg.rel = "noopener noreferrer";
    openTg.textContent = "✈️ Telegram'ni ochish";
    openTg.style.background = "rgba(42,171,238,.18)";

    acts.append(copy, openTg);
    container.appendChild(acts);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.cssText = "position:fixed;top:0;left:0;opacity:0";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        const ok = document.execCommand("copy");
        ta.remove();
        return ok;
      } catch {
        return false;
      }
    }
  }

  /* ---------------- Qoralama ---------------- */
  function saveDraft() {
    try {
      localStorage.setItem(ORD_CONFIG.storageKey, JSON.stringify(readState()));
    } catch {}
  }
  function clearDraft() {
    try { localStorage.removeItem(ORD_CONFIG.storageKey); } catch {}
  }
  function loadDraft() {
    try {
      const raw = localStorage.getItem(ORD_CONFIG.storageKey);
      if (!raw) return;
      const s = JSON.parse(raw);

      if (s.type) {
        const el = form.querySelector('input[name="type"][value="' + s.type + '"]');
        if (el) el.checked = true;
      }
      if (s.sector) {
        const el = form.querySelector('input[name="sector"][value="' + s.sector + '"]');
        if (el) el.checked = true;
      }
      (s.features || []).forEach((f) => {
        const el = form.querySelector('input[name="features"][value="' + f + '"]');
        if (el) el.checked = true;
      });
      if (s.budget) {
        const r = form.querySelector('input[name="budget"]');
        if (r) { r.value = s.budget; syncBudget(); }
      }
      ["name", "phone", "telegram", "deadline", "note"].forEach((k) => {
        const el = form.querySelector('[name="' + k + '"]');
        if (el && s[k]) el.value = s[k];
      });
    } catch {}
  }

  /* ---------------- Byudjet ---------------- */
  function syncBudget() {
    const r = form.querySelector('input[name="budget"]');
    if (!r) return;
    const min = Number(r.min), max = Number(r.max), v = Number(r.value);
    const pct = ((v - min) / (max - min)) * 100;
    r.style.setProperty("--fill", pct + "%");
    const out = $("#budgetOut");
    if (out) out.textContent = fmt(v);
    $$(".ord-preset").forEach((p) => p.classList.toggle("is-on", Number(p.dataset.v) === v));
  }

  /* ---------------- Hodisalar ---------------- */
  form.addEventListener("change", (e) => {
    if (e.target.name === "budget") syncBudget();
    if (e.target.name === "consent") {
      const box = e.target.closest(".ord-consent");
      if (box) box.classList.remove("has-error");
    }
    if (e.target.closest(".ord-field")) clearError(e.target);
    updateSummary();
    if (current === total - 1) renderReview();
    saveDraft();
  });

  form.addEventListener("input", (e) => {
    if (e.target.name === "budget") syncBudget();
    if (e.target.closest(".ord-field")) clearError(e.target);
    updateSummary();
    if (current === total - 1) renderReview();
    saveDraft();
  });

  $("#ordNext")?.addEventListener("click", () => {
    if (!validate(current)) return;
    goTo(current + 1);
  });
  $("#ordPrev")?.addEventListener("click", () => goTo(current - 1));
  $("#ordSend")?.addEventListener("click", prepareSend);

  railItems.forEach((item, i) => {
    item.addEventListener("click", () => {
      if (i > current) {
        for (let k = current; k < i; k++) {
          if (!validate(k)) { goTo(k); return; }
        }
      }
      goTo(i);
    });
  });

  $$(".ord-preset").forEach((p) => {
    p.addEventListener("click", () => {
      const r = form.querySelector('input[name="budget"]');
      if (!r) return;
      r.value = p.dataset.v;
      syncBudget();
      updateSummary();
      saveDraft();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (!e.altKey) return;
    if (e.key === "ArrowRight" && current < total - 1) { e.preventDefault(); $("#ordNext")?.click(); }
    if (e.key === "ArrowLeft" && current > 0) { e.preventDefault(); goTo(current - 1); }
  });

  const phoneInput = form.querySelector('input[name="phone"]');
  if (phoneInput) {
    phoneInput.addEventListener("blur", () => {
      let d = phoneInput.value.replace(/\D/g, "");
      if (d.length === 9) d = "998" + d;
      if (d.length === 12 && d.startsWith("998")) {
        phoneInput.value = "+998 " + d.slice(3, 5) + " " + d.slice(5, 8) + " " + d.slice(8, 10) + " " + d.slice(10, 12);
      }
    });
  }

  /* ---------------- Ishga tushirish ---------------- */
  loadDraft();
  syncBudget();
  goTo(0, { silent: true });
  updateSummary();
})();
