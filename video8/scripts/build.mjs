// Genera index.html del vídeo 8 (xarampió). node scripts/build.mjs
import fs from "fs";
import { cast } from "./people.mjs";
import * as A from "./art.mjs";

const DUR = 150.44;
const T = []; // instruccions de la línia de temps (JS)
const J = (s) => T.push(s);

// ---------- utilitats ----------
const place = (x, y, s, inner, extra = "") => `<g transform="translate(${x} ${y}) scale(${s})" ${extra}>${inner}</g>`;
const popG = (id, x, y, inner, s0 = 0.001) => `<g transform="translate(${x} ${y})"><g id="${id}" transform="scale(${s0})">${inner}</g></g>`;
const svg = (inner) => `<svg width="1920" height="1080" viewBox="0 0 1920 1080" xmlns="http://www.w3.org/2000/svg" style="position:absolute;left:0;top:0;overflow:visible">${inner}</svg>`;
const scene = (id, inner, under = "") => `<div class="sc" id="${id}">${under}<div class="cam" id="${id}-cam">${svg(inner)}</div></div>`;

// bafarada: x,y (cantonada), w amplada, tail = x del punt de la cua (en coordenades de pantalla), ty = y punta
const BUBS = [];
function bubble(id, x, y, w, text, tailX, tailY) {
  BUBS.push({ id, x, y, w, text, tailX, tailY });
}
function bubbleHTML(b) {
  return `<div class="bub" id="${b.id}" style="left:${b.x}px;top:${b.y}px;width:${b.w}px" data-tx="${b.tailX}" data-ty="${b.tailY}"><div class="btxt">${b.text}</div></div>`;
}

// partícules seguint una polilínia
function along(pts, n = 8) {
  const seg = [];
  let L = 0;
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
  const out = [];
  for (let k = 0; k <= n; k++) {
    let d = (k / n) * L, i = 0;
    while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; }
    const u = Math.min(1, d / seg[i]);
    out.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]);
  }
  return out;
}

const HTML = [];

// =====================================================================
// ESCENA A · Institut (0 – 18.9)
// =====================================================================
{
  const kid1 = cast("mare", { id: "bgk1", top: "#F472B6", topD: "#DB2777", hair: "#1F2937", earrings: false, pants: "#475569" });
  const kid2 = cast("pau", { id: "bgk2", top: "#22C55E", topD: "#15803D", hair: "#D4A017", hairStyle: "short", pants: "#334155" });
  const S = 0.82, Y = 1010 - 654 * S;
  let s = A.DEFS + A.school();
  s += place(840, 640 - 654 * 0.24, 0.24, kid1) + place(1085, 640 - 654 * 0.22, 0.22, kid2);
  s += `<rect width="1920" height="1080" fill="#F2E6CE" opacity=".18"/>`;
  s += place(700, Y, S, cast("amic", { id: "amicA" }));
  s += place(1240, Y, S, cast("pau", { id: "pauA" }));
  // núvol de gotícules (surt de la boca de l'amic)
  let cl = "";
  const R = A.rnd(12);
  for (let i = 0; i < 26; i++) {
    const r = 5 + R() * 11;
    cl += `<g transform="translate(${700 + 30} ${Y - 60 * S})"><g class="dropA" opacity="0"><circle r="${r.toFixed(1)}" fill="#9BD3F5" opacity=".55"/><circle r="${(r * 0.45).toFixed(1)}" fill="#A855F7" opacity=".8"/><circle cx="${-r * 0.35}" cy="${-r * 0.35}" r="${(r * 0.25).toFixed(1)}" fill="#fff" opacity=".8"/></g></g>`;
  }
  s += `<g id="cloudA">${cl}</g>`;
  s += popG("sparkA", 1380, 250, `<path d="M0 -40 L10 -10 L40 0 L10 10 L0 40 L-10 10 L-40 0 L-10 -10Z" fill="#FDE047"/><path d="M60 30 l5 -15 l5 15 l15 5 l-15 5 l-5 15 l-5 -15 l-15 -5z" fill="#FDE047"/>`);
  s += popG("puffA", 790, 400, `<path d="M0 0 q20 -10 40 0 M6 20 q20 -6 44 6 M0 -24 q18 -10 36 -4" stroke="#94A3B8" stroke-width="6" fill="none" stroke-linecap="round"/>`);
  HTML.push(scene("scA", s));

  J(`gsap.set("#scA",{opacity:1});`);
  J(`gsap.set(".amicA-iris",{x:6}); gsap.set(".pauA-iris",{x:-6}); gsap.set(".bgk1-iris",{x:5}); gsap.set(".bgk2-iris",{x:-5});`);
  // tos de l'amic
  J(`cough("amicA",3.45,0.9,"puffA");`);
  // en Pau, perfecte: saluda
  J(`rot("#pauA-armR",4.7,.4,-122); rot("#pauA-foreR",4.7,.4,-46);
     for(let i=0;i<3;i++){ rot("#pauA-foreR",5.15+i*.5,.25,-20,"sine.inOut"); rot("#pauA-foreR",5.4+i*.5,.25,-46,"sine.inOut"); }
     rot("#pauA-armR",6.7,.45,-10); rot("#pauA-foreR",6.7,.45,6); pop("sparkA",4.8,1); tl.to("#sparkA",{scale:.001,svgOrigin:"0 0",duration:.3},6.6);`);
  // diàleg (silenci 7.04–14.47)
  bubble("bA1", 90, 40, 640, "<i>Cof, cof…</i> Perdona, porto uns dies fatal.", 640, 268);
  bubble("bA2", 1080, 40, 690, "Tranquil! Jo estic com una rosa. Demà futbol?", 1220, 268);
  J(`cough("amicA",7.1,0.6,"puffA"); bub("bA1",7.55,10.75); talk("amicA",7.7,10.1);
     bub("bA2",10.85,14.45); talk("pauA",11.0,13.4); tl.to("#pauA-headP",{rotation:-4,svgOrigin:"0 0",duration:.3,yoyo:true,repeat:3},12.0);`);
  // contagi: tos forta, núvol cap a en Pau, zoom
  J(`cam("scA-cam",14.6,4.1,975,420,2.0,"power1.inOut"); cough("amicA",15.25,1.0,"puffA");`);
  J(`$$("#cloudA .dropA").forEach((d,i)=>{ const a=(i*37)%100/100, b=(i*53)%100/100;
       tl.set(d,{opacity:1},15.45+i*.03);
       tl.to(d,{x:330+a*240, y:-40+b*90-60*a, duration:2.2+b*.8, ease:"power2.out"},15.45+i*.03); });`);
  J(`chip("kXar",17.2,20.2);`);
  blinks("amicA", [1.2, 5.6, 12.2]);
  blinks("pauA", [2.3, 8.4, 9.9, 14.0]);
  blinks("bgk1", [1.5, 6.0, 11.5]);
  blinks("bgk2", [3.0, 9.0]);
}

