// Genera index.html del vídeo 9 (defenses). node scripts/build.mjs
import fs from "fs";
import { cast } from "./people.mjs";
import * as A from "./art.mjs";

const DUR = 155.62;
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

import * as B from "./art9.mjs";
// (fragment inserit dins build.mjs) — escenes del vídeo 9
const HTML = [];
const DD = A.DEFS + B.DEFS9;

// ===== S1 · En Pau al llit → dins del cos, escut (0 – 6.4)
{
  const bed = A.bedFront();
  let s = DD + A.bedroom() + bed.back + place(780, 520, 0.9, cast("pau", { id: "pau1", kind: "tshirt", top: "#7DD3FC", topD: "#38BDF8", shortSleeve: true, redNose: true })) + bed.front;
  HTML.push(scene("s1", s));
  let d = DD + `<rect width="1920" height="1080" fill="url(#gTissue)"/>`;
  const R = A.rnd(3);
  for (let i = 0; i < 26; i++) d += `<circle cx="${(R() * 1920).toFixed(0)}" cy="${(R() * 1080).toFixed(0)}" r="${(10 + R() * 50).toFixed(0)}" fill="#F9A8D4" opacity="${(0.04 + R() * 0.08).toFixed(2)}"/>`;
  [[360, 300], [520, 780], [1500, 260], [1640, 760], [300, 560]].forEach(([x, y], i) => { d += `<g transform="translate(${x} ${y})"><g class="v1" id="v1_${i}">${A.virus(46)}</g></g>`; });
  d += popG("sh1", 960, 540, B.shield(230));
  HTML.push(scene("s1b", d));
  J(`gsap.set("#s1",{opacity:1}); sick("pau1",0,0.01); tl.set("#pau1-faceSpots .spot, #pau1 .pau1-armSpots .spot, #pau1-bodySpots .spot",{opacity:1},0);
     tl.set(["#pau1-lidL .lidS","#pau1-lidR .lidS"],{scaleY:.35,svgOrigin:"0 0"},0);
     cam("s1-cam",0.6,2.0,780,600,3.2,"power2.in"); show("s1b",2.3,0.5); hide("s1",2.9,0.05);
     $$("#s1b .v1").forEach((g,i)=>{ tl.to(g,{x:(i%2?-1:1)*60,y:(i%3-1)*40,duration:4,ease:"sine.inOut"},2.3); tl.to(g.querySelector(".spk"),{rotation:60,svgOrigin:"0 0",duration:4,ease:"none"},2.3); });
     pop("sh1",3.75,1); tl.to("#sh1",{rotation:-6,svgOrigin:"0 0",duration:.25,yoyo:true,repeat:3},4.3);
     $$("#s1b .v1").forEach((g,i)=>tl.to(g,{x:"+="+((i%2?-1:1)*160),opacity:.5,duration:.6,ease:"power2.out"},4.4));`);
  blinks("pau1", []);
}

// ===== S2 · Les barreres (6.4 – 14.9) i reutilització a 65.9 – 70.7
function wallsScene(id) {
  let s = DD + `<rect width="1920" height="1080" fill="#0F172A"/><rect x="1100" width="820" height="1080" fill="#3B0A2A"/>`;
  s += B.wall(1100, "url(#gWallP)") + B.wall(1300, "url(#gWallC)") + B.wall(1500, "url(#gWallM)");
  s += popG(`${id}i0`, 1145, 120, `<circle r="56" fill="#fff" stroke="#0F172A" stroke-width="6"/>${B.shield(34)}`);
  s += popG(`${id}i1`, 1345, 120, `<circle r="56" fill="#fff" stroke="#0F172A" stroke-width="6"/><path d="M0 -34 Q26 4 18 18 Q10 34 0 34 Q-10 34 -18 18 Q-26 4 0 -34Z" fill="#38BDF8" stroke="#0369A1" stroke-width="5"/>`);
  s += popG(`${id}i2`, 1545, 120, `<circle r="56" fill="#fff" stroke="#0F172A" stroke-width="6"/><g transform="scale(.8)">${B.bacterium(30, true, 2)}</g>`);
  for (let i = 0; i < 7; i++) s += `<g transform="translate(${-120 - (i % 3) * 140} ${200 + i * 110})"><g class="${id}v" id="${id}v${i}">${i % 3 === 2 ? `<g transform="scale(1.3)">${B.microbe(26, i)}</g>` : A.virus(34)}</g></g>`;
  return s;
}
HTML.push(scene("s2", wallsScene("w")));
J(`show("s2",6.35,0.5); hide("s1b",6.9,0.05);
   pop("wi0",9.5,1); pop("wi1",9.8,1); pop("wi2",10.1,1);
   $$(".wv").forEach((g,i)=>{ const t=7.0+i*.45; tl.to(g,{x:1150+(i%3)*30,duration:1.6,ease:"power2.in"},t); tl.to(g,{x:700+(i%3)*90,y:(i%2?-1:1)*80,duration:1.1,ease:"power2.out"},t+1.6); });
   chip("k1",12.0,14.7);`);

