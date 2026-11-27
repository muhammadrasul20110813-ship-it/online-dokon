/* === Savat holati o'zgaruvchilari === */
let savatSoni = 0;
let jami = 0;
let xabarTaymeri = null;

/* === Narxni bo'shliqlar bilan chiroyli formatlash === */
function narxniFormatlash(summa) {
  return String(summa).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

/* === 12 oylik bo'lib to'lash narxini hisoblash === */
function oylikTolovniHisoblash(narx) {
  return Math.round(narx / 12);
}

/* === Har bir kartochkada bo'lib to'lash matnini chiqarish === */
function bolibTolashniChiqarish() {
  const kartochkalar = document.querySelectorAll(".product-card");

  kartochkalar.forEach(function (kartochka) {
    const tugma = kartochka.querySelector(".product-btn");
    const nasiyaElementi = kartochka.querySelector(".product-nasiya");

    if (tugma && nasiyaElementi) {
      const mahsulotNarxi = Number(tugma.dataset.narx) || 0;
      const oylikSumma = oylikTolovniHisoblash(mahsulotNarxi);
      nasiyaElementi.textContent =
        "12 oyga: oyiga " + narxniFormatlash(oylikSumma) + " so\u2018m";
    }
  });
}

/* === Pastki xabar qutisini topish yoki yaratish === */
function xabarQutisiniOlish() {
  let xabarElementi = document.getElementById("savat-xabar");

  if (!xabarElementi) {
    xabarElementi = document.createElement("div");
    xabarElementi.id = "savat-xabar";
    xabarElementi.className = "savat-xabar";
    document.body.appendChild(xabarElementi);
  }

  return xabarElementi;
}

/* === Pastda 2 soniyaga xabar chiqarish === */
function xabarniKorsatish(matn) {
  const xabarElementi = xabarQutisiniOlish();
  xabarElementi.textContent = matn;
  xabarElementi.classList.add("korsatish");

  if (xabarTaymeri) {
    clearTimeout(xabarTaymeri);
  }

  xabarTaymeri = setTimeout(function () {
    xabarElementi.classList.remove("korsatish");
  }, 2000);
}

/* === Tugmada 1 soniya "Qo'shildi" holatini ko'rsatish === */
function tugmaHolatiniKorsatish(tugma) {
  tugma.textContent = "\u2713 Qo\u2018shildi";
  tugma.classList.add("qoshildi");

  if (tugma.tugmaTaymeri) {
    clearTimeout(tugma.tugmaTaymeri);
  }

  tugma.tugmaTaymeri = setTimeout(function () {
    tugma.textContent = "Savatga";
    tugma.classList.remove("qoshildi");
  }, 1000);
}

/* === Headerdagi savat soni va jami summani yangilash === */
function savatHeaderiniYangilash() {
  const savatSoniElementi = document.getElementById("savat-soni");
  const savatJamiElementi = document.getElementById("savat-jami");

  if (savatSoniElementi) {
    savatSoniElementi.textContent = savatSoni;
  }

  if (savatJamiElementi) {
    savatJamiElementi.textContent = narxniFormatlash(jami);
  }
}

/* === Mahsulotni savatga qo'shish === */
function savatgaQoshish(tugma) {
  const mahsulotNomi = tugma.dataset.nomi || "Mahsulot";
  const mahsulotNarxi = Number(tugma.dataset.narx) || 0;

  savatSoni += 1;
  jami += mahsulotNarxi;

  savatHeaderiniYangilash();
  tugmaHolatiniKorsatish(tugma);

  const xabarMatni =
    mahsulotNomi +
    " savatga qo\u2018shildi. Jami: " +
    narxniFormatlash(jami) +
    " so\u2018m";

  xabarniKorsatish(xabarMatni);
  console.log("Savatdagi mahsulotlar soni:", savatSoni, "| Jami summa:", jami);
}

/* === Barcha Savatga tugmalariga hodisa ulash === */
function tugmalarniUlabChiqish() {
  const savatTugmalari = document.querySelectorAll(".product-btn");

  savatTugmalari.forEach(function (tugma) {
    tugma.addEventListener("click", function () {
      savatgaQoshish(tugma);
    });
  });
}

/* === Sahifa yuklanganda ishga tushirish === */
bolibTolashniChiqarish();
tugmalarniUlabChiqish();