// =====================================================================
// ESCENA B · Gotícules a l'aire (18.6 – 27.8)
// =====================================================================
{
  let s = A.DEFS + `<rect width="1920" height="1080" fill="url(#gNight)"/>`;
  const R = A.rnd(33);
  for (let i = 0; i < 40; i++) s += `<circle cx="${(R() * 1920).toFixed(0)}" cy="${(R() * 1080).toFixed(0)}" r="${(4 + R() * 26).toFixed(0)}" fill="#93C5FD" opacity="${(0.05 + R() * 0.12).toFixed(2)}"/>`;
  const drops = [[260, 300, 90, 2], [520, 760, 120, 3], [820, 260, 70, 1], [1100, 540, 170, 5], [1480, 260, 100, 2], [1600, 800, 130, 3], [330, 980, 60, 1], [1820, 520, 60, 1], [900, 900, 80, 2]];
  drops.forEach(([x, y, r, n], i) => { s += `<g transform="translate(${x} ${y})"><g class="drB" data-i="${i}">${A.droplet(r, n, 50 + i)}</g></g>`; });
  // línies de vent
  let w = "";
  for (let i = 0; i < 6; i++) w += `<path class="windB" d="M-400 ${180 + i * 150} q200 -60 400 0 t400 0" stroke="#E0F2FE" stroke-width="6" fill="none" stroke-linecap="round" opacity="0"/>`;
  s += w;
  HTML.push(scene("scB", s));
  J(`show("scB",18.55,0.6); hide("scA",19.3,0.05);`);
  J(`$$("#scB .drB").forEach((d,i)=>{ tl.to(d,{x:120+((i*41)%60), y:((i*29)%40)-20, duration:9, ease:"none"},18.6); });
     $$("#scB .drB .spk").forEach((g,i)=>{ tl.to(g,{rotation:(i%2?40:-40),svgOrigin:"0 0",duration:9,ease:"none"},18.6); });
     $$("#scB .windB").forEach((p,i)=>{ tl.set(p,{opacity:.55},22.3+i*.12); tl.to(p,{x:2400,duration:1.6,ease:"power1.in"},22.3+i*.12); tl.set(p,{opacity:0},23.95+i*.12); });`);
  J(`cam("scB-cam",23.9,2.2,1100,540,2.6);`);
}

// =====================================================================
// ESCENA C · En Pau inhala (27.4 – 33.2): perfil amb vies respiratòries
// =====================================================================
const AIR = [[260, 452], [560, 452], [640, 448], [760, 440], [850, 470], [880, 560], [890, 680], [895, 820], [900, 930], [960, 1010], [1040, 1080]];
{
  let s = A.DEFS + `<rect width="1920" height="1080" fill="#DCEBF5"/><circle cx="960" cy="540" r="700" fill="#E9F3FA"/>`;
  // silueta de perfil (mira a l'esquerra)
  const head = `M760 140 C880 120 1010 170 1040 300 C1060 390 1040 470 990 540 C970 580 960 620 965 700 L975 820 C1100 840 1260 880 1320 1080 H560 C590 950 700 880 800 850 L806 730 C760 720 730 700 700 690 C660 680 650 650 652 620 C640 610 630 596 640 582 C626 572 628 556 642 548 C630 530 640 512 652 506 L610 478 C596 468 596 452 612 444 L650 418 C640 360 640 300 660 250 C680 190 710 150 760 140Z`;
  s += `<path d="${head}" fill="#F6C9A4" stroke="#E3A47C" stroke-width="6"/>`;
  s += `<path d="M760 140 C880 120 1010 170 1040 300 C1060 390 1040 470 990 540 C1000 470 1000 380 960 320 C900 250 820 230 720 236 C690 238 670 250 660 250 C680 190 710 150 760 140Z" fill="#5A3A22"/>`;
  s += `<path d="M690 240 L700 200 L728 228 L740 186 L770 222Z" fill="#5A3A22"/>`;
  s += `<ellipse cx="900" cy="400" rx="26" ry="40" fill="#F6C9A4" stroke="#E3A47C" stroke-width="5"/>`;
  s += `<path d="M676 356 q14 -8 28 0" stroke="#2B1B17" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M670 330 q18 -12 40 -4" stroke="#5A3A22" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M648 600 q18 6 30 -2" stroke="#9B3B3B" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  // vies respiratòries (tall)
  s += `<g opacity=".95"><path d="M612 452 C660 430 740 420 800 430 C860 440 880 520 885 600 L890 840 C890 900 900 930 960 1000 M890 900 C870 950 830 990 780 1060" stroke="#C2415A" stroke-width="46" fill="none" stroke-linecap="round"/>
    <path id="airC" d="M612 452 C660 430 740 420 800 430 C860 440 880 520 885 600 L890 840 C890 900 900 930 960 1000 M890 900 C870 950 830 990 780 1060" stroke="#F9A8B8" stroke-width="32" fill="none" stroke-linecap="round"/>
    <path id="airGlow" d="M612 452 C660 430 740 420 800 430 C860 440 880 520 885 600 L890 840 C890 900 900 930 960 1000 M890 900 C870 950 830 990 780 1060" stroke="#FDE047" stroke-width="14" fill="none" stroke-linecap="round" opacity="0"/>
    <path d="M880 700 h20 M880 740 h20 M882 780 h20" stroke="#E07A9A" stroke-width="6"/></g>`;
  // partícules
  let p = "";
  for (let i = 0; i < 14; i++) p += `<g transform="translate(${AIR[0][0]} ${AIR[0][1]})"><g class="pC" opacity="0"><circle r="16" fill="#9BD3F5" opacity=".6"/><circle r="8" fill="#A855F7"/></g></g>`;
  s += p;
  HTML.push(scene("scC", s));
  J(`show("scC",27.35,0.5); hide("scB",27.9,0.05);`);
  const path = along(AIR, 20);
  for (let i = 0; i < 14; i++) {
    const t0 = 28.4 + i * 0.26, dt = 2.6 / 20;
    const kf = path.map(([x, y], k) => `{x:${(x - AIR[0][0] + ((i * 13) % 20) - 10).toFixed(0)},y:${(y - AIR[0][1] + ((i * 7) % 16) - 8).toFixed(0)},duration:${dt.toFixed(3)},ease:"none"}`).join(",");
    J(`{const d=$$("#scC .pC")[${i}]; tl.set(d,{opacity:1},${t0.toFixed(2)}); tl.to(d,{keyframes:[${kf}]},${t0.toFixed(2)}); tl.to(d,{opacity:0,duration:.3},${(t0 + 2.4).toFixed(2)});}`);
  }
  J(`tl.to("#airGlow",{opacity:.75,duration:.4,yoyo:true,repeat:3},31.5); cam("scC-cam",27.4,5.4,850,620,1.22,"sine.inOut");`);
}

// =====================================================================
// ESCENA D · Cèl·lules: el virus entra (32.8 – 44.9) + rètols
// =====================================================================
{
  let s = A.DEFS + `<rect width="1920" height="1080" fill="url(#gTissue)"/>`;
  const R = A.rnd(71);
  for (let i = 0; i < 30; i++) s += `<circle cx="${(R() * 1920).toFixed(0)}" cy="${(R() * 560).toFixed(0)}" r="${(3 + R() * 9).toFixed(0)}" fill="#F9A8D4" opacity="${(0.08 + R() * 0.15).toFixed(2)}"/>`;
  for (let i = 0; i < 6; i++) {
    const x = i * 330 - 30;
    let cil = "";
    for (let k = 0; k < 11; k++) cil += `<path d="M${x + 30 + k * 26} 600 q-8 -30 4 -62" stroke="#FBCFE8" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    s += `<g class="cilD">${cil}</g><rect x="${x}" y="590" width="320" height="560" rx="60" fill="#F4B6C8" stroke="#E07A9A" stroke-width="8"/>
      <ellipse cx="${x + 160}" cy="830" rx="70" ry="58" fill="#9D4EDD"/><ellipse cx="${x + 140}" cy="812" rx="18" ry="12" fill="#C4B5FD" opacity=".7"/>`;
    if (i === 1 || i === 3) s += `<rect id="infD${i}" x="${x}" y="590" width="320" height="560" rx="60" fill="#EF4444" opacity="0"/>`;
    if (i === 2) s += `<rect id="infD" x="${x}" y="590" width="320" height="560" rx="60" fill="#EF4444" opacity="0"/>`;
  }
  // virus que baixen
  const vs = [[790, 560, 46], [300, 300, 34], [1450, 250, 40]];
  vs.forEach(([x, y, r], i) => { s += `<g transform="translate(${x} ${y - 700})"><g id="vD${i}">${A.virus(r)}</g></g>`; });
  // propagació: virus nous que surten de la cèl·lula i infecten les veïnes
  for (let k = 0; k < 8; k++) s += `<g transform="translate(${760 + (k % 4) * 30} ${760})"><g id="vDx${k}" opacity="0">${A.virus(22)}</g></g>`;
  for (let k = 0; k < 8; k++) s += popG(`vDy${k}`, (k < 4 ? 400 : 1060) + (k % 2) * 90, 720 + (Math.floor(k / 2) % 2) * 100, A.virus(20));
  for (let k = 0; k < 6; k++) s += popG(`vDn${k}`, 700 + (k % 3) * 90, 700 + Math.floor(k / 3) * 90 + (k % 2) * 30, A.virus(20));
  HTML.push(scene("scD", s));
  J(`show("scD",32.75,0.5); hide("scC",33.3,0.05);`);
  J(`tl.to("#vD0",{y:700,duration:1.0,ease:"power2.out"},32.9); tl.to("#vD1",{y:520,x:120,duration:2.2,ease:"sine.out"},32.9); tl.to("#vD2",{y:560,x:-160,duration:2.4,ease:"sine.out"},33.0);
     tl.to("#vD0",{y:860,scale:.75,svgOrigin:"0 0",duration:.8,ease:"power2.inOut"},34.4);
     tl.to("#infD",{opacity:.45,duration:.9},35.0);
     for(let k=0;k<6;k++) pop("vDn"+k,35.2+k*.12,1);
     $$("#scD .spk").forEach((g,i)=>tl.to(g,{rotation:i%2?90:-90,svgOrigin:"0 0",duration:12,ease:"none"},32.8));
     $$("#scD .cilD").forEach((g,i)=>tl.to(g,{x:6,duration:.5,yoyo:true,repeat:23,ease:"sine.inOut"},32.8+i*.08));
     cam("scD-cam",33.0,3.4,800,700,1.35,"sine.inOut");`);
  J(`cam("scD-cam",37.0,4.0,960,600,1.0,"sine.inOut");
     for(let k=0;k<8;k++){ const tx=(k<4?-380:280)+(k%2)*60, t=37.4+k*.25;
       tl.set("#vDx"+k,{opacity:1},t);
       tl.to("#vDx"+k,{keyframes:[{x:tx*0.5,y:-260-(k%3)*30,duration:.9,ease:"power2.out"},{x:tx,y:-40+(k%3)*40,duration:1.1,ease:"power1.inOut"}]},t);
       tl.to("#vDx"+k,{opacity:0,duration:.3},t+2.0); }
     tl.to("#infD1",{opacity:.45,duration:.8},40.0); tl.to("#infD3",{opacity:.45,duration:.8},40.6);
     for(let k=0;k<8;k++) pop("vDy"+k,40.6+k*.3,1);`);
}