// ===== S3 · Barrera física: la pell (14.8 – 22.0)
{
  let s = DD + `<rect width="1920" height="1080" fill="#BAE6FD"/>` + `<g transform="translate(0 420)">${A.skinSection().replace('<rect width="1920" height="1080" fill="#F6C9A4"/>', '<rect width="1920" height="700" fill="#F6C9A4"/>')}</g>`;
  for (let i = 0; i < 6; i++) s += `<g transform="translate(${260 + i * 280} ${-80})"><g class="m3" id="m3_${i}">${i % 2 ? A.virus(32) : B.microbe(30, i + 3)}</g></g>`;
  HTML.push(scene("s3", s));
  J(`show("s3",14.75,0.5); hide("s2",15.3,0.05); chip("k2",16.4,21.8); chip("k3",18.1,21.8);
     $$("#s3 .m3").forEach((g,i)=>{ const t=19.2+i*.22; tl.to(g,{y:470,duration:.7,ease:"power2.in"},t); tl.to(g,{y:240,x:(i%2?-1:1)*90,rotation:(i%2?-1:1)*90,svgOrigin:"0 0",duration:.8,ease:"power2.out"},t+.7); });
     cam("s3-cam",14.8,7.2,960,560,1.12,"sine.inOut");`);
}

// ===== S4/S5 · Epiteli, moc i cilis (22.0 – 39.1)
{
  let s = DD + `<rect width="1920" height="1080" fill="#FDF2F8"/><rect width="1920" height="420" fill="#E0F2FE"/>`;
  let cil = "";
  for (let i = 0; i < 9; i++) {
    const x = i * 220 - 20;
    for (let k = 0; k < 8; k++) cil += `<path d="M${x + 24 + k * 24} 520 q-6 -40 4 -80" stroke="#F9A8D4" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    s += `<rect x="${x}" y="510" width="214" height="600" rx="30" fill="#F4B6C8" stroke="#DB2777" stroke-width="7"/><ellipse cx="${x + 107}" cy="760" rx="52" ry="44" fill="#9D4EDD"/>`;
    s += `<g class="junc" opacity="0"><rect x="${x + 206}" y="520" width="16" height="80" rx="6" fill="#FDE047" stroke="#B45309" stroke-width="3"/></g>`;
  }
  s += `<g id="cil4" opacity="0">${cil}</g>`;
  s += `<g id="moc4" opacity="0"><path d="M-40 330 Q480 300 960 330 T1960 330 V450 H-40Z" fill="url(#gMucus)" stroke="#65A30D" stroke-width="5"/>
    ${Array.from({ length: 9 }, (_, i) => `<g transform="translate(${120 + i * 210} ${370 + (i % 2) * 30})"><g class="trap" opacity="0">${i % 3 ? `<circle r="14" fill="#94A3B8"/>` : A.virus(22)}</g></g>`).join("")}</g>`;
  for (let i = 0; i < 9; i++) s += `<g transform="translate(${120 + i * 210} ${-60})"><g class="fall4" id="f4_${i}">${i % 3 ? `<circle r="14" fill="#94A3B8"/>` : A.virus(22)}</g></g>`;
  s += `<g id="arr4" opacity="0"><path d="M1500 250 H1820" stroke="#65A30D" stroke-width="18" stroke-linecap="round"/><path d="M1790 210 L1850 250 L1790 290Z" fill="#65A30D"/></g>`;
  HTML.push(scene("s4", s));
  J(`show("s4",21.95,0.5); hide("s3",22.5,0.05); chip("k4",25.1,30.0); tl.to("#s4 .junc",{opacity:1,duration:.3,stagger:.1},25.6);
     tl.to("#cil4",{opacity:1,duration:.5},30.4); tl.to("#moc4",{opacity:1,duration:.6},32.9); chip("k5",33.0,38.9);
     $$("#s4 .fall4").forEach((g,i)=>{ const t=33.6+i*.12; tl.to(g,{y:440,duration:.6,ease:"power2.in"},t); tl.set(g,{opacity:0},t+.6); });
     tl.to("#s4 .trap",{opacity:1,duration:.1,stagger:.12},34.2);
     chip("k6",36.3,38.9); tl.to("#cil4",{x:10,duration:.18,yoyo:true,repeat:15,ease:"sine.inOut"},36.3);
     tl.to("#moc4 .trap",{x:520,duration:2.4,ease:"power1.in"},37.0); tl.to("#arr4",{opacity:1,duration:.3},37.1);`);
}

// ===== S6 · Barrera química (39.1 – 48.1)
{
  let s = DD + `<rect width="1920" height="1080" fill="#ECFEFF"/><path d="M0 820 Q480 780 960 820 T1920 820 V1080 H0Z" fill="#F4B6C8" stroke="#DB2777" stroke-width="6"/>`;
  const M = [[420, 640], [820, 700], [1180, 620], [1560, 690]];
  M.forEach(([x, y], i) => { s += `<g transform="translate(${x} ${y})"><g id="m6_${i}">${i % 2 ? `<g transform="scale(1.2)">${B.bacterium(40, false, i)}</g>` : B.microbe(46, i + 9)}</g></g>`; });
  for (let i = 0; i < 14; i++) s += `<g transform="translate(${200 + i * 115} ${-60})"><g class="drop6"><path d="M0 -30 Q22 4 16 16 Q8 30 0 30 Q-8 30 -16 16 Q-22 4 0 -30Z" fill="#38BDF8" stroke="#0369A1" stroke-width="4"/></g></g>`;
  M.forEach(([x, y], i) => { for (let k = 0; k < 5; k++) { const a = (k / 5) * 6.28; s += popG(`mol6_${i}_${k}`, x + Math.cos(a) * 80, y + Math.sin(a) * 80, `<path d="M-14 -14 L14 14 M14 -14 L-14 14" stroke="#F59E0B" stroke-width="9" stroke-linecap="round"/><circle r="8" fill="#FDE047"/>`); } });
  HTML.push(scene("s6", s));
  J(`show("s6",39.05,0.5); hide("s4",39.6,0.05); chip("k7",39.8,47.9);
     $$("#s6 .drop6").forEach((g,i)=>{ const t=41.9+i*.07; tl.to(g,{y:560+(i%3)*60,duration:.9,ease:"power2.in"},t); tl.to(g,{opacity:0,duration:.2},t+.9); });
     for(let i=0;i<4;i++) for(let k=0;k<5;k++) pop("mol6_"+i+"_"+k,43.2+i*.15+k*.05,1);
     for(let i=0;i<4;i++){ tl.to("#m6_"+i,{scale:.35,opacity:.0,rotation:120,svgOrigin:"0 0",duration:1.4,ease:"power2.in"},44.7+i*.35); for(let k=0;k<5;k++) tl.to("#mol6_"+i+"_"+k,{scale:.001,svgOrigin:"0 0",duration:.3},46.3+i*.2); }`);
}

// ===== S7 · Cavitat oral: saliva i IgA (48.1 – 57.4)
{
  let s = DD + `<rect width="1920" height="1080" fill="#FDE8D7"/>` + place(960, 760, 2.1, cast("pau", { id: "pau7", kind: "tshirt", top: "#7DD3FC", topD: "#38BDF8", shortSleeve: true, pose: "bust" }));
  HTML.push(scene("s7", s));
  let m = DD + A.mucosa(12);
  for (let i = 0; i < 5; i++) m += `<g transform="translate(${360 + i * 300} ${430 + (i % 2) * 220})"><g id="m7_${i}">${i % 2 ? `<g transform="scale(.9)">${B.bacterium(34, false, i)}</g>` : B.microbe(36, i + 20)}</g></g>`;
  for (let i = 0; i < 16; i++) m += `<g transform="translate(${100 + i * 115} ${300 + (i % 4) * 140})"><g class="sal7" opacity="0"><circle r="${10 + (i % 3) * 5}" fill="#E0F2FE" stroke="#7DD3FC" stroke-width="3" opacity=".9"/></g></g>`;
  for (let i = 0; i < 5; i++) m += `<g transform="translate(${360 + i * 300 + 70} ${430 + (i % 2) * 220 - 70})"><g class="iga7" id="iga7_${i}" opacity="0">${B.igA(1)}</g></g>`;
  HTML.push(scene("s7b", m));
  J(`show("s7",48.05,0.5); hide("s6",48.6,0.05);
     tl.set("#pau7-mouthC",{opacity:0},48.6); tl.to("#pau7-mouthO",{scaleY:1.5,scaleX:1.15,svgOrigin:"0 0",duration:.4},48.6);
     cam("s7-cam",49.0,1.4,960,628,4.2,"power2.in"); show("s7b",50.2,0.4);
     tl.to("#s7b .sal7",{opacity:1,duration:.2,stagger:.05},50.8); tl.to("#s7b .sal7",{y:"+=40",x:"+=30",duration:3,ease:"sine.inOut"},50.8); chip("k8",51.0,56.9);
     $$("#s7b .iga7").forEach((g,i)=>{ const t=53.9+i*.25; tl.fromTo(g,{opacity:0,x:-260,y:-160},{opacity:1,x:0,y:0,duration:.8,ease:"power2.out",immediateRender:false},t); tl.to(g,{rotation:360,svgOrigin:"0 0",duration:2.5,ease:"none"},t); });
     chip("k9",53.9,56.9);
     for(let i=0;i<5;i++) tl.to("#m7_"+i,{x:-30,duration:.12,yoyo:true,repeat:5},55.0+i*.12);
     cam("s7b-cam",50.2,7.0,960,540,1.12,"sine.inOut");`);
  blinks("pau7", [48.3]);
}

// ===== S8 · Microbiota (57.4 – 65.9)
{
  let s = DD + `<rect width="1920" height="1080" fill="#FDF2F8"/><path d="M0 560 Q480 520 960 560 T1920 560 V1080 H0Z" fill="#F4B6C8" stroke="#DB2777" stroke-width="7"/>`;
  for (let i = 0; i < 12; i++) s += popG(`g8_${i}`, 90 + i * 160, 520 + (i % 2) * 24, `<g transform="rotate(${(i % 3) * 8 - 8})">${B.bacterium(42, true, i)}</g>`);
  s += `<g transform="translate(960 -120)"><g id="bad8"><g transform="scale(1.3)">${B.bacterium(44, false, 5)}</g></g></g>`;
  s += popG("no8", 960, 250, `<circle r="60" fill="#fff" stroke="#DC2626" stroke-width="12"/><path d="M-40 40 L40 -40" stroke="#DC2626" stroke-width="12"/>`);
  HTML.push(scene("s8", s));
  J(`show("s8",57.35,0.5); hide("s7",57.9,0.05); hide("s7b",57.9,0.05); chip("k10",58.0,65.7);
     for(let i=0;i<12;i++) pop("g8_"+i,58.1+i*.12,1);
     tl.to("#bad8",{y:470,duration:1.1,ease:"power2.out"},61.6); tl.to("#bad8",{x:-140,duration:.5,yoyo:true,repeat:1,ease:"sine.inOut"},62.8);
     pop("no8",63.3,1); tl.to("#bad8",{y:120,x:620,rotation:40,svgOrigin:"0 0",duration:1.2,ease:"power2.in"},64.0); tl.to("#no8",{scale:.001,svgOrigin:"0 0",duration:.3},65.0);
     for(let i=0;i<12;i++) tl.to("#g8_"+i,{y:-14,duration:.3,yoyo:true,repeat:3,ease:"sine.inOut"},63.4+i*.04);`);
}

// ===== S9 · El virus supera les barreres (65.9 – 70.7), en Pau (70.7 – 72.2), infecció i alarma (72.2 – 81.9)
HTML.push(scene("s9", wallsScene("x").replace(/<g class="xv" id="xv(\d)">/g, (m, d) => (d === "3" ? `<g class="xv" id="xv3">` : m))));
J(`show("s9",65.85,0.5); hide("s8",66.4,0.05); tl.set(["#xi0","#xi1","#xi2"],{scale:1,svgOrigin:"0 0"},65.8);
   $$(".xv").forEach((g,i)=>{ if(i===3) return; const t=66.2+i*.25; tl.to(g,{x:1150+(i%3)*30,duration:1.2,ease:"power2.in"},t); tl.to(g,{x:700,y:(i%2?-1:1)*90,duration:1,ease:"power2.out"},t+1.2); });
   tl.to("#xv3",{keyframes:[{x:1180,duration:1.0,ease:"power2.in"},{x:1300,scaleX:.5,duration:.5},{x:1560,scaleX:.5,duration:.6},{x:1900,scaleX:1,duration:.6}]},67.9);
   tl.to("#xv3",{scale:1.4,svgOrigin:"0 0",duration:.3,yoyo:true,repeat:1},70.0);`);
{
  const bed = A.bedFront();
  let s = DD + A.bedroom() + bed.back + place(780, 520, 0.9, cast("pau", { id: "pau9", kind: "tshirt", top: "#7DD3FC", topD: "#38BDF8", shortSleeve: true, redNose: true })) + bed.front;
  HTML.push(scene("s9p", s));
  J(`show("s9p",70.65,0.4); hide("s9",71.1,0.05); sick("pau9",70.6,0.01);
     tl.set("#pau9-faceSpots .spot, #pau9 .pau9-armSpots .spot, #pau9-bodySpots .spot",{opacity:1},70.6);
     cam("s9p-cam",70.7,1.6,780,420,1.5,"sine.inOut"); cough("pau9",71.2,.6);`);
}
{
  let s = DD + `<rect width="1920" height="1080" fill="url(#gTissue)"/>`;
  for (let i = 0; i < 6; i++) {
    const x = i * 330 - 30;
    s += `<rect x="${x}" y="590" width="320" height="560" rx="60" fill="#F4B6C8" stroke="#E07A9A" stroke-width="8"/><ellipse cx="${x + 160}" cy="830" rx="70" ry="58" fill="#9D4EDD"/>`;
    if (i === 2) s += `<rect id="inf9" x="${x}" y="590" width="320" height="560" rx="60" fill="#EF4444" opacity="0"/>`;
  }
  s += `<g transform="translate(790 -100)"><g id="v9">${A.virus(50)}</g></g>`;
  for (let k = 0; k < 6; k++) s += popG(`v9n${k}`, 700 + (k % 3) * 90, 720 + Math.floor(k / 3) * 100, A.virus(20));
  s += `<rect id="al9" width="1920" height="1080" fill="url(#gAlarm)" opacity="0"/>`;
  s += popG("bell9", 960, 260, `<circle r="110" fill="#FDE047" stroke="#B45309" stroke-width="10"/><text y="62" text-anchor="middle" font-family="Archivo Black, Inter" font-size="170" fill="#B91C1C">!</text>`);
  [[-200, 300, 90], [2120, 360, 80], [-200, 820, 70], [2120, 900, 90]].forEach(([x, y, r], i) => { s += `<g transform="translate(${x} ${y})"><g id="w9_${i}">${A.wbc(r, 11 + i)}</g></g>`; });
  HTML.push(scene("s9c", s));
  J(`show("s9c",72.15,0.4); hide("s9p",72.6,0.05);
     tl.to("#v9",{y:760,duration:1.2,ease:"power2.out"},72.4); tl.to("#v9",{y:940,scale:.6,svgOrigin:"0 0",duration:.8},74.3);
     tl.to("#inf9",{opacity:.45,duration:.8},74.9); for(let k=0;k<6;k++) pop("v9n"+k,75.2+k*.1,1);
     pop("bell9",77.1,1); tl.to("#bell9",{rotation:12,svgOrigin:"0 0",duration:.12,yoyo:true,repeat:11,ease:"sine.inOut"},77.5);
     tl.to("#al9",{opacity:1,duration:.4,yoyo:true,repeat:7,ease:"sine.inOut"},77.2);
     tl.to("#w9_0",{x:640,duration:1.6,ease:"power2.out"},79.7); tl.to("#w9_1",{x:-640,duration:1.6,ease:"power2.out"},79.9); tl.to("#w9_2",{x:520,duration:1.6,ease:"power2.out"},80.1); tl.to("#w9_3",{x:-560,duration:1.6,ease:"power2.out"},80.3);`);
}

// ===== S10–S14 · La xarxa del sistema immunitari (81.9 – 150.6)
{
  let s = DD + `<rect width="1920" height="1080" fill="#0B1229"/><circle cx="960" cy="540" r="640" fill="#1E3A8A" opacity=".3"/>`;
  const R = A.rnd(19);
  for (let i = 0; i < 70; i++) s += `<circle cx="${(R() * 1920).toFixed(0)}" cy="${(R() * 1080).toFixed(0)}" r="${(1 + R() * 2.5).toFixed(1)}" fill="#BFDBFE" opacity="${(0.2 + R() * 0.5).toFixed(2)}"/>`;
  const glow = (id, x, y, r) => `<g id="${id}" opacity="0"><circle cx="${x}" cy="${y}" r="${r}" fill="url(#gOrg)"/></g>`;
  let b = `<path d="${A.BODY}" fill="#334155" opacity=".55"/><path d="${A.BODY}" fill="none" stroke="#93C5FD" stroke-width="6"/>`;
  b += `<path id="lym" d="${B.LYMPH}" stroke="#4ADE80" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2600" stroke-dashoffset="2600" opacity=".9"/>`;
  b += glow("gMar", 0, 220, 130) + glow("gThy", 0, -145, 70) + `<g id="gNod" opacity="0">${[[-30,-225],[30,-225],[-104,-150],[104,-150],[-48,70],[48,70],[-20,-10],[20,-10]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="38" fill="url(#gOrg)"/>`).join("")}</g>` + glow("gSpl", 68, -62, 70) + glow("gMal", 0, -238, 50);
  b += `<g id="oMar" opacity=".25">${B.ORG.marrow}</g><g id="oThy" opacity=".25">${B.ORG.thymus}</g><g id="oNod" opacity=".25">${B.ORG.nodes}</g><g id="oSpl" opacity=".25">${B.ORG.spleen}</g><g id="oMal" opacity=".25">${B.ORG.malt}</g>`;
  // cèl·lules que circulen per la xarxa
  const route = [[0, -225], [0, -10], [48, 70], [70, 330], [48, 70], [0, -10], [-48, 70], [-70, 330]];
  for (let i = 0; i < 10; i++) b += `<g transform="translate(0 -225)"><g class="cn" opacity="0"><circle r="9" fill="${i % 2 ? "#60A5FA" : "#4ADE80"}" stroke="#fff" stroke-width="3"/></g></g>`;
  s += `<g transform="translate(960 560)"><g id="sil"><g transform="scale(1.25)">${b}</g></g></g>`;
  // inset
  const IN = { mar: B.boneInset(), thy: B.thymusInset(), nod: B.nodeInset(), spl: B.spleenInset(), mal: B.maltInset() };
  let ins = `<clipPath id="cpIn"><circle r="330"/></clipPath><g clip-path="url(#cpIn)">`;
  for (const [k, v] of Object.entries(IN)) ins += `<g id="in_${k}" opacity="0">${v}</g>`;
  // contingut animat de la medul·la
  ins += `<g id="mx" opacity="0">${popG("stem", 0, 0, B.cell("stem", 70))}
     ${[["rbc", -170, -120, 40], ["wbc", 170, -120, 46], ["plt", -170, 140, 40], ["B", 170, 140, 40]].map(([k, x, y, r], i) => `<g transform="translate(${x} ${y})">${popG("d" + i, 0, 0, B.cell(k, r))}</g>`).join("")}
     ${[[-150, -40], [0, 160], [150, -10]].map(([x, y], i) => popG("bc" + i, x, y, `<circle r="58" fill="none" stroke="#FDE047" stroke-width="6" id="bcr${i}" opacity="0"/>${B.cell("B", 44)}`)).join("")}</g>`;
  ins += `<g id="tx" opacity="0">${[0, 1, 2, 3, 4].map((i) => `<g transform="translate(-220 ${-200 + i * 100})"><g class="tc" id="tc${i}">${B.cell("T", 36)}</g></g>`).join("")}
     ${[0, 1, 2, 3, 4].map((i) => popG("tm" + i, 150, -200 + i * 100, i % 2 === 0 ? `<circle r="26" fill="#22C55E"/><path d="M-12 0 l8 9 l14 -16" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>` : `<circle r="26" fill="#EF4444"/><path d="M-10 -10 L10 10 M10 -10 L-10 10" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`)).join("")}</g>`;
  ins += `<g id="nx" opacity="0">${[0, 1, 2, 3, 4, 5].map((i) => `<g transform="translate(-340 ${-200 + (i % 3) * 200})"><g class="ag" id="ag${i}">${i % 2 ? A.virus(18) : `<circle r="14" fill="#F87171" stroke="#991B1B" stroke-width="4"/>`}</g></g>`).join("")}
     ${[[-60, -60], [70, -40], [0, 90]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><g id="ly${i}">${B.cell(i % 2 ? "T" : "B", 34)}</g></g>`).join("")}${popG("spk9", 0, 0, `<path d="M0 -60 L14 -14 L60 0 L14 14 L0 60 L-14 14 L-60 0 L-14 -14Z" fill="#FDE047"/>`)}</g>`;
  ins += `<g id="sx" opacity="0">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<g transform="translate(-420 ${-40 + (i % 3) * 40})"><g class="sr" id="sr${i}">${i === 3 || i === 6 ? A.virus(22) : A.rbc(26)}</g></g>`).join("")}</g>`;
  ins += `</g><circle r="330" fill="none" stroke="#E2E8F0" stroke-width="14"/>`;
  s += popG("ins", 1340, 520, ins);
  HTML.push(scene("s10", s));

  J(`show("s10",81.85,0.5); hide("s9c",82.4,0.05);
     gsap.set("#sil",{x:0}); cam("s10-cam",82.4,5.0,960,560,1.1,"sine.inOut"); cam("s10-cam",93.6,1.0,960,540,1.0,"sine.inOut");
     tl.to(["#gMar","#gThy","#gNod","#gSpl","#gMal"],{opacity:.7,duration:.35,yoyo:true,repeat:1,stagger:.35},83.2); tl.to("#lym",{strokeDashoffset:0,duration:2.4,ease:"power1.inOut"},87.6);
     tl.to(["#oMar","#oThy","#oNod","#oSpl","#oMal"],{opacity:1,duration:.3,stagger:.2},90.4);
     $$("#s10 .cn").forEach((g,i)=>{ const t=91.6+i*.2; tl.set(g,{opacity:1},t);
       tl.to(g,{keyframes:[${route.slice(1).map(([x, y]) => `{x:${x},y:${y + 225},duration:.5,ease:"none"}`).join(",")}]},t); tl.to(g,{opacity:0,duration:.3},t+3.6); });
     tl.to("#sil",{x:-500,duration:1.2,ease:"power2.inOut"},94.6); pop("ins",95.4,1);
     // medul·la òssia
     tl.to("#gMar",{opacity:1,duration:.5},97.0); tl.to("#in_mar",{opacity:1,duration:.4},95.4); tl.set("#mx",{opacity:1},95.4); chip("c1",97.1,107.8);
     pop("stem",99.0,1); tl.to("#stem",{scale:1.25,svgOrigin:"0 0",duration:.3,yoyo:true,repeat:1},101.4);
     for(let i=0;i<4;i++){ tl.fromTo("#d"+i,{scale:.001},{scale:1,svgOrigin:"0 0",duration:.5,ease:"back.out(2)",immediateRender:false},101.9+i*.2); }
     tl.to(["#d0","#d1","#d2","#d3","#stem"],{opacity:0,duration:.4},104.0);
     for(let i=0;i<3;i++){ pop("bc"+i,104.3+i*.2,1); tl.to("#bcr"+i,{opacity:1,duration:.3},105.6+i*.3); tl.to("#bc"+i,{scale:1.2,svgOrigin:"0 0",duration:.5,ease:"back.out(2)"},105.6+i*.3); }
     chip("c2",104.3,107.8);
     tl.to(["#in_mar","#mx","#gMar"],{opacity:0,duration:.4},107.9);
     // timus
     tl.to("#gThy",{opacity:1,duration:.5},110.4); tl.to("#in_thy",{opacity:1,duration:.4},108.2); tl.set("#tx",{opacity:1},108.2); chip("c3",110.4,117.1);
     $$("#s10 .tc").forEach((g,i)=>{ tl.to(g,{x:300,duration:1.4,ease:"power1.inOut"},113.3+i*.15); pop("tm"+i,114.5+i*.15,1);
       if(i%2===0) tl.to(g,{x:560,duration:.9,ease:"power2.in"},116.3+i*.1); else tl.to(g,{opacity:0,scale:.4,svgOrigin:"0 0",duration:.5},115.6+i*.1); });
     chip("c4",115.3,117.1);
     tl.to(["#in_thy","#tx","#gThy"],{opacity:0,duration:.4},117.2);
     // ganglis
     tl.to(["#oNod","#oSpl","#oMal"],{opacity:.35,duration:.3,yoyo:true,repeat:3,stagger:.25},119.3);
     for(let i=0;i<3;i++) tl.to("#ly"+i,{y:"-=24",duration:.4,yoyo:true,repeat:3,ease:"sine.inOut"},118.4+i*.3);
     tl.to("#gNod",{opacity:1,duration:.5},123.6); tl.to("#in_nod",{opacity:1,duration:.4},117.6); tl.set("#nx",{opacity:1},117.6); chip("c5",123.6,129.9);
     $$("#s10 .ag").forEach((g,i)=>tl.to(g,{x:300+(i%2)*40,y:(1-(i%3))*60,duration:2.2,ease:"power1.inOut"},125.0+i*.15));
     tl.to("#ly0",{x:40,y:40,duration:.6},127.4); tl.to("#ly1",{x:-40,y:20,duration:.6},127.6); pop("spk9",128.0,1); tl.to("#spk9",{scale:.001,svgOrigin:"0 0",duration:.3},129.0);
     tl.to(["#in_nod","#nx","#gNod"],{opacity:0,duration:.35},129.9);
     // melsa
     tl.to("#gSpl",{opacity:1,duration:.5},130.1); tl.to("#in_spl",{opacity:1,duration:.35},130.1); tl.set("#sx",{opacity:1},130.1); chip("c6",130.2,135.2);
     $$("#s10 .sr").forEach((g,i)=>{ const t=130.4+i*.35; if(i===3||i===6){ tl.to(g,{x:400,duration:1.2,ease:"power1.out"},t); tl.to(g,{opacity:0,scale:.3,svgOrigin:"0 0",duration:.4},t+1.2); } else tl.to(g,{x:860,duration:2.4,ease:"none"},t); });
     tl.to(["#in_spl","#sx","#gSpl"],{opacity:0,duration:.35},135.2);
     // MALT
     tl.to("#gMal",{opacity:1,duration:.5},135.4); tl.to("#in_mal",{opacity:1,duration:.35},135.4); chip("c7",135.5,140.9);
     tl.to("#gMal",{opacity:.4,duration:.4,yoyo:true,repeat:3},136.3); tl.to(["#tonL","#tonR"],{scale:1.1,svgOrigin:"0 0",duration:.35,yoyo:true,repeat:3},137.2);
     tl.to(["#tonL","#tonR"],{scale:1.15,svgOrigin:"0 0",duration:.3,yoyo:true,repeat:3},140.1);
     // no treballen sols
     tl.to("#ins",{scale:.001,svgOrigin:"0 0",duration:.4},141.0); tl.to("#sil",{x:0,duration:1.2,ease:"power2.inOut"},141.2);
     tl.to(["#gMar","#gThy","#gNod","#gSpl"],{opacity:.8,duration:.5,stagger:.1},142.0);
     $$("#s10 .cn").forEach((g,i)=>{ const t=144.4+i*.25; tl.set(g,{opacity:1,x:0,y:0},t);
       tl.to(g,{keyframes:[${route.slice(1).map(([x, y]) => `{x:${x},y:${y + 225},duration:.55,ease:"none"}`).join(",")}]},t); });
     cam("s10-cam",146.0,4.4,960,560,1.25,"sine.inOut");
     pop("act10",148.6,1); tl.to("#act10",{scale:1.25,svgOrigin:"0 0",duration:.35,yoyo:true,repeat:3},149.2);`);
  // activació (cèl·lula que brilla al costat del virus)
  HTML[HTML.length - 1] = HTML[HTML.length - 1].replace("</svg></div></div>", `${popG("act10", 1180, 420, `<circle r="120" fill="url(#gOrg)"/>${B.cell("T", 50)}<g transform="translate(110 -30)">${A.virus(30)}</g>`)}</svg></div></div>`);
}

