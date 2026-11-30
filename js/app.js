/* Lógica de la presentación. Los textos viven en datos-ciudades.js */
const $ = s => document.querySelector(s);
const ORDER = ["intro", "map", "compare", "conclusion"];
let cur = "intro", timer = null;

/* ---------- Navegación entre fases ---------- */
function go(id) {
  clearTimeout(timer); closePanel(); cur = id;
  document.querySelectorAll(".screen").forEach(s => s.classList.toggle("on", s.id === id));
  $("#nav").hidden = !ORDER.slice(1).includes(id);
  $("#dots").innerHTML = ORDER.slice(1).map(n => `<i class="${n === id ? "a" : ""}"></i>`).join("");
  $("#prev").style.visibility = id === "map" ? "hidden" : "visible";
  $("#next").style.visibility = id === "conclusion" ? "hidden" : "visible";
  if (id === "video") playVideo();
}
const step = d => { const i = ORDER.indexOf(cur) + d; if (ORDER[i] && cur !== "video") go(ORDER[i]); };

function playVideo() {
  const v = $("#vid"), fb = $("#fallback");
  const done = () => { v.pause(); go("map"); };
  fb.classList.remove("show"); v.onended = done;
  const fallback = () => { fb.classList.add("show"); clearTimeout(timer); timer = setTimeout(done, 4500); };
  v.onerror = fallback;
  v.currentTime = 0;
  const p = v.play(); if (p) p.catch(fallback);
}

/* ---------- Portada ---------- */
$("#t-title").textContent = DATA.project.title;
$("#t-intro").textContent = DATA.project.intro;

/* ---------- Mapamundi SVG (continentes estilizados) ---------- */
const LAND = [
  "33,67 111,56 236,50 278,75 333,97 347,119 306,133 289,153 275,181 250,170 231,178 208,189 250,208 278,225 245,200 195,175 160,140 130,110 70,95",
  "278,225 333,222 403,264 389,306 339,356 311,403 292,375 300,306 275,264",
  "330,60 400,35 420,50 380,85 345,80",
  "472,150 475,131 500,111 514,83 569,53 722,39 889,47 1000,67 944,83 894,111 861,153 839,167 806,194 792,222 778,242 750,189 717,228 700,194 658,181 639,214 597,167 578,150 528,128 500,140",
  "453,208 486,153 528,147 589,164 619,217 642,219 611,292 592,325 556,347 533,297 525,236 478,236",
  "817,311 861,283 894,281 925,325 906,358 861,339 819,344",
  "975,375 990,350 996,356 985,372", "990,382 1010,372 1000,395", "490,100 500,95 502,112 492,114"
];
const BOOK = "M-16 -11h13q3 0 3 3v19q-3-3-6-3h-10zM16 -11h-13q-3 0-3 3v19q3-3 6-3h10z";
$("#world").innerHTML =
  LAND.map(p => `<polygon class="land" points="${p}"/>`).join("") +
  Object.entries(DATA.cities).map(([k, c]) => {
    const x = (c.lonlat[0] + 180) / 360 * 1000, y = (90 - c.lonlat[1]) / 180 * 500;
    const left = x > 900;
    return `<g class="book" data-city="${k}" tabindex="0" role="button" aria-label="Open ${c.name}" transform="translate(${x},${y})" style="--c:${c.color}">
      <circle class="ring" r="16"/><circle class="ring r2" r="16"/>
      <g class="bk"><path d="${BOOK}"/></g>
      <text x="${left ? -26 : 26}" y="5" text-anchor="${left ? "end" : "start"}">${c.name}</text></g>`;
  }).join("");
document.querySelectorAll(".book").forEach(b => {
  b.onclick = () => openCity(b.dataset.city);
  b.onkeydown = e => (e.key === "Enter" || e.key === " ") && openCity(b.dataset.city);
});