// =====================================================================
// ESCENA E · Incubació (44.9 – 56.9)
// =====================================================================
{
  const S = 0.8, Y = 1010 - 654 * S;
  let s = A.DEFS + A.classroom();
  const days = [1, 3, 5, 7, 9, 11];
  days.forEach((d, i) => { s += `<g transform="translate(200 210)"><g id="calE${i}" opacity="${i ? 0 : 1}">${A.calendarPage(d)}</g></g>`; });
  s += place(1300, Y, S, cast("pau", { id: "pauE" }));
  // lupa
  const lx = 1300, ly = Y + 150 * S;
  let lens = `<circle r="130" fill="#2A0A24"/><circle r="130" fill="url(#gTissue)"/>`;
  const pts = [[0, 0], [-60, -40], [55, -50], [-40, 60], [60, 50], [0, -85], [-90, 10], [90, 0], [10, 85], [-70, -80], [75, -90]];
  pts.forEach(([x, y], k) => { lens += popG(`vE${k}`, x, y, A.virus(k ? 16 : 22)); });
  lens += `<circle r="130" fill="none" stroke="#334155" stroke-width="18"/><circle r="130" fill="none" stroke="#94A3B8" stroke-width="6"/><rect x="88" y="88" width="34" height="140" rx="17" fill="#334155" transform="rotate(-45 105 105)"/>`;
  s += popG("lensE", lx + 170, ly, lens);
  HTML.push(scene("scE", s));
  J(`show("scE",44.85,0.5); hide("scD",45.4,0.05);`);
  days.forEach((d, i) => { if (i) { const t = [0, 46.3, 47.7, 49.1, 50.5, 51.9][i]; J(`tl.to("#calE${i - 1}",{y:-60,opacity:0,duration:.35},${t}); tl.fromTo("#calE${i}",{opacity:0,y:40},{opacity:1,y:0,duration:.35,immediateRender:false},${t});`); } });
  J(`pop("lensE",47.4,1); for(let k=0;k<11;k++) pop("vE"+k,47.6+k*.28,1); tl.to("#lensE",{scale:.001,svgOrigin:"0 0",duration:.35},51.6);
     chip("kInc",52.4,56.4);
     sick("pauE",53.6,1.6); tl.to("#pauE-sweat",{opacity:1,duration:.4},54.6);
     tl.to("#pauE-headP",{rotation:6,svgOrigin:"0 0",duration:1},54.0);
     rot("#pauE-armR",54.6,.6,-143); rot("#pauE-foreR",54.6,.6,-94);`);
  J(`cam("scE-cam",53.4,3.2,1300,420,1.35,"sine.inOut");`);
  blinks("pauE", [45.6, 48.3, 50.9, 53.0]);
}