// ===== S15 · Pregunta final (150.6 – 155.6)
{
  let s = DD + A.bedroom() + place(960, 470, 0.95, cast("pau", { id: "pau15", kind: "tshirt", top: "#7DD3FC", topD: "#38BDF8", shortSleeve: true, redNose: true }));
  for (let i = 0; i < 3; i++) s += popG(`q15_${i}`, 1180 + i * 90, 170 - i * 50, `<text text-anchor="middle" font-family="Archivo Black, Inter" font-size="${110 - i * 20}" fill="#7C3AED" stroke="#fff" stroke-width="6" paint-order="stroke">?</text>`);
  HTML.push(scene("s15", s));
  J(`show("s15",150.55,0.5); hide("s10",151.1,0.05); sick("pau15",150.5,0.01);
     tl.set("#pau15-faceSpots .spot, #pau15 .pau15-armSpots .spot, #pau15-bodySpots .spot",{opacity:1},150.5);
     gsap.set(".pau15-iris",{x:6,y:-6});
     rot("#pau15-armR",151.2,.6,-143); rot("#pau15-foreR",151.2,.6,-94);
     for(let i=0;i<3;i++) pop("q15_"+i,151.6+i*.25,1);
     tl.to("#pau15-headP",{rotation:-6,svgOrigin:"0 0",duration:.5},151.7);
     title(152.9);`);
  blinks("pau15", [151.0]);
}
// ---------- parpelleigs ----------
function blinks(p, ts) { ts.forEach((t) => J(`blink("${p}",${t});`)); }

