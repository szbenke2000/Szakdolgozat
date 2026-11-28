const ujHordoSzint = document.getElementById("ujHordoSzint");
const penzSzorzoSzint = document.getElementById("penzSzorzoSzint");
let ujHordo = 0;
const ujHordoGomb = document.getElementById("ujHordoGomb");
const penzSzorzoGomb = document.getElementById("penzSzorzoGomb");


function szintNoveles(melyikGomb,melyikSzint,maxLvl) {
  let aktualisSzint = 0;
  melyikGomb.addEventListener("click", function() {
    aktualisSzint++;
    if (aktualisSzint <= maxLvl) {
      melyikSzint.innerHTML = `(LVL. ${aktualisSzint})`;
    }
    if (melyikGomb === ujHordoGomb) {
      ujHordo++;
    }
  })
}
szintNoveles(ujHordoGomb, ujHordoSzint,maxHordoSzam);
szintNoveles(penzSzorzoGomb, penzSzorzoSzint, 3)
