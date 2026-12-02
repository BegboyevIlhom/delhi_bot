# Delhi Shop

Hindiston mahsulotlari onlayn do'koni — React + TypeScript + Vite + Tailwind CSS v4.

Kod Lovable'da qurilgan `taj-trail-market.lovable.app` saytidan tiklangan va
kamchiliklari tuzatilgan.

---

## ⚠️ Birinchi navbatda to'ldiring

`src/config/site.ts` faylidagi placeholder qiymatlarni almashtiring —
telefon, manzil, e-pochta, Telegram va Instagram havolalari butun saytga
shu bitta fayldan tarqaladi:

```ts
contacts: {
  phone: "+998 XX XXX XX XX",   // ⚠️
  phoneHref: "tel:+998XXXXXXXXX", // ⚠️
  email: "info@example.com",     // ⚠️
  address: "Toshkent sh., ...",  // ⚠️
}
```

Shuningdek `src/data/catalog.ts` dagi demo mahsulotlarni haqiqiy
assortiment bilan almashtiring (izohda belgilangan).

---

## Ishga tushirish

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # sitemap + typecheck + production build → dist/
npm run preview  # build natijasini ko'rish
```

| Buyruq | Vazifasi |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | sitemap.xml generatsiya + TS tekshirish + build |
| `npm run sitemap` | Faqat `public/sitemap.xml` ni qayta yaratish |
| `npm run typecheck` | TypeScript tekshiruvi |

Domen o'zgarsa — `src/config/site.ts` dagi `url` ni yangilang va
`npm run sitemap` ni ishga tushiring.

---

## Tuzatilgan kamchiliklar

### Funksionallik
- **Routing yo'q edi** — 15 ta havola `href="#"` edi, butun sayt bitta
  sahifadan iborat edi. Endi `react-router-dom` bilan 12 ta marshrut.
- **Mobil navigatsiya umuman yo'q edi** — menyu `hidden lg:flex`, yon
  katalog `hidden lg:block`, hamburger tugmasi esa markup'da yo'q edi.
  Endi: hamburger + drawer (menyu + 8 kategoriya + telefon), Escape bilan
  yopish, fon scroll'i to'xtatiladi, fokus qaytariladi.
- **Savat hisoblagich edi** — `useState(0)`, ichida nima borligini
  bilmasdi. Endi to'liq savat: mahsulotlar, miqdor, jami summa,
  yetkazib berish narxi, `localStorage` da saqlanish.
- **Savat/sevimlilar ikonkalari bosilmasdi** — `<span>` ichidagi SVG edi.
  Endi `<Link>`, sanoq nishoni bilan.
- **Qidiruv ishlamasdi** — `<form>` ham, handler ham yo'q edi.
  Endi `/qidiruv?q=` sahifasi, mobil versiyada ham ko'rinadi.
- **Mahsulot sahifasi yo'q edi** — kartochka bosilmasdi. Endi to'liq
  sahifa: galereya, miqdor tanlash, xususiyatlar jadvali, o'xshash
  mahsulotlar, Telegram/telefon orqali buyurtma.
- **`/katalog`, `/kontaktlar` → 404** edi. Endi barcha bo'limlar mavjud:
  Katalog, kategoriya sahifalari, Aksiyalar, Biz haqimizda,
  Yetkazib berish va to'lov, Kontaktlar, Savat, Sevimlilar.

### Kontakt va biznes ma'lumotlari
- Butun saytda **telefon, manzil, e-pochta, ijtimoiy tarmoq yo'q edi**.
  Endi: Kontaktlar sahifasi, footer'da to'liq ma'lumot, har bir mahsulot
  sahifasida buyurtma tugmasi.
- **To'lov usullari, yetkazib berish shartlari, qaytarish siyosati**
  yo'q edi. Endi alohida sahifa + FAQ (`FAQPage` JSON-LD bilan).
- Footer bitta qator edi → 4 ustunli to'liq footer.

### SEO
- `<meta name="author" content="Lovable">` va `twitter:site="@Lovable"`
  → brend nomi bilan almashtirildi.
- **canonical yo'q edi** → har bir sahifada bor.
- **sitemap.xml 404 qaytarardi** → 31 ta URL bilan generatsiya qilinadi
  (`npm run sitemap`), `robots.txt` da ko'rsatilgan.
- **JSON-LD yo'q edi** → `Store` (bosh sahifa, kontaktlar),
  `Product` (narx, mavjudlik, reyting), `FAQPage` (yetkazib berish).
- `og:locale`, `og:site_name`, `theme-color` qo'shildi.
- Har bir sahifaning o'z `title` va `description`'i bor.
- H1 "Delhi Shop" edi → "Hindiston mahsulotlari do'koni" (kalit so'zlar).
- Savat/sevimlilar/qidiruv sahifalari `noindex`.

### Qulaylik (a11y)
- **Fokus ringi o'chirilgan edi** (`outline-hidden`) — klaviatura bilan
  navigatsiya ko'rinmasdi. Endi `:focus-visible` ringi hamma joyda.
- Qidiruv maydonida `label` yo'q edi → `sr-only` label qo'shildi.
- "Kontentga o'tish" havolasi qo'shildi.
- Yurakcha tugmasi rasm ustida ko'rinmay qolardi → fon va soya qo'shildi.
- Barcha tugmalarda ma'noli `aria-label`, `aria-pressed`, `aria-expanded`.
- Non-havolalar (breadcrumbs) har bir ichki sahifada.
- `prefers-reduced-motion` hurmat qilinadi.

### Boshqa
- **404 sahifa ingliz tilida edi** ("Page not found", "Go home") → o'zbekcha.
- Rasmlar `srcset`/`sizes` bilan — 1024×1024 rasm 250px joyda
  ko'rsatilardi.
- Chegirma foizi, eski narx, "omborda yo'q" holati qo'shildi.
- Lovable badge va tracking skripti olib tashlandi.
- SPA fallback (`public/_redirects`, `vercel.json`) — chuqur havolalar
  to'g'ridan-to'g'ri ochilganda 404 bermasligi uchun.

---

## Struktura

```
src/
  config/site.ts        ⚠️ kontaktlar, yetkazib berish — SHU YERNI TO'LDIRING
  data/catalog.ts       kategoriyalar va mahsulotlar
  context/ShopContext   savat + sevimlilar (localStorage)
  components/           Header (drawer bilan), Footer, ProductCard, Seo, ...
  pages/                12 ta sahifa
scripts/gen-sitemap.mjs sitemap generatori
```

## Deploy

Statik build (`dist/`) — Vercel, Netlify, Cloudflare Pages yoki Lovable.
SPA bo'lgani uchun server barcha yo'llarni `index.html` ga yo'naltirishi
kerak (`_redirects` va `vercel.json` shu uchun qo'shilgan).
