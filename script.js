/* === Mahsulotlar JSON'dan + admin qo'shganlari localStorage'dan o'qiladi === */
const MALUMOT_FAYLI = "mahsulotlar.json";
const SAVAT_KALITI = "savat";
const ADMIN_KALITI = "admin";
const ADMIN_MAHSULOT_KALITI = "admin_mahsulotlar";
const ADMIN_LOGIN_KALITI = "admin_login";
const ADMIN_PAROL_KALITI = "admin_parol";
const ADMIN_ISM_KALITI = "admin_ism";

/* Sizning demo admin hisobingiz. Parolni panel ichidan o'zgartirishingiz mumkin. */
const ADMIN_LOGIN_SUZMA = "muhammadrasul20110813";
const ADMIN_PAROL_SUZMA = "admin123";
const ADMIN_ISM_SUZMA = "Muhammadrasul";

let asosMahsulotlar = [];
let mahsulotlar = [];
let savat = savatniOlish();
let xabarTaymeri = null;

/* === Narxni bo'shliqlar bilan chiroyli formatlash === */
function narxniFormatlash(summa) {
  return String(summa).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

/* === 12 oylik bo'lib to'lash narxini hisoblash === */
function oylikTolovniHisoblash(narx) {
  return Math.round(narx / 12);
}

/* === Chegirma hisobga olingan haqiqiy narx === */
function mahsulotNarxi(mahsulot) {
  const chegirma = Number(mahsulot.chegirma) || 0;
  return Math.round(mahsulot.narx * (1 - chegirma / 100));
}

/* === Xavfsiz localStorage o'qish/yozish === */
function savatniOlish() {
  try {
    const xom = localStorage.getItem(SAVAT_KALITI);
    if (!xom) return {};
    const malumot = JSON.parse(xom);
    if (!malumot || typeof malumot !== "object" || Array.isArray(malumot)) return {};
    const toza = {};
    for (const [id, miqdor] of Object.entries(malumot)) {
      const son = Number(miqdor);
      if (Number.isInteger(son) && son > 0) toza[id] = son;
    }
    return toza;
  } catch (xato) {
    console.warn("Savat o'qilmadi:", xato);
    return {};
  }
}

function savatniSaqlash() {
  try {
    localStorage.setItem(SAVAT_KALITI, JSON.stringify(savat));
  } catch (xato) {
    console.warn("Savat saqlanmadi:", xato);
  }
}

function adminMi() {
  try {
    return localStorage.getItem(ADMIN_KALITI) === "1";
  } catch (xato) {
    return false;
  }
}

/* === Admin hisobi: login, parol va ko'rsatiladigan ism === */
function adminLogin() {
  try {
    return localStorage.getItem(ADMIN_LOGIN_KALITI) || ADMIN_LOGIN_SUZMA;
  } catch (xato) {
    return ADMIN_LOGIN_SUZMA;
  }
}

function adminParol() {
  try {
    return localStorage.getItem(ADMIN_PAROL_KALITI) || ADMIN_PAROL_SUZMA;
  } catch (xato) {
    return ADMIN_PAROL_SUZMA;
  }
}

function adminIsmi() {
  try {
    return localStorage.getItem(ADMIN_ISM_KALITI) || ADMIN_ISM_SUZMA;
  } catch (xato) {
    return ADMIN_ISM_SUZMA;
  }
}

function adminSozlamalariniSaqlash(login, parol, ism) {
  try {
    localStorage.setItem(ADMIN_LOGIN_KALITI, login);
    localStorage.setItem(ADMIN_PAROL_KALITI, parol);
    if (ism) localStorage.setItem(ADMIN_ISM_KALITI, ism);
  } catch (xato) {
    console.warn("Admin sozlamalari saqlanmadi:", xato);
  }
}

function adminMahsulotlari() {
  try {
    const xom = localStorage.getItem(ADMIN_MAHSULOT_KALITI);
    if (!xom) return [];
    const royxat = JSON.parse(xom);
    return Array.isArray(royxat) ? royxat : [];
  } catch (xato) {
    console.warn("Admin mahsulotlari o'qilmadi:", xato);
    return [];
  }
}

function adminMahsulotlariSaqlash(royxat) {
  try {
    localStorage.setItem(ADMIN_MAHSULOT_KALITI, JSON.stringify(royxat));
  } catch (xato) {
    console.warn("Admin mahsulotlari saqlanmadi:", xato);
  }
}

/* === Asosiy JSON + admin qo'shganlari (id bo'yicha birlashtirish) === */
function mahsulotlarniBirlestirish() {
  const xarita = new Map();
  asosMahsulotlar.forEach(function (m) {
    xarita.set(String(m.id), m);
  });
  adminMahsulotlari().forEach(function (m) {
    xarita.set(String(m.id), m);
  });
  mahsulotlar = Array.from(xarita.values());
}

/* === Id bo'yicha mahsulot topish === */
function mahsulotniTopish(id) {
  return mahsulotlar.find(function (m) {
    return String(m.id) === String(id);
  });
}

/* === Savatdagi son va jami summa === */
function savatStatistikasi() {
  let son = 0;
  let jami = 0;

  for (const [id, miqdor] of Object.entries(savat)) {
    const mahsulot = mahsulotniTopish(id);
    if (!mahsulot) continue;
    son += miqdor;
    jami += mahsulotNarxi(mahsulot) * miqdor;
  }

  return { son: son, jami: jami };
}

/* === Headerdagi savat soni va jami summani yangilash === */
function savatHeaderiniYangilash() {
  const hisob = savatStatistikasi();
  const son = document.getElementById("savat-soni");
  const summa = document.getElementById("savat-jami");

  if (son) son.textContent = hisob.son;
  if (summa) summa.textContent = narxniFormatlash(hisob.jami);
}

/* === Xabar qutisi === */
function xabarQutisiniOlish() {
  let element = document.getElementById("savat-xabar");
  if (!element) {
    element = document.createElement("div");
    element.id = "savat-xabar";
    element.className = "savat-xabar";
    document.body.appendChild(element);
  }
  return element;
}

function xabarniKorsatish(matn) {
  const element = xabarQutisiniOlish();
  element.textContent = matn;
  element.classList.add("korsatish");
  if (xabarTaymeri) clearTimeout(xabarTaymeri);
  xabarTaymeri = setTimeout(function () {
    element.classList.remove("korsatish");
  }, 2000);
}

function tugmaHolatiniKorsatish(tugma) {
  tugma.textContent = "✓ Qo‘shildi";
  tugma.classList.add("qoshildi");
  if (tugma.tugmaTaymeri) clearTimeout(tugma.tugmaTaymeri);
  tugma.tugmaTaymeri = setTimeout(function () {
    tugma.textContent = "Savatga";
    tugma.classList.remove("qoshildi");
  }, 1000);
}

/* === Bitta mahsulot uchun kartochka yasash === */
function kartochaYasash(mahsulot) {
  const kartochka = document.createElement("article");
  kartochka.className = "product-card";

  const rang = mahsulot.rang;
  if (rang && /^#[0-9a-f]{6}$/i.test(rang)) {
    kartochka.classList.add("rangli");
    kartochka.style.setProperty("--mahsulot-rang", rang);
  }

  const ustki = document.createElement("div");

  const rasm = document.createElement("div");
  rasm.className = "product-thumb";
  rasm.textContent = mahsulot.rasm || "📦";
  if (rang && /^#[0-9a-f]{6}$/i.test(rang)) {
    const nuqta = document.createElement("span");
    nuqta.className = "rang-nuqta";
    nuqta.style.backgroundColor = rang;
    nuqta.title = "Mahsulot rangi: " + rang;
    rasm.appendChild(nuqta);
  }

  const toifa = document.createElement("p");
  toifa.className = "product-category";
  toifa.textContent = mahsulot.toifa;

  const nomi = document.createElement("h3");
  nomi.className = "product-title";
  nomi.textContent = mahsulot.nomi;

  const tavsif = document.createElement("p");
  tavsif.className = "product-desc";
  tavsif.textContent = mahsulot.tavsif;

  ustki.append(rasm, toifa, nomi, tavsif);

  if (mahsulot.izoh) {
    const izoh = document.createElement("p");
    izoh.className = "izoh-yozuv";
    izoh.textContent = "Izoh: " + mahsulot.izoh;
    ustki.appendChild(izoh);
  }

  const qoshimchalar = [];
  if (mahsulot.brend) qoshimchalar.push("Brend: " + mahsulot.brend);
  if (mahsulot.kafolat) qoshimchalar.push("Kafolat: " + mahsulot.kafolat + " oy");
  if (mahsulot.omborda !== undefined && mahsulot.omborda !== null && mahsulot.omborda !== "")
    qoshimchalar.push("Omborda: " + mahsulot.omborda);
  if (mahsulot.chegirma) qoshimchalar.push("Chegirma: " + mahsulot.chegirma + "%");
  if (mahsulot.yangi) qoshimchalar.push("Yangi");

  if (qoshimchalar.length) {
    const qoshimcha = document.createElement("p");
    qoshimcha.className = "qoshimcha-yozuv";
    qoshimcha.textContent = qoshimchalar.join(" · ");
    ustki.appendChild(qoshimcha);
  }

  const pastki = document.createElement("div");
  const narx = document.createElement("p");
  narx.className = "product-price";
  narx.textContent = narxniFormatlash(mahsulotNarxi(mahsulot)) + " so‘m";

  if (mahsulot.chegirma) {
    const eski = document.createElement("span");
    eski.className = "eski-narx";
    eski.textContent = narxniFormatlash(mahsulot.narx) + " so‘m";
    narx.appendChild(eski);
  }

  const nasiya = document.createElement("p");
  nasiya.className = "product-nasiya";
  nasiya.textContent =
    "12 oyga: oyiga " +
    narxniFormatlash(oylikTolovniHisoblash(mahsulotNarxi(mahsulot))) +
    " so‘m";

  /* Tugmada faqat mahsulot id'si bor */
  const tugma = document.createElement("button");
  tugma.type = "button";
  tugma.className = "product-btn";
  tugma.dataset.id = mahsulot.id;
  tugma.textContent = "Savatga";

  pastki.append(narx, nasiya, tugma);
  kartochka.append(ustki, pastki);

  return kartochka;
}

/* === Kartochkalarni sahifaga joylashtirish === */
function kartochalarniChiqarish(toifa) {
  const boshGrid = document.getElementById("mahsulotlar-grid");
  const katalogGrid = document.getElementById("katalog-grid");

  if (boshGrid) {
    const mashhurlar = mahsulotlar.filter(function (m) {
      return m.mashhur === true;
    });
    boshGrid.replaceChildren.apply(boshGrid, mashhurlar.map(kartochaYasash));
    return;
  }

  if (katalogGrid) {
    const royxat = toifa
      ? mahsulotlar.filter(function (m) {
          return m.toifa === toifa;
        })
      : mahsulotlar;
    katalogGrid.replaceChildren.apply(katalogGrid, royxat.map(kartochaYasash));
  }
}

/* === Katalog toifa tugmalari === */
function toifaTugmalariniUlabChiqish() {
  const tugmalar = document.querySelectorAll(".category-pill[data-toifa]");
  if (!tugmalar.length) return;
  tugmalar.forEach(function (tugma) {
    tugma.addEventListener("click", function () {
      tugmalar.forEach(function (boshqa) {
        boshqa.classList.toggle("active", boshqa === tugma);
      });
      kartochalarniChiqarish(tugma.dataset.toifa);
    });
  });
}

/* === Savat amallari === */
function savatgaQoshish(id, tugma) {
  const mahsulot = mahsulotniTopish(id);
  if (!mahsulot) {
    xabarniKorsatish("Mahsulot topilmadi.");
    return;
  }

  savat[id] = (savat[id] || 0) + 1;
  savatniSaqlash();
  savatHeaderiniYangilash();
  if (tugma) tugmaHolatiniKorsatish(tugma);

  xabarniKorsatish(
    mahsulot.nomi + " savatga qo‘shildi. Jami: " +
      narxniFormatlash(savatStatistikasi().jami) + " so‘m"
  );
}

function savatdanOchirish(id) {
  if (!(id in savat)) return;
  savat[id] -= 1;
  if (savat[id] <= 0) delete savat[id];
  savatniSaqlash();
  savatSahifasiniChiqarish();
  const mahsulot = mahsulotniTopish(id);
  xabarniKorsatish((mahsulot ? mahsulot.nomi : "Mahsulot") + " savatdan o‘chirildi.");
}

function savatniTozalash() {
  savat = {};
  savatniSaqlash();
  savatSahifasiniChiqarish();
  xabarniKorsatish("Savat tozalandi.");
}

/* === Savat sahifasi: bir xillar bitta qatorda, yonida ✕ === */
function savatSahifasiniChiqarish() {
  const royxat = document.getElementById("savat-royxat");
  if (!royxat) return;
  royxat.replaceChildren();

  const satrlar = Object.entries(savat).filter(function ([id, miqdor]) {
    return mahsulotniTopish(id) && miqdor > 0;
  });

  if (!satrlar.length) {
    const bosh = document.createElement("p");
    bosh.className = "savat-bosh";
    bosh.textContent = "Savat bo‘sh. Katalogdan mahsulot qo‘shing.";
    royxat.appendChild(bosh);
  } else {
    satrlar.forEach(function ([id, miqdor]) {
      const mahsulot = mahsulotniTopish(id);
      const satr = document.createElement("div");
      satr.className = "savat-satr";

      const nomi = document.createElement("span");
      nomi.className = "savat-nomi";
      nomi.textContent = mahsulot.nomi + " × " + miqdor;

      const summa = document.createElement("span");
      summa.className = "savat-summa";
      summa.textContent =
        narxniFormatlash(mahsulotNarxi(mahsulot) * miqdor) + " so‘m";

      const ochirish = document.createElement("button");
      ochirish.type = "button";
      ochirish.className = "savat-ochirish";
      ochirish.dataset.id = id;
      ochirish.textContent = "✕";
      ochirish.setAttribute("aria-label", mahsulot.nomi + "ni o‘chirish");

      satr.append(nomi, summa, ochirish);
      royxat.appendChild(satr);
    });
  }

  const hisob = savatStatistikasi();
  const yakuniy = document.getElementById("savat-yakuniy");
  if (yakuniy) yakuniy.textContent = narxniFormatlash(hisob.jami) + " so‘m";
  const miqdor = document.getElementById("savat-miqlor");
  if (miqdor) miqdor.textContent = hisob.son;
  savatHeaderiniYangilash();
}

/* === ADMIN: interfeysni kirish holatiga qarab ko'rsatish === */
function elementniKorsatish(id, kor) {
  const element = document.getElementById(id);
  if (element) element.classList.toggle("hidden", !kor);
}

function adminInterfeysiniYangilash() {
  const kirgan = adminMi();
  elementniKorsatish("admin-kirish", !kirgan);
  elementniKorsatish("admin-panel", kirgan);
  elementniKorsatish("adminQoshish", kirgan);
  elementniKorsatish("admin-chiqish", kirgan);

  const adminHavola = document.getElementById("adminLink");
  if (adminHavola) adminHavola.textContent = kirgan ? "⚙ " + adminIsmi() : "Admin kirish";

  const sarlavha = document.getElementById("admin-sarlavha");
  if (sarlavha) sarlavha.textContent = "Assalomu alaykum, " + adminIsmi() + "!";

  const sozlamaIsm = document.getElementById("sozlama-ism");
  const sozlamaLogin = document.getElementById("sozlama-login");
  const sozlamaParol = document.getElementById("sozlama-parol");
  if (sozlamaIsm) sozlamaIsm.value = adminIsmi();
  if (sozlamaLogin) sozlamaLogin.value = adminLogin();
  if (sozlamaParol) sozlamaParol.value = adminParol();

  if (kirgan) adminSatrlariniChiqarish();
}

/* === ADMIN: qo'shilgan mahsulotlar ro'yxati === */
function adminSatrlariniChiqarish() {
  const royxat = document.getElementById("admin-royxat");
  if (!royxat) return;
  royxat.replaceChildren();

  const mahsulotlarRoyxati = adminMahsulotlari();
  if (!mahsulotlarRoyxati.length) {
    const bosh = document.createElement("p");
    bosh.className = "savat-bosh";
    bosh.textContent = "Hali admin tomonidan mahsulot qo‘shilmagan.";
    royxat.appendChild(bosh);
    return;
  }

  mahsulotlarRoyxati.forEach(function (m) {
    const satr = document.createElement("div");
    satr.className = "admin-satr";

    const nomi = document.createElement("span");
    nomi.className = "admin-satr-nomi";
    nomi.textContent = m.nomi + " — " + narxniFormatlash(m.narx) + " so‘m";

    const ochirish = document.createElement("button");
    ochirish.type = "button";
    ochirish.className = "savat-ochirish";
    ochirish.dataset.id = m.id;
    ochirish.textContent = "✕";
    ochirish.setAttribute("aria-label", m.nomi + "ni o‘chirish");

    satr.append(nomi, ochirish);
    royxat.appendChild(satr);
  });
}

function adminMahsulotiniOchirish(id) {
  const yangiRoyxat = adminMahsulotlari().filter(function (m) {
    return String(m.id) !== String(id);
  });
  adminMahsulotlariSaqlash(yangiRoyxat);
  mahsulotlarniBirlestirish();
  kartochalarniChiqarish();
  savatSahifasiniChiqarish();
  savatHeaderiniYangilash();
  adminSatrlariniChiqarish();
  xabarniKorsatish("Mahsulot o‘chirildi.");
}

/* === ADMIN: yangi mahsulot qo'shish === */
function adminMahsulotiniQoshish(hodisa) {
  hodisa.preventDefault();

  const qiymat = function (id) {
    const element = document.getElementById(id);
    return element ? element.value.trim() : "";
  };
  const belgi = function (id) {
    const element = document.getElementById(id);
    return element ? element.checked : false;
  };

  const nomi = qiymat("yangi-nomi");
  const narx = Number(qiymat("yangi-narx"));

  if (!nomi || !Number.isFinite(narx) || narx <= 0) {
    xabarniKorsatish("Nomi va narxni to‘ldiring.");
    return;
  }

  let id = qiymat("yangi-id") || nomi.toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (!id) id = "mahsulot-" + Date.now();

  const borIdlar = new Set(mahsulotlar.map(function (m) { return String(m.id); }));
  if (borIdlar.has(id)) id = id + "-" + (Date.now() % 100000);

  const rang = qiymat("yangi-rang") || "#1F6FEB";
  const kafolat = qiymat("yangi-kafolat") ? Number(qiymat("yangi-kafolat")) : null;
  const chegirma = qiymat("yangi-chegirma") ? Number(qiymat("yangi-chegirma")) : 0;
  const omborda = qiymat("yangi-omborda") !== "" ? Number(qiymat("yangi-omborda")) : null;

  const yangi = {
    id: id,
    nomi: nomi,
    toifa: qiymat("yangi-toifa") || "Aksessuarlar",
    narx: narx,
    rasm: qiymat("yangi-rasm") || "📦",
    tavsif: qiymat("yangi-tavsif") || "Yangi mahsulot.",
    mashhur: belgi("yangi-mashhur"),
    rang: rang,
    izoh: qiymat("yangi-izoh"),
    brend: qiymat("yangi-brend"),
    kafolat: kafolat,
    chegirma: chegirma,
    omborda: omborda,
    yangi: belgi("yangi-yangi")
  };

  const royxat = adminMahsulotlari();
  royxat.push(yangi);
  adminMahsulotlariSaqlash(royxat);
  mahsulotlarniBirlestirish();

  kartochalarniChiqarish();
  savatSahifasiniChiqarish();
  savatHeaderiniYangilash();
  adminSatrlariniChiqarish();

  hodisa.target.reset();
  const rangElementi = document.getElementById("yangi-rang");
  if (rangElementi) rangElementi.value = "#1F6FEB";
  xabarniKorsatish(nomi + " qo‘shildi.");
}

/* === ADMIN: barcha mahsulotlarni JSON faylga eksport qilish === */
function adminEksportQilish() {
  const matn = JSON.stringify(mahsulotlar, null, 2);
  const blob = new Blob([matn], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const havola = document.createElement("a");
  havola.href = url;
  havola.download = "mahsulotlar.json";
  document.body.appendChild(havola);
  havola.click();
  havola.remove();
  setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  xabarniKorsatish("mahsulotlar.json yuklab olindi.");
}

/* === JSON'dan o'qish === */
async function mahsulotlarniYuklash() {
  try {
    const javob = await fetch(MALUMOT_FAYLI);
    if (!javob.ok) throw new Error("HTTP " + javob.status);
    const malumot = await javob.json();
    if (!Array.isArray(malumot)) throw new Error("Noto'g'ri ma'lumot formati");

    asosMahsulotlar = malumot;
    mahsulotlarniBirlestirish();

    kartochalarniChiqarish();
    savatSahifasiniChiqarish();
    savatHeaderiniYangilash();
  } catch (xato) {
    const joy =
      document.getElementById("mahsulotlar-grid") ||
      document.getElementById("katalog-grid") ||
      document.getElementById("savat-royxat");
    if (joy) {
      joy.replaceChildren();
      const xabar = document.createElement("p");
      xabar.className = "savat-bosh";
      xabar.textContent = "Mahsulotlarni yuklab bo‘lmadi. Mahalliy server orqali oching.";
      joy.appendChild(xabar);
    }
    console.error("Mahsulotlar yuklanmadi:", xato);
  }
}

/* === Sahifa tayyor bo'lganda === */
document.addEventListener("DOMContentLoaded", function () {
  mahsulotlarniBirlestirish();
  savatHeaderiniYangilash();
  toifaTugmalariniUlabChiqish();
  adminInterfeysiniYangilash();

  document.addEventListener("click", function (hodisa) {
    const savatTugmasi = hodisa.target.closest(".product-btn");
    if (savatTugmasi) {
      savatgaQoshish(savatTugmasi.dataset.id, savatTugmasi);
      return;
    }

    const savatOchirish = hodisa.target.closest(".savat-ochirish");
    if (savatOchirish) {
      if (savatOchirish.closest("#admin-royxat"))
        adminMahsulotiniOchirish(savatOchirish.dataset.id);
      else
        savatdanOchirish(savatOchirish.dataset.id);
      return;
    }

    const eksport = hodisa.target.closest("#admin-eksport");
    if (eksport) adminEksportQilish();
  });

  const tozalash = document.getElementById("savat-tozalash");
  if (tozalash) tozalash.addEventListener("click", savatniTozalash);

  const kirishFormasi = document.getElementById("admin-kirish-formasi");
  if (kirishFormasi) {
    kirishFormasi.addEventListener("submit", function (hodisa) {
      hodisa.preventDefault();
      const login = document.getElementById("admin-login").value.trim();
      const parol = document.getElementById("admin-parol").value.trim();
      const xato = document.getElementById("admin-xato");

      if (login === adminLogin() && parol === adminParol()) {
        try { localStorage.setItem(ADMIN_KALITI, "1"); } catch (e) {}
        if (xato) xato.textContent = "";
        kirishFormasi.reset();
        adminInterfeysiniYangilash();
        xabarniKorsatish(adminIsmi() + ", siz admin sifatida kirdingiz.");
      } else if (xato) {
        xato.textContent = "Login yoki parol noto‘g‘ri.";
      }
    });
  }

  const chiqish = document.getElementById("admin-chiqish");
  if (chiqish) {
    chiqish.addEventListener("click", function () {
      try { localStorage.removeItem(ADMIN_KALITI); } catch (e) {}
      adminInterfeysiniYangilash();
      xabarniKorsatish("Admin chiqdi.");
    });
  }

  const yangiForma = document.getElementById("yangi-mahsulot-formasi");
  if (yangiForma) yangiForma.addEventListener("submit", adminMahsulotiniQoshish);

  const sozlamaFormasi = document.getElementById("admin-sozlamalar-formasi");
  if (sozlamaFormasi) {
    sozlamaFormasi.addEventListener("submit", function (hodisa) {
      hodisa.preventDefault();
      const login = document.getElementById("sozlama-login").value.trim();
      const parol = document.getElementById("sozlama-parol").value.trim();
      const ism = document.getElementById("sozlama-ism").value.trim();

      if (!login || !parol) {
        xabarniKorsatish("Login va parol bo‘sh bo‘lmasligi kerak.");
        return;
      }

      adminSozlamalariniSaqlash(login, parol, ism || ADMIN_ISM_SUZMA);
      adminInterfeysiniYangilash();
      xabarniKorsatish("Admin ma’lumotlari saqlandi.");
    });
  }

  mahsulotlarniYuklash();
});
