const ujHordoSzint = document.getElementById("ujHordoSzint");
const penzSzorzoSzint = document.getElementById("penzSzorzoSzint");
const ujHordoAr = document.getElementById("ujHordoAr");
const ujPenzSzorzoAr = document.getElementById("ujPenzSzorzoAr");
let ujHordo = 0;

const ujHordoGomb = document.getElementById("ujHordoGomb");
const penzSzorzoGomb = document.getElementById("penzSzorzoGomb");


function hordoSzintNoveles(maxLvl) {
  let aktualisSzint = 0;
  let hordoArElso = 10;
  arUpdate(ujHordoAr, hordoArElso);
  ujHordoGomb.addEventListener("click", function() {
    if (penzErtek >= hordoArElso && aktualisSzint < maxHordoSzam) {
      penzLevonas(hordoArElso);
      aktualisSzint++;
      if (aktualisSzint <= maxLvl) {
        ujHordoSzint.innerHTML = `(LVL. ${aktualisSzint})`;
      }
      ujHordo++;
      hordoArElso = Math.floor(hordoArElso*2.5);
      arUpdate(ujHordoAr, hordoArElso);
    }
  })
}
function penzSzintNoveles(maxLvl) {
  let aktualisSzint = 0;
  let penzSzorzoArElso = 10;
  penzSzorzoGomb.addEventListener("click", function() {
    if (penzErtek >= penzSzorzoArElso && aktualisSzint <= maxLvl) {
      penzLevonas(penzSzorzoArElso)
      aktualisSzint++;
      if (aktualisSzint <= maxLvl) {
        penzSzorzoSzint.innerHTML = `(LVL. ${aktualisSzint})`;
      }
      penzSzorzat = penzSzorzat*2;
      penzSzorzoArElso = Math.floor(penzSzorzoArElso*1.4);
      arUpdate(ujPenzSzorzoAr, penzSzorzoArElso)
    }
  })
}
function arUpdate(melyikArUpdate,ar) {
  melyikArUpdate.innerHTML = `${ar} $`;
}
penzSzintNoveles(maxPenzSzorzo);
hordoSzintNoveles(maxHordoSzam);