// =====================================================================
// ESCENA F · Al llit (56.6 – 71.9)
// =====================================================================
{
  const bed = A.bedFront();
  const MS = 0.82, MY = 1010 - 654 * MS;
  let s = A.DEFS + A.bedroom() + bed.back;
  s += place(780, 520, 0.9, cast("pau", { id: "pauF", kind: "tshirt", top: "#7DD3FC", topD: "#38BDF8", redNose: true }));
  s += popG("dripF", 780 + 10, 520 - 80, `<path d="M0 0 Q10 20 0 28 Q-10 20 0 0Z" fill="#7DD3FC" stroke="#0284C7" stroke-width="2"/>`);
  s += `<g id="heatF" opacity="0"><circle cx="780" cy="410" r="230" fill="url(#gHeat)"/></g>`;
  s += bed.front;
  s += `<g id="mareFw" opacity="0">${place(1600, MY, MS, cast("mare", { id: "mareF" }))}</g>`;
  HTML.push(scene("scF", s));
  J(`show("scF",56.55,0.5); hide("scE",57.1,0.05);`);
  J(`sick("pauF",56.5,0.01); gsap.set(".pauF-iris",{x:4}); gsap.set(".mareF-iris",{x:-6});
     tl.to(["#pauF-lidL .lidS","#pauF-lidR .lidS"],{scaleY:.3,svgOrigin:"0 0",duration:.01},56.5);`);
  bubble("bF1", 60, 30, 760, "Mama, no em trobo gaire bé… Em fa mal el cap, tinc molta febre i no paro de tossir.", 700, 300);
  bubble("bF2", 1040, 30, 800, "Descansa, Pau. Demà, si continues així, anirem al metge.", 1560, 255);
  J(`bub("bF1",56.75,61.75); talk("pauF",57.0,60.4); cough("pauF",60.55,.6);
     tl.to("#mareFw",{opacity:1,duration:.5},61.0); tl.fromTo("#mareFw",{x:90},{x:0,duration:.6,ease:"power2.out",immediateRender:false},61.0);
     bub("bF2",61.8,65.9); talk("mareF",61.9,64.8); rot("#mareF-armL",62.3,.5,40); rot("#mareF-foreL",62.3,.5,-30);
     tl.to("#mareF-browL",{y:-6,duration:.3},62.0); tl.to("#mareF-browR",{y:-6,duration:.3},62.0);
     tl.to("#mareFw",{opacity:0,x:90,duration:.6},66.0);`);
  // símptomes
  J(`cam("scF-cam",66.2,2.2,780,420,1.4);
     tl.to("#heatF",{opacity:1,duration:.4},68.9); icon("iFeb",68.9,71.55); icon("iTos",69.35,71.55); cough("pauF",69.4,.6);
     icon("iNas",69.85,71.55); pop("dripF",69.9,1); tl.to("#dripF",{y:22,duration:1.2,ease:"power1.in"},70.1);
     icon("iConj",70.65,71.55); tl.to(["#pauF-redL","#pauF-redR"],{opacity:.6,duration:.5},70.7);`);
  blinks("pauF", [58.9, 63.0, 66.8, 68.2]);
  blinks("mareF", [63.4, 65.2]);
}

// =====================================================================
// ESCENA G · Mirall i taques de Koplik (71.7 – 85.0)
// =====================================================================
{
  let s = A.DEFS + A.bathroom() + `<clipPath id="clipMir"><rect x="560" y="80" width="800" height="760" rx="30"/></clipPath>`;
  s += `<g clip-path="url(#clipMir)">${A.mirrorBack()}<g id="pauGw">${place(960, 760, 1.25, cast("pau", { id: "pauG", kind: "tshirt", top: "#7DD3FC", topD: "#38BDF8", redNose: true, pose: "bust" }))}</g></g>`;
  s += A.mirrorFrame();
  HTML.push(scene("scG", s));
  let m = A.DEFS + A.mucosa() + A.kopliks();
  HTML.push(scene("scG2", m));
  J(`show("scG",71.65,0.5); hide("scF",72.2,0.05);
     sick("pauG",71.6,0.01); tl.to(["#pauG-redL","#pauG-redR"],{opacity:.5,duration:.01},71.6);
     tl.to("#pauGw",{scale:1.06,svgOrigin:"960 600",duration:1.2,ease:"sine.inOut"},72.7);
     tl.set("#pauG-mouthC",{opacity:0},73.8); tl.to("#pauG-mouthO",{scaleY:1.5,scaleX:1.15,svgOrigin:"0 0",duration:.4},73.8);
     tl.to(["#pauG-browL","#pauG-browR"],{y:-8,duration:.3},73.8);
     cam("scG-cam",75.6,1.5,960,640,3.4,"power2.in");
     show("scG2",76.8,0.45);
     tl.to("#scG2 .kop",{opacity:1,duration:.25,stagger:.04},77.2);
     cam("scG2-cam",76.8,3.4,960,540,1.15,"sine.inOut");
     chip("kKop",77.4,80.2);
     hide("scG2",80.2,0.45); tl.set("#scG-cam",{x:0,y:0,scale:1},80.1);
     tl.to("#pauG-mouthO",{scaleY:.001,scaleX:1,svgOrigin:"0 0",duration:.2},80.1); tl.set("#pauG-mouthC",{opacity:1},80.3);
     tl.to("#pauG-browL",{y:-2,rotation:-10,svgOrigin:"-34 -162",duration:.3},80.4);`);
  bubble("bG1", 1130, 70, 640, "Què són aquests puntets blancs?", 1150, 330);
  J(`bub("bG1",80.6,84.75); talk("pauG",80.75,82.7); tl.to("#pauG-headP",{rotation:-5,svgOrigin:"0 0",duration:.5},81.0);`);
  blinks("pauG", [72.4, 75.0, 83.3]);
}

// =====================================================================
// ESCENA H · Erupció i la mare (84.8 – 101.4)
// =====================================================================
{
  const S = 0.82, Y = 1010 - 654 * S;
  const bed = A.bedFront();
  let s = A.DEFS + A.bedroom();
  s += `<g transform="translate(-380 60) scale(.9)">${bed.back}${bed.front}</g>`;
  s += place(900, Y, S, cast("pau", { id: "pauH", kind: "tshirt", top: "#7DD3FC", topD: "#38BDF8", shortSleeve: true, pants: "#334E8C", redNose: true }));
  s += `<g id="mareHw" opacity="0">${place(1500, Y, S, cast("mare", { id: "mareH" }))}</g>`;
  HTML.push(scene("scH", s));
  J(`show("scH",84.8,0.5); hide("scG",85.35,0.05); sick("pauH",84.7,0.01); tl.to(["#pauH-redL","#pauH-redR"],{opacity:.45,duration:.01},84.7);
     tl.set("#scH-cam",{x:960-900*2.1,y:540-(${Y} - 125*${S})*2.1,scale:2.1},84.7);
     chip("kErup",86.0,89.6);
     spotsIn("#pauH-faceSpots .spot",86.4,2.3);
     cam("scH-cam",88.9,1.5,960,560,1.0,"power2.inOut");
     spotsIn("#pauH-bodySpots .spot, #pauH .pauH-armSpots .spot",89.1,1.4);`);
  bubble("bH1", 90, 30, 700, "Mama, ara també m'han sortit taques per tot el cos!", 820, 262);
  bubble("bH2", 1080, 30, 760, "Això ja no sembla un simple refredat. Anem al metge.", 1460, 262);
  J(`tl.to("#mareHw",{opacity:1,duration:.5},90.7); tl.fromTo("#mareHw",{x:120},{x:0,duration:.7,ease:"power2.out",immediateRender:false},90.7);
     gsap.set(".mareH-iris",{x:-6}); tl.to(".pauH-iris",{x:5,duration:.3},90.9);
     rot("#pauH-armL",91.0,.5,70); rot("#pauH-foreL",91.0,.5,-60); rot("#pauH-armR",91.0,.5,-70); rot("#pauH-foreR",91.0,.5,60);
     bub("bH1",91.05,95.0); talk("pauH",91.2,94.2);
     rot("#pauH-armL",95.3,.5,10); rot("#pauH-foreL",95.3,.5,-6); rot("#pauH-armR",95.3,.5,-10); rot("#pauH-foreR",95.3,.5,6);
     tl.to(["#mareH-browL","#mareH-browR"],{y:-7,duration:.3},94.6);
     bub("bH2",95.15,99.45); talk("mareH",95.3,98.3); rot("#mareH-armL",95.6,.5,35); rot("#mareH-foreL",95.6,.5,-20);`);

  blinks("pauH", [87.9, 92.6, 96.5, 98.4]);
  blinks("mareH", [93.0, 97.6]);
}

