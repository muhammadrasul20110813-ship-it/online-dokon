# Loyiha Rejasi: TechMarket — Online Do'kon

> **Repozitoriy:** `online-dokon`  
> **Yaratilgan sana:** 2026-11-25  
> **Texnologiyalar:** HTML5, CSS3 (keyingi bosqichda Vanilla JavaScript)

---

## 1. Loyiha maqsadi

**TechMarket** — zamonaviy elektronika va gadjetlar (smartfonlar, noutbuklar, quloqchinlar, aqlli soatlar va aksessuarlar) uchun yengil, tezkor va moslashuvchan (responsive) onlayn do'kon veb-sayti.

---

## 2. Joriy tuzilma (1-bosqich — Bajarildi)

- `index.html` — Bosh sahifa (Header, gradient Banner, Toifalar va Ommabop mahsulotlar).
- `katalog.html` — To'liq mahsulotlar katalogi sahifasi.
- `style.css` — Umumiy dizayn tizimi:
  - `:root` rang o'zgaruvchilari (`#1F6FEB` asosiy ko'k rang va och kulrang fon).
  - Sticky Header (logo chapda, menyu o'ngda, oq fon va yengil soya).
  - Ko'kdan binafsharangga o'tadigan gradient Banner (oq matn va oq tugma).
  - Yumaloq tabletka ko'rinishidagi toifalar (`.category-pill`).
  - Avtomatik moslashuvchan mahsulotlar to'ri (`CSS Grid` `auto-fit`).
  - Kartochkalar (oq fon, yumaloq burchaklar, `hover` soya, katta ko'k narx, `100%` kenglikdagi tugma).
  - Mobil moslashuvchanlik (`@media (max-width: 600px)`).

---

## 3. Keyingi rivojlantirish bosqichlari

- **2-bosqich — Interaktivlik (JavaScript):**
  - Katalog sahifasida toifa tugmalari orqali mahsulotlarni jonli filtrlash.
  - Mahsulot nomi bo'yicha tezkor qidiruv maydoni qo'shish.
- **3-bosqich — Savat (Cart) tizimi:**
  - *"Savatga qo'shish"* tugmasi bosilganda mahsulotni savatga qo'shish va sonini hisoblash.
  - Savat holatini `localStorage` da saqlash.
- **4-bosqich — Mahsulot sahifasi va Buyurtma:**
  - Mahsulot tafsilotlari modali yoki alohida sahifasi.
  - Oddiy buyurtma rasmiylashtirish formasi.
- **5-bosqich — Joylashtirish (Deploy):**
  - Saytni GitHub Pages orqali jonli havolaga chiqarish.