/* ---------- Panel gigante de ciudad ---------- */
function openCity(k) {
  const c = DATA.cities[k], p = $("#panel");
  p.style.setProperty("--c", c.color);
  p.innerHTML = `<button class="close" aria-label="Close">✕</button>
    <header><h2>${c.name}</h2><p>${c.country} · ${c.tagline}</p></header>
    <ul class="basics">${c.basics.map(b => `<li><b>${b[0]}</b>${b[1]}</li>`).join("")}</ul>
    <div class="cats">${c.cats.map(t => `<article><h3><span>${t[0]}</span>${t[1]}</h3><ul>${t[2].map(x => `<li>${x}</li>`).join("")}</ul></article>`).join("")}</div>`;
  p.classList.add("open"); p.scrollTop = 0;
  p.querySelector(".close").onclick = closePanel;
}
function closePanel() { $("#panel").classList.remove("open"); }

/* ---------- Comparativa ---------- */
const O = DATA.cities.oxford, W = DATA.cities.wellington;
$("#compare").innerHTML = `<div class="wrap"><h2 class="h">Compare & Contrast</h2>
  <div class="vs head"><b style="color:${O.color}">${O.name}</b><span></span><b style="color:${W.color}">${W.name}</b></div>
  ${DATA.compare.map(r => `<div class="vs row">
    <div class="${r.win === "o" ? "win o" : ""}">${r.o}</div>
    <div class="mid"><strong>${r.cat}</strong><em>${r.win === "=" ? "Draw" : (r.win === "o" ? O.name : W.name) + " wins"}</em></div>
    <div class="${r.win === "w" ? "win w" : ""}">${r.w}</div>
    <p class="mean">${r.meaning}</p></div>`).join("")}</div>`;

/* ---------- Conclusión (totales calculados automáticamente) ---------- */
const sc = (n, w) => n / 5 * w, tot = k => DATA.criteria.reduce((a, c) => a + sc(c[k], c.weight), 0);
const to = tot("o"), tw = tot("w"), K = DATA.conclusion;
$("#conclusion").innerHTML = `<div class="wrap"><h2 class="h">Final Recommendation</h2>
  <table class="matrix"><tr><th>Criterion</th><th>Weight</th><th style="color:${O.color}">Oxford</th><th style="color:${W.color}">Wellington</th></tr>
  ${DATA.criteria.map(c => `<tr><td>${c.name}</td><td>${c.weight}%</td><td>${c.o}/5 <small>(${sc(c.o, c.weight).toFixed(1)})</small></td><td>${c.w}/5 <small>(${sc(c.w, c.weight).toFixed(1)})</small></td></tr>`).join("")}
  <tr class="total"><td>Weighted total</td><td>100%</td><td>${to.toFixed(1)} / 100</td><td>${tw.toFixed(1)} / 100</td></tr></table>
  <div class="verdict"><h3>${K.verdict}</h3><p>${K.reason}</p></div>
  <div class="tips"><p>${K.drawback}</p><p>${K.practical}</p><p>${K.intercultural}</p></div></div>`;

/* ---------- Controles (botones y teclado) ---------- */
const fs = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
$("#start").onclick = () => go("video");
$("#skip").onclick = () => go("map");
$("#fs").onclick = fs;
$("#next").onclick = () => step(1);
$("#prev").onclick = () => step(-1);
document.addEventListener("keydown", e => {
  const k = e.key;
  if (k === "ArrowRight" || k === "PageDown") cur === "intro" ? go("video") : step(1);
  else if (k === "ArrowLeft" || k === "PageUp") $("#panel").classList.contains("open") ? closePanel() : step(-1);
  else if (k === "Escape") closePanel();
  else if (k === "f" || k === "F") fs();
  else if (cur === "map" && k.toLowerCase() === "o") openCity("oxford");
  else if (cur === "map" && k.toLowerCase() === "w") openCity("wellington");
  else if (k === " " && cur === "video") go("map");
});
go("intro");