// =====================================================================
// ESCENA J · Consulta (101.2 – 124.4)
// =====================================================================
{
  const S = 0.78, Ys = 1010 - 576 * S;
  let s = A.DEFS + A.consult();
  s += A.chair(380, 800) + A.chair(700, 800);
  s += place(380, Ys, S, cast("mare", { id: "mareJ", pose: "sit" }));
  s += place(700, Ys, S, cast("pau", { id: "pauJ", pose: "sit", redNose: true }));
  s += place(1300, 430, 0.85, cast("metge", { id: "metgeJ", pose: "bust" }));
  s += A.desk() + A.monitorSmall();
  s += popG("monVir", 1680, 498, `<rect x="-164" y="-102" width="328" height="204" fill="#F1F5F9"/>${A.virus(56)}`, 1);
  s += `<rect id="monOff" x="1516" y="396" width="328" height="204" rx="8" fill="#0F172A"/>`;
  HTML.push(scene("scJ", s));
  J(`show("scJ",99.5,0.6); hide("scH",100.2,0.05); sick("pauJ",99.4,0.01);
     tl.set("#scJ-cam",{x:960-900*1.18,y:540-560*1.18,scale:1.18},99.4); cam("scJ-cam",99.5,2.2,960,540,1.0,"sine.inOut");
     gsap.set(".pauJ-iris",{x:6}); gsap.set(".mareJ-iris",{x:6}); gsap.set(".metgeJ-iris",{x:-6});`);
  bubble("bJ1", 1130, 24, 700, "Bon dia, Pau. Explica'm, quan van començar els símptomes?", 1300, 215);
  bubble("bJ2", 300, 24, 960, "Pel que m'expliques i pels símptomes que presentes, sospitem que podria ser xarampió. Cal fer les proves corresponents per confirmar-ho.", 1235, 300);
  J(`bub("bJ1",101.6,105.4); talk("metgeJ",101.75,104.2);
     talk("pauJ",104.65,107.9); talk("pauJ",108.6,113.0); rot("#pauJ-armR",105.0,.5,-45); rot("#pauJ-foreR",105.0,.5,-50); rot("#pauJ-armR",112.9,.5,-10); rot("#pauJ-foreR",112.9,.5,6);
     strip(105.7,106.4,107.3,110.5,112.4,113.15);
     bub("bJ2",113.4,123.9); talk("metgeJ",113.55,117.6); talk("metgeJ",118.2,121.4);
     tl.to("#metgeJ-headP",{rotation:3,svgOrigin:"0 0",duration:.4,yoyo:true,repeat:3},119.0);
     tl.to("#monOff",{opacity:0,duration:.3},121.8); tl.to(".metgeJ-iris",{x:7,duration:.3},122.0);
     cam("scJ-cam",123.0,1.3,1680,498,5.2,"power2.in");`);
  blinks("metgeJ", [103.0, 106.8, 110.2, 116.0, 120.4]);
  blinks("pauJ", [102.4, 108.2, 114.8, 119.0, 122.6]);
  blinks("mareJ", [103.6, 109.4, 115.5, 121.0]);
}

// =====================================================================
// ESCENA K · Ordinador: el virus (123.9 – 133.2)
// =====================================================================
{
  let s = A.DEFS + `<rect width="1920" height="1080" fill="#1E293B"/><rect x="40" y="36" width="1840" height="1008" rx="22" fill="#F1F5F9"/>
    <rect x="40" y="36" width="1840" height="64" rx="22" fill="#E2E8F0"/><rect x="40" y="70" width="1840" height="30" fill="#E2E8F0"/>
    <circle cx="86" cy="68" r="11" fill="#F87171"/><circle cx="122" cy="68" r="11" fill="#FBBF24"/><circle cx="158" cy="68" r="11" fill="#34D399"/>`;
  s += `<g transform="translate(620 570)"><g id="bigV" transform="scale(.6)">${A.virus(210)}</g></g>`;
  const cp = [[-330, -260], [-60, -330], [250, -260], [330, 20], [250, 300], [-20, 360], [-300, 290], [-380, 30]];
  cp.forEach(([x, y], k) => { s += popG(`cV${k}`, 620 + x, 570 + y, A.virus(48)); });
  // silueta
  let b = `<path d="${A.BODY}" fill="#CBD5E1" stroke="#94A3B8" stroke-width="6"/>
    <ellipse cx="-42" cy="-90" rx="36" ry="64" fill="#F9A8B8"/><ellipse cx="42" cy="-90" rx="36" ry="64" fill="#F9A8B8"/>
    <path id="kAir" d="M-30 -300 L0 -250 L0 -150 M0 -150 L-36 -110 M0 -150 L36 -110" stroke="#EF4444" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="320" stroke-dashoffset="320"/>`;
  const R = A.rnd(91);
  let dots = "";
  const dp = [];
  while (dp.length < 46) {
    const x = (R() - 0.5) * 300, y = -360 + R() * 740;
    const inside = (Math.abs(x) < 60 && y < -230) || (Math.abs(x) < 120 && y > -190 && y < 60) || (Math.abs(x) > 120 && Math.abs(x) < 165 && y > -150 && y < 100) || (Math.abs(x) > 20 && Math.abs(x) < 110 && y > 60 && y < 360);
    if (inside) dp.push([x, y]);
  }
  dp.sort((a, c) => Math.hypot(a[0], a[1] + 90) - Math.hypot(c[0], c[1] + 90));
  dp.forEach(([x, y]) => { dots += `<circle class="kDot" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="11" fill="#A855F7" stroke="#F0ABFC" stroke-width="3" opacity="0"/>`; });
  b += dots;
  s += `<g id="silK" opacity="0" transform="translate(1420 560) scale(1.12)">${b}</g>`;
  HTML.push(scene("scK", s));
  J(`show("scK",123.9,0.4); hide("scJ",124.4,0.05);
     tl.to("#bigV",{scale:1,svgOrigin:"0 0",duration:1,ease:"back.out(1.6)"},124.1);
     tl.to("#bigV .spk",{rotation:45,svgOrigin:"0 0",duration:9,ease:"none"},124.0);
     tl.to("#silK",{opacity:1,duration:.5},126.6);
     tl.to("#kAir",{strokeDashoffset:0,duration:1.4,ease:"power1.inOut"},127.3);
     for(let k=0;k<8;k++) pop("cV"+k,130.1+k*.1,1);
     tl.to("#scK .kDot",{opacity:1,duration:.2,stagger:.03},131.3);`);
}

