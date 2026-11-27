# AGENTS.md — TechMarket (online-dokon) Loyiha Yo‘riqnomasi

Ushbu hujjat Antigravity va boshqa AI yordamchilar uchun `online-dokon` loyihasida ishlash qoidalarini belgilaydi.

## 1. Loyiha haqida
- **Nomi:** TechMarket — Onlayn gadjetlar do‘koni
- **Texnologiyalar:** sof HTML5, CSS3 va Vanilla JavaScript (framework va server talab qilmaydi)
- **Til:** Barcha foydalanuvchi matnlari, izohlar va JS identifikatorlari **o‘zbek tilida** yoziladi.

## 2. Fayllar tuzilmasi
- `index.html` — Bosh sahifa (Header, Banner, Toifalar, Ommabop mahsulotlar).
- `katalog.html` — To‘liq mahsulotlar katalogi sahifasi.
- `style.css` — Umumiy CSS stillari (`:root` o‘zgaruvchilari, grid, kartochkalar, mobil `@media (max-width: 600px)`).
- `script.js` — Savat mantiqi, 12 oylik bo‘lib to‘lash hisobi va vaqtinchalik xabarlar (`</body>` dan oldin ulanadi).
- `reja.md` — Loyiha rejasi va rivojlantirish bosqichlari.
- `AGENTS.md` — Agentlar uchun loyiha qoidalari.

## 3. Kod yozish va dizayn qoidalari
1. **CSS o‘zgaruvchilari:** Ranglar va soyalar `style.css` ichidagi `:root` bo‘limida saqlansin (asosiy rang `#1F6FEB`, fon `#F3F5F8`).
2. **Izohlar:** HTML, CSS va JS fayllarida har bir bo‘lim oldidan qisqa o‘zbekcha izoh yozilsin.
3. **JavaScript nomlash:** O‘zgaruvchi va funksiya nomlari o‘zbekcha bo‘lsin (`savatSoni`, `jami`, `narxniFormatlash`, `savatgaQoshish` va h.k.).
4. **Savat tugmalari:** Har bir `.product-btn` tugmasida `data-nomi` va `data-narx` (faqat raqam) atributlari bo‘lishi shart.
5. **Bo‘lib to‘lash:** Har bir `.product-card` ichida `.product-nasiya` elementi bo‘lib, `script.js` orqali `12 oyga: oyiga ... so‘m` ko‘rinishida hisoblanadi.
6. **Skript ulanishi:** `<script src="script.js"></script>` har doim `index.html` va `katalog.html` fayllarining `</body>` tegi oldida joylashsin.