// ---------- capa superior ----------
let ovl = "";
const CH = [
  ["k1", "1a LÍNIA DE DEFENSA", "540px", 70, ""], ["k2", "BARRERA FÍSICA", "50%", 70, ""], ["k3", "Pell", "50%", 330, "pink"],
  ["k4", "Epiteli", "50%", 60, "pink"], ["k5", "Moc", "700px", 60, "green"], ["k6", "Cilis", "1220px", 60, "pink"],
  ["k7", "BARRERA QUÍMICA", "50%", 70, ""], ["k8", "Saliva", "700px", 70, "pink"], ["k9", "IgA", "1220px", 70, ""],
  ["k10", "MICROBIOTA", "50%", 70, "green"],
  ["c1", "Medul·la òssia", "1340px", 920, "pink"], ["c2", "Linfòcits B", "1340px", 70, "blue"], ["c3", "Timus", "1340px", 920, "pink"],
  ["c4", "Linfòcits T", "1340px", 70, "green"], ["c5", "Ganglis limfàtics", "1340px", 920, "green"], ["c6", "Melsa", "1340px", 920, "pink"],
  ["c7", "MALT · Amígdales", "1340px", 920, "pink"],
];
for (const [id, t, l, top, cls] of CH) ovl += `<div class="chip ${cls}" id="${id}" style="left:${l};top:${top}px">${t}</div>`;
ovl += `<div id="title"><div class="t1">QUINES SÓN LES</div><div class="t2">CÈL·LULES DEFENSIVES?</div></div>`;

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
.chip.green{background:#BBF7D0}
.chip.blue{background:#BFDBFE}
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