// =====================================================================
// ESCENA L · La batalla invisible (132.9 – 139.5)
// =====================================================================
{
  let s = A.DEFS + `<rect width="1920" height="1080" fill="#0B1229"/><circle cx="960" cy="540" r="620" fill="#1E3A8A" opacity=".35"/>`;
  const R = A.rnd(5);
  for (let i = 0; i < 60; i++) s += `<circle cx="${(R() * 1920).toFixed(0)}" cy="${(R() * 1080).toFixed(0)}" r="${(1 + R() * 3).toFixed(1)}" fill="#BFDBFE" opacity="${(0.2 + R() * 0.5).toFixed(2)}"/>`;
  let b = `<path d="${A.BODY}" fill="#FB923C" opacity=".14"/><path d="${A.BODY}" fill="none" stroke="#FDBA74" stroke-width="10" filter="url(#fBlur2)"/><path d="${A.BODY}" fill="none" stroke="#FFEDD5" stroke-width="3"/>`;
  for (let i = 0; i < 34; i++) {
    const x = (R() - 0.5) * 220, y = -160 + R() * 380;
    b += `<circle class="lDot" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${i % 3 ? 7 : 10}" fill="${i % 3 ? "#C084FC" : "#F8FAFC"}" opacity="0"/>`;
  }
  s += `<g transform="translate(960 560) scale(1.25)">${b}</g>`;
  HTML.push(scene("scL", s));
  // primer pla de la batalla
  let c = A.DEFS + `<rect width="1920" height="1080" fill="url(#gTissue)"/>`;
  for (let i = 0; i < 18; i++) c += `<circle cx="${(R() * 1920).toFixed(0)}" cy="${(R() * 1080).toFixed(0)}" r="${(20 + R() * 60).toFixed(0)}" fill="#F9A8D4" opacity="${(0.05 + R() * 0.08).toFixed(2)}"/>`;
  const W = [[520, 560, 150], [1300, 380, 130], [1180, 820, 110]];
  W.forEach(([x, y, r], i) => { c += `<g transform="translate(${x} ${y})"><g id="wL${i}">${A.wbc(r, 3 + i)}</g></g>`; });
  const V = [[820, 470], [960, 640], [760, 800], [1560, 520], [1500, 860], [300, 300], [1640, 200], [380, 880], [1000, 300]];
  V.forEach(([x, y], i) => { c += `<g transform="translate(${x} ${y})"><g id="vL${i}">${A.virus(34)}</g></g>`; });
  V.slice(0, 5).forEach(([x, y], i) => { c += popG(`bL${i}`, x, y, `<path d="M0 -70 L16 -18 L70 0 L16 18 L0 70 L-16 18 L-70 0 L-16 -18Z" fill="#FDE047"/><circle r="26" fill="#FFF7AE"/>`); });
  HTML.push(scene("scL2", c));
  J(`show("scL",132.85,0.5); hide("scK",133.4,0.05);
     tl.to("#scL .lDot",{opacity:1,duration:.2,stagger:.025},134.4);
     cam("scL-cam",135.6,1.4,960,460,3.6,"power2.in");
     show("scL2",136.7,0.4); cam("scL2-cam",136.7,2.6,960,560,1.12,"sine.inOut");
     tl.to("#wL0",{x:200,y:-40,duration:1.3,ease:"power2.inOut"},136.9); tl.to("#wL1",{x:-260,y:120,duration:1.3,ease:"power2.inOut"},136.9); tl.to("#wL2",{x:-180,y:-120,duration:1.3,ease:"power2.inOut"},136.9);
     for(let i=0;i<5;i++){ pop("bL"+i,137.55+i*.12,1); tl.to("#bL"+i,{scale:.001,svgOrigin:"0 0",duration:.3},138.1+i*.12); tl.to("#vL"+i,{opacity:0,scale:.3,svgOrigin:"0 0",duration:.35},137.7+i*.12); }
     $$("#scL2 .spk").forEach((g,i)=>tl.to(g,{rotation:i%2?60:-60,svgOrigin:"0 0",duration:3,ease:"none"},136.7));`);
}

// =====================================================================
// ESCENA M · Per què? (139.2 – 147.4) i cap a dins (fins al final)
// =====================================================================
{
  let s = A.DEFS + `<rect width="1920" height="1080" fill="#FDE8D7"/><circle cx="960" cy="560" r="560" fill="#FCD9BD"/>`;
  s += `<g id="heatM" opacity="0"><circle cx="960" cy="470" r="460" fill="url(#gHeat)"/></g>`;
  s += place(960, 720, 2.0, cast("pau", { id: "pauM", kind: "tshirt", top: "#7DD3FC", topD: "#38BDF8", shortSleeve: true, redNose: true, pose: "bust" }));
  const inset = (id, x, y, inner) => popG(id, x, y, `<circle r="180" fill="#fff"/><clipPath id="cp${id}"><circle r="164"/></clipPath><g clip-path="url(#cp${id})">${inner}</g><circle r="172" fill="none" stroke="#1E293B" stroke-width="12"/>`);
  s += popG("thM", 380, 380, `<g transform="scale(2)">${A.ICON.thermo}</g>`);
  s += inset("inBoca", 1520, 690, `<rect x="-200" y="-200" width="400" height="400" fill="#F38B9B"/><path d="M-200 -120 Q0 -60 200 -120 M-200 120 Q0 60 200 120" stroke="#D9546B" stroke-width="10" fill="none"/>
     <g fill="#fff">${[[-60, -20], [-10, 10], [40, -30], [70, 30], [-40, 50], [10, -60], [-90, 20]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" fill="#E0314F" opacity=".4"/><circle cx="${x}" cy="${y}" r="9"/>`).join("")}</g>`);
  s += inset("inDef", 400, 720, `<rect x="-200" y="-200" width="400" height="400" fill="#4A0E36"/><g transform="translate(-30 10)">${A.wbc(110, 9)}</g><g transform="translate(80 -40)" id="vM">${A.virus(36)}</g>`);
  HTML.push(scene("scM", s));
  HTML.push(scene("scN", A.DEFS + A.skinSection() + (() => {
    let r = "";
    for (let i = 0; i < 6; i++) r += `<g class="rbcN" transform="translate(${-100 + i * 380} ${700 + (i % 2) * 30})">${A.rbc(34)}</g>`;
    return r;
  })()));
  let v = A.DEFS + A.vesselInside();
  const R = A.rnd(17);
  for (let i = 0; i < 22; i++) {
    const x = R() * 2400 - 240, y = 120 + R() * 840, r = 50 + R() * 60;
    v += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${(R() * 60 - 30).toFixed(0)})"><g class="rbcV">${A.rbc(r)}</g></g>`;
  }
  v += `<g transform="translate(1500 380)"><g class="rbcV">${A.wbc(90, 2)}</g></g><g transform="translate(420 760)"><g class="rbcV">${A.virus(40)}</g></g>`;
  HTML.push(scene("scV", v));
  J(`show("scM",139.15,0.5); hide("scL",139.7,0.05); hide("scL2",139.7,0.05); sick("pauM",139.1,0.01);
     tl.set("#pauM-faceSpots .spot, #pauM .pauM-armSpots .spot, #pauM-bodySpots .spot",{opacity:1},139.1);
     tl.to(["#pauM-redL","#pauM-redR"],{opacity:.45,duration:.01},139.1);
     tl.to("#heatM",{opacity:1,duration:.5},140.6); pop("thM",140.7,1);
     pop("inBoca",142.5,1); tl.to(".pauM-iris",{x:6,duration:.3},142.6);
     pop("inDef",144.0,1); tl.to(".pauM-iris",{x:-6,duration:.3},144.1); tl.to("#vM",{x:-80,y:40,scale:.4,svgOrigin:"0 0",duration:1.2,ease:"power2.in"},144.6);
     tl.to(["#thM","#inBoca","#inDef"],{scale:.001,svgOrigin:"0 0",duration:.35},145.8); tl.to(".pauM-iris",{x:0,duration:.3},145.9);
     cam("scM-cam",146.1,1.3,1060,530,6,"power2.in");
     show("scN",146.95,0.4); cam("scN-cam",147.1,1.3,960,720,3.2,"power2.in"); tl.to("#scN .rbcN",{x:300,duration:1.6,ease:"none"},146.9);
     show("scV",148.05,0.4); tl.to("#scV .rbcV",{x:-420,duration:2.5,ease:"none"},148.0); tl.to("#scV .spk",{rotation:30,svgOrigin:"0 0",duration:2.5,ease:"none"},148.0);
     title(148.0);`);
  blinks("pauM", [140.2, 143.3, 145.2]);
}

