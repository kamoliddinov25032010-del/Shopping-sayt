# Muhammadamin AI Lab — portfolio sayti

Veb-saytlar, Telegram botlar va AI yechimlar bo‘yicha shaxsiy portfolio.
Sof statik sayt (HTML + CSS + JS), GitHub Pages'da bepul joylashadi.

**Manzil:** https://kamoliddinov25032010-del.github.io/Shopping-sayt/

---

## Tuzilma

```
.
├── index.html            # Bosh sahifa
├── portfolio.html        # 16 ta loyiha galereyasi (qidiruv + filtr)
├── bots.html             # Telegram botlar
├── about.html            # Men haqimda + narxlar
├── yutuqlar.html         # Ko‘nikmalar va yutuqlar
├── oquvchilarim.html     # O‘quvchilar
├── kanal.html            # Telegram kanal
├── buyurtma.html         # 5 bosqichli buyurtma kalkulyatori
├── contact.html          # Aloqa
├── ustatop.html          # UstaTop loyihasi
├── 404.html              # Xato sahifasi
├── projects/             # 16 ta mustaqil demo-sayt
├── assets/
│   ├── style.css         # Asosiy uslublar
│   ├── site.css          # Qo‘shimcha komponentlar
│   ├── mobile-nav.css/js # Mobil dock navigatsiya
│   ├── anim.css/js       # Yengil scroll-reveal animatsiyalar
│   ├── app.js            # Umumiy mantiq (modal, qidiruv, demo)
│   ├── counters.js       # Ko‘nikma chiziqlari
│   ├── fonts/            # Self-host shriftlar (Manrope, Unbounded)
│   └── img/              # Rasmlar (WebP + 600w variantlar)
├── sitemap.xml
└── robots.txt
```

---

## Texnik xususiyatlar

- **Shriftlar self-host** — Google Fonts'ga tashqi so'rov yo'q, `font-display: swap`.
- **Rasmlar WebP** — `srcset` bilan 600w/1200w variantlar, `loading="lazy"`.
- **Animatsiyalar** — `prefers-reduced-motion` hurmat qilinadi, GPU-friendly.
- **SEO** — har sahifada to'liq `canonical`, Open Graph, JSON-LD, sitemap.
- **Accessibility** — `aria-*`, klaviatura fokusi, ekran o'quvchi uchun yorliqlar.

---

## GitHub Pages'ga joylash

1. Repo → **Settings → Pages**
2. Source: **Deploy from a branch** → `main` → `/ (root)` → **Save**
3. Sayt 1–2 daqiqada manzilda ochiladi.

## Google Search Console

1. `search.google.com/search-console` → **Add property** → URL prefix
2. **HTML tag** usuli — bergan meta tegni `index.html` `<head>` ichiga qo'ying
3. **Sitemaps** → `sitemap.xml` yuboring
4. **URL Inspection** → asosiy sahifalar uchun *Request indexing*

> Eslatma: GitHub Pages'ning `/Shopping-sayt/` kabi ichki manzilida `robots.txt`
> o'qilmaydi — sitemap'ni Search Console orqali yuborish kerak.

## Domen o'zgartirish

Boshqa domen ishlatsangiz, barcha fayllardagi
`https://kamoliddinov25032010-del.github.io/Shopping-sayt/` ni yangisiga almashtiring
(`sitemap.xml`, `robots.txt`, `canonical`, `og:url`).

---

## Halollik haqida

Sayt statik hostingda ishlaydi va **maxfiy kalit saqlamaydi**. Shu sababli:

- Buyurtma formalari ma'lumotni **Telegram orqali yuborish uchun tayyorlaydi** —
  foydalanuvchi o'zi tasdiqlab yuboradi. Interfeys hech qachon "yuborildi" deb yolg'on aytmaydi.
- Ko'rish/layk hisoblagichlari **olib tashlandi** — ular sun'iy raqamlarga tayanardi.
- Haqiqiy to'lov, foydalanuvchi akkaunti yoki buyurtmalar bazasi uchun alohida backend kerak.