// ---------- parpelleigs ----------
function blinks(p, ts) { ts.forEach((t) => J(`blink("${p}",${t});`)); }

// ---------- capa superior (bafarades, rètols) ----------
const ICONS_FX = { iFeb: ["thermo", "Febre", 330, 280], iTos: ["cough", "Tos", 330, 720], iNas: ["nose", "Secreció nasal", 1590, 280], iConj: ["eye", "Conjuntivitis", 1590, 720] };
let ovl = "";
for (const [id, [ic, lab, x, y]] of Object.entries(ICONS_FX)) {
  ovl += `<div class="ico" id="${id}" style="left:${x - 160}px;top:${y - 130}px"><div class="icc"><svg width="190" height="190" viewBox="-95 -95 190 190">${A.ICON[ic]}</svg></div><div class="lab">${lab}</div></div>`;
}
const STRIP = ["thermo", "cough", "eye", "mouth", "skin"];
ovl += `<div id="strip">${STRIP.map((k, i) => `<div class="sti" id="st${i}"><svg width="150" height="150" viewBox="-75 -75 150 150">${A.ICON[k]}</svg></div>${i < 4 ? `<div class="arr" id="sa${i}">›</div>` : ""}`).join("")}</div>`;
ovl += BUBS.map(bubbleHTML).join("");
ovl += `<div class="chip" id="kXar" style="left:50%;top:70px">XARAMPIÓ</div>`;
ovl += `<div class="chip" id="kInc" style="left:410px;top:700px">INCUBACIÓ</div>`;
ovl += `<div class="chip pink" id="kKop" style="left:50%;top:930px">Taques de Koplik</div>`;
ovl += `<div class="chip red" id="kErup" style="left:50%;top:70px">Erupció</div>`;
ovl += `<div id="title"><div class="t1">QUÈ ESTÀ PASSANT</div><div class="t2">DINS DEL COS D'EN PAU?</div></div>`;

const RUNTIME = `
const tl = gsap.timeline({ paused: true });
const $$ = (s) => Array.from(document.querySelectorAll(s));
function show(id,t,d){ tl.to("#"+id,{opacity:1,duration:d,ease:"none"},t); }
function hide(id,t,d){ tl.to("#"+id,{opacity:0,duration:d,ease:"none"},t); }
function cam(id,t,d,x,y,s,ease){ if(s>=1){ x=Math.min(Math.max(x,960/s),1920-960/s); y=Math.min(Math.max(y,540/s),1080-540/s); } tl.to("#"+id,{x:960-x*s,y:540-y*s,scale:s,duration:d,ease:ease||"power2.inOut"},t); }
function rot(sel,t,d,deg,ease){ tl.to(sel,{rotation:deg,svgOrigin:"0 0",duration:d,ease:ease||"power2.inOut"},t); }
function pop(id,t,s){ tl.to("#"+id,{scale:s,svgOrigin:"0 0",duration:.45,ease:"back.out(2)"},t); }
function talk(p,t0,t1){
  tl.set("#"+p+"-mouthC",{opacity:0},t0);
  let t=t0,i=0;
  while(t<t1-.15){ const a=.55+.45*Math.abs(Math.sin(i*1.7+p.length)); const d=.075+.04*Math.abs(Math.sin(i*2.3+1));
    tl.to("#"+p+"-mouthO",{scaleY:a,svgOrigin:"0 0",duration:d,ease:"sine.inOut"},t);
    tl.to("#"+p+"-mouthO",{scaleY:.15,svgOrigin:"0 0",duration:d,ease:"sine.inOut"},t+d); t+=2*d; i++; }
  tl.to("#"+p+"-mouthO",{scaleY:.001,svgOrigin:"0 0",duration:.08},t); tl.set("#"+p+"-mouthC",{opacity:1},t+.08);
}
function blink(p,t){ const l=["#"+p+"-lidL .lidS","#"+p+"-lidR .lidS"]; tl.to(l,{scaleY:1,svgOrigin:"0 0",duration:.07},t); tl.to(l,{scaleY:.001,svgOrigin:"0 0",duration:.09},t+.1); }
function sick(p,t,d){ tl.to("#"+p+"-sick",{opacity:1,duration:d},t); tl.to("#"+p+"-nose",{opacity:.75,duration:d},t);
  tl.to(["#"+p+"-browL"],{rotation:-12,svgOrigin:"-33 -162",duration:d},t); tl.to(["#"+p+"-browR"],{rotation:12,svgOrigin:"33 -162",duration:d},t); }
function cough(p,t,d,puff){
  tl.set("#"+p+"-mouthC",{opacity:0},t); tl.to("#"+p+"-mouthO",{scaleY:1.1,svgOrigin:"0 0",duration:.1},t);
  tl.to("#"+p+"-mouthO",{scaleY:.001,svgOrigin:"0 0",duration:.12},t+d-.15); tl.set("#"+p+"-mouthC",{opacity:1},t+d-.03);
  tl.to("#"+p+"-body",{y:10,duration:.1,yoyo:true,repeat:3,ease:"sine.inOut"},t);
  const l=["#"+p+"-lidL .lidS","#"+p+"-lidR .lidS"]; tl.to(l,{scaleY:1,svgOrigin:"0 0",duration:.08},t); tl.to(l,{scaleY:.001,svgOrigin:"0 0",duration:.1},t+d-.1);
  if(document.querySelector("#"+p+"-armL")&&p!=="pauF"){ rot("#"+p+"-armL",t-.15,.2,-60); rot("#"+p+"-foreL",t-.15,.2,-127); rot("#"+p+"-armL",t+d-.05,.3,10); rot("#"+p+"-foreL",t+d-.05,.3,-6); }
  if(puff){ tl.to("#"+puff,{scale:1,svgOrigin:"0 0",duration:.2},t+.05); tl.to("#"+puff,{scale:.001,svgOrigin:"0 0",duration:.2},t+d-.1); }
}
function bub(id,t0,t1){ tl.fromTo("#"+id,{opacity:0,scale:.7},{opacity:1,scale:1,duration:.35,ease:"back.out(2)",immediateRender:false},t0); tl.to("#"+id,{opacity:0,duration:.25},t1-.25); }
function chip(id,t0,t1){ tl.fromTo("#"+id,{opacity:0,scale:.6},{opacity:1,scale:1,duration:.4,ease:"back.out(2.2)",immediateRender:false},t0); tl.to("#"+id,{opacity:0,duration:.3},t1-.3); }
function icon(id,t0,t1){ tl.fromTo("#"+id,{opacity:0,scale:.5},{opacity:1,scale:1,duration:.4,ease:"back.out(2.2)",immediateRender:false},t0); tl.to("#"+id,{opacity:0,duration:.25},t1-.25); }
function card(id,t0,t1){ tl.fromTo("#"+id,{opacity:0},{opacity:1,duration:.35,immediateRender:false},t0);
  tl.fromTo("#"+id+" > div",{scale:1.6,opacity:0},{scale:1,opacity:1,duration:.5,ease:"back.out(1.6)",stagger:.25,immediateRender:false},t0+.1);
  tl.to("#"+id,{opacity:0,duration:.35},t1-.35); }
function spotsIn(sel,t,d){ const els=$$(sel).sort((a,b)=>(+a.dataset.y)-(+b.dataset.y)); els.forEach((e,i)=>tl.to(e,{opacity:1,duration:.2},t+d*i/els.length)); }
function strip(a,b,c,d,e,end){ tl.to("#strip",{opacity:1,duration:.3},a-.35); [a,b,c,d,e].forEach((t,i)=>{ tl.fromTo("#st"+i,{opacity:0,scale:.4},{opacity:1,scale:1,duration:.35,ease:"back.out(2)",immediateRender:false},t); if(i) tl.to("#sa"+(i-1),{opacity:1,duration:.25},t-.2); }); tl.to("#strip",{opacity:0,duration:.3},end); }
function title(t){ tl.to("#title",{opacity:1,duration:.3},t); tl.fromTo("#title .t1",{y:-60,opacity:0},{y:0,opacity:1,duration:.5,ease:"back.out(1.7)",immediateRender:false},t);
  tl.fromTo("#title .t2",{scale:.4,opacity:0},{scale:1,opacity:1,duration:.6,ease:"back.out(1.9)",immediateRender:false},t+.35); }
`;

const CSS = `
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1920px;height:1080px;overflow:hidden;background:#000}
#root{position:absolute;inset:0;overflow:hidden;background:#000;font-family:Nunito,Inter,sans-serif}
.sc{position:absolute;inset:0;opacity:0;overflow:hidden}
.cam{position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:0 0}
#ovl{position:absolute;inset:0;pointer-events:none}
.bub{position:absolute;opacity:0;background:#fff;border:6px solid #1E293B;border-radius:38px;padding:24px 34px;box-shadow:0 14px 0 rgba(15,23,42,.18);transform-origin:50% 100%}
.btxt{font:800 42px/1.22 Nunito,Inter,sans-serif;color:#1E293B}
.btxt i{font-style:italic;color:#64748B}
.tail{position:absolute;overflow:visible}
.chip{position:absolute;transform:translateX(-50%);opacity:0;font:400 64px "Archivo Black",Inter,sans-serif;color:#1E293B;background:#FDE047;padding:12px 40px;border-radius:999px;border:6px solid #1E293B;box-shadow:0 10px 0 rgba(15,23,42,.25);white-space:nowrap}
.chip.pink{background:#fff;font-size:56px}
.chip.red{background:#FCA5A5}
.tag{position:absolute;left:40px;top:36px;opacity:0;font:400 34px "Archivo Black",Inter;color:#fff;background:#1E293B;padding:10px 24px;border-radius:14px}
.tag span{color:#FDE047}
.ico{position:absolute;width:320px;opacity:0;text-align:center}
.ico .lab{display:inline-block;margin-top:-18px;position:relative;font:400 40px "Archivo Black",Inter;color:#1E293B;background:#fff;border:5px solid #1E293B;border-radius:18px;padding:4px 20px;white-space:nowrap}
.icc{width:210px;height:210px;margin:0 auto;border-radius:50%;background:#fff;border:6px solid #1E293B;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 0 rgba(15,23,42,.2)}
#strip{position:absolute;left:50%;top:40px;transform:translateX(-50%);display:flex;align-items:center;gap:6px;opacity:0;background:rgba(255,255,255,.92);border:5px solid #1E293B;border-radius:40px;padding:10px 26px}
.sti{opacity:0;width:150px;height:150px}
.arr{opacity:0;font:400 70px "Archivo Black";color:#94A3B8;margin-top:-10px}
.card{position:absolute;inset:0;opacity:0;background:rgba(9,15,35,.86);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px}
.card .big{font:400 300px "Archivo Black",Inter;color:#FDE047;transform:rotate(-4deg);text-shadow:0 18px 0 #B45309}
.card .act{font:400 170px "Archivo Black",Inter;color:#fff;letter-spacing:.04em}
.card .sub{font:800 78px Nunito,Inter;color:#FDE047}
#title{position:absolute;inset:0;opacity:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(ellipse at center, rgba(60,5,10,.35), rgba(30,0,5,.75))}
#title .t1{font:400 104px "Archivo Black",Inter;color:#fff;text-shadow:0 8px 0 #7F1D1D}
#title .t2{font:400 128px "Archivo Black",Inter;color:#FDE047;text-shadow:0 10px 0 #7F1D1D;margin-top:10px}
`;

// cues de les bafarades (SVG triangle) calculades en el navegador
const TAILS = `
for (const b of document.querySelectorAll(".bub")) {
  const tx = +b.dataset.tx, ty = +b.dataset.ty, x = parseFloat(b.style.left), y = parseFloat(b.style.top);
  const h = b.offsetHeight, w = b.offsetWidth;
  const bx = Math.min(Math.max(tx - x, 70), w - 110);
  const s = document.createElementNS("http://www.w3.org/2000/svg","svg");
  s.setAttribute("class","tail"); s.setAttribute("width","1"); s.setAttribute("height","1");
  s.style.left = "0px"; s.style.top = "0px";
  const lx = tx - x - 6, ly = ty - y - 6;
  s.innerHTML = '<path d="M'+(bx-34)+' '+(h-14)+' L'+lx+' '+ly+' L'+(bx+34)+' '+(h-14)+'" fill="#fff" stroke="#1E293B" stroke-width="6" stroke-linejoin="round"/><rect x="'+(bx-30)+'" y="'+(h-22)+'" width="60" height="12" fill="#fff"/>';
  b.appendChild(s);
}`;

const html = `<!doctype html>
<html lang="ca">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=1920, height=1080" />
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Nunito:wght@800;900&display=swap" rel="stylesheet">
<script src="assets/vendor/gsap.min.js"></script>
<style>${CSS}</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${DUR}" data-width="1920" data-height="1080" data-fps="30">
${HTML.join("\n")}
<div id="ovl">${ovl}</div>
<audio id="veu" class="clip" src="assets/mix.wav" data-start="0" data-duration="${DUR}" data-track-index="2" data-volume="1"></audio>
</div>
<script>
${TAILS}
${RUNTIME}
${T.join("\n")}
window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
</script>
</body>
</html>`;
fs.writeFileSync(new URL("../index.html", import.meta.url), html);
console.log("index.html", (html.length / 1024).toFixed(0) + " KB", T.length, "instr.");
