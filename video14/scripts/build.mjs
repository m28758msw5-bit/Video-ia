// Genera index.html del vídeo 14 (informació extra: xarampió, vacuna i immunitat col·lectiva). node scripts/build.mjs
import fs from "fs";
import { chr, INK, yAb } from "./cells.mjs";
import { cast } from "./people.mjs";
import * as A from "./art.mjs";
import * as A9 from "./art9.mjs";

const DUR = 84.67;
const T = [];
const J = (s) => T.push(s);
const svg = (inner) => `<svg width="1920" height="1080" viewBox="0 0 1920 1080" xmlns="http://www.w3.org/2000/svg" style="position:absolute;left:0;top:0;overflow:visible">${inner}</svg>`;
const HTML = [];
const scene = (id, inner) => HTML.push(`<div class="sc" id="${id}"><div class="cam" id="${id}-cam">${svg(inner)}</div></div>`);
const at = (x, y, inner, s = 1) => `<g transform="translate(${x} ${y})${s !== 1 ? ` scale(${s})` : ""}">${inner}</g>`;
const mv = (id, x, y, s, inner, op = 1) => `<g transform="translate(${x} ${y})"><g id="mv-${id}"${op !== 1 ? ` opacity="${op}"` : ""}><g transform="scale(${s})">${inner}</g></g></g>`;
const IDS = [];
const C = (id, kind, x, y, s, op = 1, o = {}) => { IDS.push(id); return mv(id, x, y, s, chr(id, kind, o), op); };
const R = (seed) => A.rnd(seed);
const f0 = (n) => n.toFixed(0);

// ---------- peces comunes ----------
const DEFS = A.DEFS + A9.DEFS9 + `<defs>
<linearGradient id="gBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6B2150"/><stop offset=".65" stop-color="#4A1942"/><stop offset="1" stop-color="#3A1235"/></linearGradient>
<linearGradient id="gRoom" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E0F2FE"/><stop offset="1" stop-color="#BAE6FD"/></linearGradient>
<linearGradient id="gLumen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FEF3C7"/><stop offset="1" stop-color="#FDE68A"/></linearGradient>
<linearGradient id="gVes" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B91C1C"/><stop offset=".5" stop-color="#EF4444"/><stop offset="1" stop-color="#B91C1C"/></linearGradient>
</defs>`;
function tissueBg(seed) {
  let s = `<rect width="1920" height="1080" fill="url(#gBg)"/>`;
  const r = R(seed);
  for (let i = 0; i < 20; i++) s += `<path d="M${f0(r() * 2100 - 100)} ${f0(r() * 1080)} q160 ${f0(r() * 80 - 40)} 340 ${f0(r() * 40 - 20)}" stroke="#9D3B76" stroke-width="${f0(6 + r() * 8)}" stroke-linecap="round" fill="none" opacity=".45"/>`;
  for (let i = 0; i < 7; i++) s += `<g opacity=".16" filter="url(#fBlur)">${at(f0(r() * 1920), f0(r() * 1080), A.rbc(30 + r() * 30))}</g>`;
  return s;
}
const VIR = (r = 34) => A.virus(r);
const envelope = (c = "#FDE047") => `<rect x="-32" y="-22" width="64" height="44" rx="6" fill="${c}" stroke="${INK}" stroke-width="4"/><path d="M-32 -22 L0 4 L32 -22" stroke="${INK}" stroke-width="4" fill="none" stroke-linejoin="round"/>`;
const tri = (c = "#EF4444", s = 1) => `<path d="M0 ${-20 * s} L${18 * s} ${12 * s} L${-18 * s} ${12 * s}Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
const star = (c = "#FDE047") => `<path d="M0 -18 L5 -6 L18 -6 L8 2 L12 15 L0 8 L-12 15 L-8 2 L-18 -6 L-5 -6Z" fill="${c}" stroke="${INK}" stroke-width="3"/>`;
function burst(key, x, y, col, t, n = 9) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283 + 0.3;
    s += `<g transform="translate(${x} ${y})"><g id="${key}${i}" opacity="0"><path d="M-14 -10 L16 -6 L8 16 L-12 10Z" fill="${col}" stroke="${INK}" stroke-width="3"/></g></g>`;
    J(`tl.set("#${key}${i}",{opacity:1},${t});tl.to("#${key}${i}",{x:${f0(Math.cos(a) * 170)},y:${f0(Math.sin(a) * 150)},rotation:${(i % 2 ? 1 : -1) * 200},duration:.9,ease:"power2.out"},${t});tl.to("#${key}${i}",{opacity:0,duration:.35},${t + 0.6});`);
  }
  return s;
}
function shoot(key, x0, y0, x1, y1, t, n = 6, col = "#DC2626") {
  let s = "";
  for (let i = 0; i < n; i++) {
    s += `<g transform="translate(${x0} ${y0})"><circle id="${key}${i}" r="10" fill="${col}" stroke="#7F1D1D" stroke-width="3" opacity="0"/></g>`;
    const dy = (i - n / 2) * 14;
    J(`tl.set("#${key}${i}",{opacity:1},${t + i * 0.07});tl.to("#${key}${i}",{x:${x1 - x0},y:${y1 - y0 + dy},duration:.45,ease:"power1.in"},${t + i * 0.07});tl.to("#${key}${i}",{opacity:0,duration:.1},${t + i * 0.07 + 0.45});`);
  }
  return s;
}
const go = (id, t, d, x, y, ease = "power2.inOut", extra = "") => J(`tl.to("#mv-${id}",{x:${x},y:${y},duration:${d},ease:"${ease}"${extra}},${t});`);
const popIn = (id, t, from = 0.3) => J(`tl.fromTo("#mv-${id}",{opacity:0,scale:${from}},{opacity:1,scale:1,duration:.5,ease:"back.out(2)",immediateRender:false},${t});`);
const fade = (sel, t, o, d = 0.4) => J(`tl.to(${JSON.stringify(sel)},{opacity:${o},duration:${d}},${t});`);
const hop = (id, t) => J(`hop("${id}",${t});`);
const glowC = (id, x, y, r = 120) => `<g transform="translate(${x} ${y})"><circle id="${id}" r="${r}" fill="url(#gGlow)" opacity="0"/></g>`;
// pantalles: [id, inici, final]
const SC = [];
const sceneT = (id, a, b) => SC.push([id, a, b]);
// xips HTML
let ovl = "";
const CH = [];
function chipH(id, text, x, y, a, b, cls = "") { ovl += `<div class="chip ${cls}" id="${id}" style="left:${x}px;top:${y}px">${text}</div>`; CH.push([id, a, b]); }

const angry = (k, t) => J(`tl.to("#${k}-browL",{rotation:22,duration:.2},${t});tl.to("#${k}-browR",{rotation:-22,duration:.2},${t});`);
const sad = (k, t) => J(`tl.to("#${k}-browL",{rotation:-16,duration:.3},${t});tl.to("#${k}-browR",{rotation:16,duration:.3},${t});`);
const MIC = (i, r = 30) => [A9.bacterium(r, false, i + 2), A9.microbe(r, i + 3), VIR(r)][i % 3];
const crack = `<path d="M-10 -95 L12 -40 L-14 0 L16 50 L-4 100" stroke="${INK}" stroke-width="9" fill="none" stroke-linejoin="round"/>`;
// ---------- format «informació extra»: fons blanc ----------
const WHITE = `<rect width="1920" height="1080" fill="#FFFFFF"/>`;
const FLOOR = `<rect y="880" width="1920" height="4" fill="#E2E8F0"/>`;
const pIcon = (skin = "#F2C29B", col = "#38BDF8", hair = "#5A3A22", sadF = false) =>
  `<path d="M-56 40 Q-56 -30 0 -30 Q56 -30 56 40Z" fill="${col}" stroke="${INK}" stroke-width="5"/><circle cy="-70" r="38" fill="${skin}" stroke="${INK}" stroke-width="5"/><path d="M-38 -76 Q-36 -112 0 -112 Q36 -112 38 -76 Q16 -94 -38 -76Z" fill="${hair}"/><circle cx="-13" cy="-68" r="5" fill="${INK}"/><circle cx="13" cy="-68" r="5" fill="${INK}"/><path d="${sadF ? "M-12 -44 Q0 -52 12 -44" : "M-12 -50 Q0 -42 12 -50"}" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
const SKINS = ["#F2C29B", "#C68B59", "#8D5524", "#FAD7B5", "#E0A878"];
const COLS = ["#38BDF8", "#F472B6", "#34D399", "#FBBF24", "#A78BFA", "#FB923C", "#60A5FA"];
const HAIRS = ["#5A3A22", "#1F140E", "#8B3A1E", "#D4A017", "#3E2716"];
const thermo = (id, col) => `<rect x="-34" y="-270" width="68" height="500" rx="34" fill="#fff" stroke="${INK}" stroke-width="8"/>${[...Array(8)].map((_, i) => `<path d="M34 ${-200 + i * 50} h-18" stroke="${INK}" stroke-width="4"/>`).join("")}<g id="${id}"><rect x="-16" y="-240" width="32" height="470" rx="16" fill="${col}"/></g><circle cy="250" r="62" fill="${col}" stroke="${INK}" stroke-width="8"/>`;
let sy = `<rect x="-260" y="-48" width="420" height="96" rx="16" fill="#E0F2FE" stroke="${INK}" stroke-width="7"/><rect x="-250" y="-38" width="400" height="76" rx="10" fill="#A5F3FC"/>`;
for (let i = 0; i < 6; i++) sy += `<path d="M${-200 + i * 60} -48 v26" stroke="${INK}" stroke-width="5"/>`;
sy += `<path d="M160 -20 H220 V20 H160Z" fill="#CBD5E1" stroke="${INK}" stroke-width="6"/><path d="M220 -5 H340 L346 0 L340 5 H220Z" fill="#94A3B8" stroke="${INK}" stroke-width="4"/><rect x="-420" y="-14" width="170" height="28" fill="#64748B" stroke="${INK}" stroke-width="5"/><rect x="-450" y="-56" width="30" height="112" rx="8" fill="#64748B" stroke="${INK}" stroke-width="5"/>`;
const TXT = (x, y, t, size = 44, col = INK, anchor = "middle") => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="Archivo Black" font-size="${size}" fill="${col}">${t}</text>`;

// =============== S1 · Xarampió molt contagiós (0–3.6) ===============
{
  let s = WHITE + mv("v1", 960, 560, 1, VIR(120), 0);
  scene("s1", DEFS + s);
  sceneT("s1", 0, 3.6);
  popIn("v1", 0.5);
  J(`tl.to("#mv-v1",{rotation:12,duration:.5,yoyo:true,repeat:3,ease:"sine.inOut"},1.1);`);
  chipH("cXar", "Xarampió", 960, 160, 0.4, 3.5, "big");
  chipH("cCon", "Molt contagiós", 960, 860, 2.0, 3.5, "red");
}

// =============== S2 · Fins a 2 h a l'aire (3.6–11.9) ===============
{
  let s = WHITE + `<rect x="240" y="250" width="1440" height="650" rx="20" fill="#F8FAFC" stroke="${INK}" stroke-width="8"/><rect x="244" y="780" width="1432" height="116" fill="#E2E8F0"/>`;
  s += `<rect x="1470" y="520" width="150" height="360" fill="#334155"/>`;
  s += `<g transform="translate(1620 520)"><g id="door"><rect x="-150" y="0" width="150" height="360" fill="#B45309" stroke="${INK}" stroke-width="7"/><circle cx="-126" cy="190" r="10" fill="#FDE047" stroke="${INK}" stroke-width="4"/></g></g>`;
  // rellotge de paret
  s += `<g transform="translate(520 420)"><circle r="92" fill="#fff" stroke="${INK}" stroke-width="9"/>${[...Array(12)].map((_, i) => `<path d="M0 -78 v14" stroke="${INK}" stroke-width="5" transform="rotate(${i * 30})"/>`).join("")}<path d="M0 0 V-40" stroke="${INK}" stroke-width="9" stroke-linecap="round" id="ckH"/><path id="ckM" d="M0 0 V-66" stroke="#DC2626" stroke-width="6" stroke-linecap="round"/><circle r="9" fill="${INK}"/></g>`;
  s += `<g transform="translate(520 580)"><g id="ck2" opacity="0">${TXT(0, 0, "2 h", 64, "#DC2626")}</g></g>`;
  s += mv("am2", 900, 520, 0.55, cast("amic", { id: "am2" }));
  const FV = [[760, 330], [880, 430], [1010, 340], [1120, 470], [1240, 360], [1350, 470], [960, 580], [1180, 620], [1400, 330], [820, 640]];
  FV.forEach(([x, y], i) => (s += mv(`fv${i}`, x, y, 1, VIR(18), 0)));
  scene("s2", DEFS + s);
  sceneT("s2", 3.5, 11.9);
  J(`tl.to("#am2-body",{x:6,duration:.08,yoyo:true,repeat:5},4.3);`);
  FV.forEach(([x, y], i) => {
    const t = 4.5 + i * 0.22;
    J(`tl.fromTo("#mv-fv${i}",{opacity:0,x:${960 - x},y:${470 - y},scale:.3},{opacity:1,x:0,y:0,scale:1,duration:1.1,ease:"power2.out",immediateRender:false},${t.toFixed(2)});tl.to("#mv-fv${i}",{y:${i % 2 ? 16 : -16},duration:1.2,yoyo:true,repeat:4,ease:"sine.inOut"},${(t + 1.15).toFixed(2)});`);
  });
  J(`rot("#ckM",7.8,1.2,720,"power1.inOut");rot("#ckH",7.8,1.2,60,"power1.inOut");tl.fromTo("#ck2",{opacity:0,scale:.4},{opacity:1,scale:1,duration:.4,ease:"back.out(2.5)",immediateRender:false},8.5);`);
  J(`tl.to("#door",{scaleX:.22,duration:.5,ease:"power2.out"},9.3);tl.to("#mv-am2",{x:640,duration:1.5,ease:"power1.inOut"},9.5);tl.to("#am2-body",{y:-14,duration:.19,yoyo:true,repeat:7},9.5);tl.to("#mv-am2",{opacity:0,duration:.35},10.8);tl.to("#door",{scaleX:1,duration:.4,ease:"power2.in"},11.2);`);
  chipH("cAire", "Fins a 2 hores a l'aire", 960, 140, 7.8, 11.85, "big");
}

// =============== S3 · Contagiós abans de les taques (11.9–21.0) ===============
{
  let s = WHITE;
  s += `<path d="M260 900 H1650" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M1640 880 L1676 900 L1640 920Z" fill="${INK}"/>`;
  s += `<g id="cbar" opacity="0"><rect x="700" y="884" width="950" height="32" rx="16" fill="#EF4444" opacity=".55"/>${TXT(1000, 860, "Contagiós", 40, "#DC2626")}</g>`;
  s += `<g transform="translate(1260 900)"><g id="tq" transform="scale(0.001)"><circle r="30" fill="#FECACA" stroke="${INK}" stroke-width="6"/><circle cx="-9" cy="-6" r="7" fill="#D93B3B"/><circle cx="9" cy="4" r="6" fill="#D93B3B"/><circle cx="-3" cy="12" r="5" fill="#D93B3B"/>${TXT(0, 86, "Taques", 40)}</g></g>`;
  s += mv("am3", 450, 433, 0.5, cast("amic", { id: "am3", redNose: false }));
  s += mv("pa3", 960, 433, 0.5, cast("pau", { id: "pa3" }));
  s += mv("ma3", 1470, 433, 0.5, cast("mare", { id: "ma3" }));
  for (let i = 0; i < 6; i++) { const L = i < 3; s += mv(`tv${i}`, L ? 470 + (i - 1) * 50 : 1450 + (i - 4) * 50, 300 + (i % 3) * 30, 1, VIR(16), 0); }
  scene("s3", DEFS + s);
  sceneT("s3", 11.8, 21.0);
  J(`tl.fromTo("#cbar",{opacity:0,scaleX:0,svgOrigin:"700 900"},{opacity:1,scaleX:1,svgOrigin:"700 900",duration:1.2,ease:"power2.out",immediateRender:false},12.6);tl.to("#tq",{scale:1,svgOrigin:"0 0",duration:.45,ease:"back.out(2.5)"},14.5);`);
  for (let i = 0; i < 6; i++) {
    const L = i < 3, tx = L ? 470 + (i - 1) * 50 : 1450 + (i - 4) * 50, ty = 300 + (i % 3) * 30, t = 16.6 + (i % 3) * 0.2 + (L ? 0 : 0.1);
    J(`tl.fromTo("#mv-tv${i}",{opacity:0,x:${960 - tx},y:${398 - ty},scale:.3},{opacity:1,x:0,y:0,scale:1,duration:1.0,ease:"power2.out",immediateRender:false},${t.toFixed(2)});tl.to("#mv-tv${i}",{opacity:0,scale:.2,duration:.5},${(19.8 + i * 0.05).toFixed(2)});`);
  }
  J(`tl.to("#pa3-body",{x:5,duration:.08,yoyo:true,repeat:5},16.4);tl.to(["#am3-sick","#ma3-sick"],{opacity:1,duration:.6},20.0);`);
  chipH("cAbans", "Contagiós abans de les taques", 960, 120, 13.2, 20.9, "red");
}

// =============== S4 · Triple vírica (21.0–39.5) ===============
{
  let s = WHITE + mv("syr", 960, 520, 1.3, sy, 0);
  s += `<g id="bars" opacity="0"><path d="M760 260 H1560" stroke="#94A3B8" stroke-width="5" stroke-dasharray="18 14"/>${TXT(1580, 274, "100 %", 36, "#64748B", "start")}<path d="M740 860 H1560" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
  s += `<g id="bar1"><rect x="800" y="${860 - 558}" width="220" height="558" rx="14" fill="#60A5FA" stroke="${INK}" stroke-width="7"/></g><g id="bar2"><rect x="1240" y="${860 - 582}" width="220" height="582" rx="14" fill="#22C55E" stroke="${INK}" stroke-width="7"/></g>`;
  s += `<g id="n1" opacity="0">${TXT(910, 380, "93 %", 64, "#fff")}</g><g id="n2" opacity="0">${TXT(1350, 356, "97 %", 64, "#fff")}</g>`;
  s += `<g id="l1" opacity="0">${TXT(910, 930, "1 dosi", 44)}</g><g id="l2" opacity="0">${TXT(1350, 930, "2 dosis", 44)}</g></g>`;
  s += `<g transform="translate(1560 430)"><g id="ok4" transform="scale(0.001)"><circle r="46" fill="#22C55E" stroke="${INK}" stroke-width="7"/><path d="M-20 0 L-5 16 L22 -16" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
  scene("s4", DEFS + s);
  sceneT("s4", 20.9, 39.5);
  J(`tl.fromTo("#mv-syr",{opacity:0,scale:.3,rotation:-20},{opacity:1,scale:1,rotation:0,duration:.7,ease:"back.out(1.8)",immediateRender:false},21.4);`);
  J(`tl.to("#mv-syr",{x:-560,y:60,scale:.5,rotation:-35,duration:.9,ease:"power2.inOut"},26.6);tl.to("#bars",{opacity:1,duration:.4},26.9);`);
  J(`tl.fromTo("#bar1",{scaleY:0,svgOrigin:"910 860"},{scaleY:1,svgOrigin:"910 860",duration:2.0,ease:"power2.out",immediateRender:true},27.3);tl.to(["#n1","#l1"],{opacity:1,duration:.4},29.3);`);
  J(`tl.fromTo("#bar2",{scaleY:0,svgOrigin:"1350 860"},{scaleY:1,svgOrigin:"1350 860",duration:2.6,ease:"power2.out",immediateRender:true},32.2);tl.to(["#n2","#l2"],{opacity:1,duration:.4},35.0);`);
  J(`tl.to("#ok4",{scale:1,svgOrigin:"0 0",duration:.45,ease:"back.out(2.5)"},37.1);`);
  chipH("cTV", "Triple vírica", 960, 120, 21.9, 36.2, "big");
  chipH("cPauta", "Completar la pauta", 960, 120, 36.4, 39.4, "big");
}

// =============== S5 · No és el 100 % (39.5–46.9) ===============
{
  let s = WHITE + FLOOR + mv("pa5", 1420, 520, 0.55, cast("pau", { id: "pa5" }));
  s += mv("sh5", 1000, 560, 1, A9.shield(170) + `<path d="M-6 -150 L14 -100 L-8 -60 L10 -20" stroke="${INK}" stroke-width="8" fill="none" stroke-linejoin="round"/>`, 0);
  s += mv("v5", 180, 400, 1, VIR(40), 0);
  scene("s5", DEFS + s);
  sceneT("s5", 39.4, 46.9);
  popIn("sh5", 39.9);
  J(`tl.to("#mv-v5",{opacity:1,duration:.3},43.6);tl.to("#mv-v5",{x:620,duration:1.0,ease:"power1.in"},43.7);tl.to("#mv-v5",{x:560,duration:.3,ease:"power1.out"},44.7);tl.to("#mv-v5",{x:820,scale:.5,duration:.5,ease:"power1.inOut"},45.2);tl.to("#mv-v5",{x:1220,y:-10,scale:.8,duration:.6,ease:"power1.out"},45.7);`);
  J(`tl.to("#pa5-sick",{opacity:.8,duration:.5},46.1);`); sad("pa5", 46.1);
  chipH("c100", "No és el 100 %", 960, 120, 40.3, 46.8, "red");
}

// =============== S6 · Malaltia més lleu (46.9–53.1) ===============
{
  let s = WHITE;
  s += at(780, 520, thermo("mL", "#EF4444")) + at(1200, 520, thermo("mR", "#22C55E"));
  s += at(470, 560, pIcon(SKINS[2], "#94A3B8", HAIRS[1], true), 1.7) + TXT(470, 740, "Sense vacuna", 38, "#64748B");
  s += at(1510, 560, pIcon(SKINS[0], "#F97316", HAIRS[0]) + `<g transform="translate(46 4)">${A9.shield(28)}</g>`, 1.7) + TXT(1510, 740, "Vacunat", 38, "#64748B");
  scene("s6", DEFS + s);
  sceneT("s6", 46.8, 53.1);
  J(`gsap.set(["#mL","#mR"],{scaleY:.12,svgOrigin:"0 230"});tl.to("#mL",{scaleY:1,svgOrigin:"0 230",duration:2.0,ease:"power2.out"},47.6);tl.to("#mR",{scaleY:.42,svgOrigin:"0 230",duration:2.0,ease:"power2.out"},47.9);`);
  chipH("cLleu", "Malaltia més lleu", 960, 120, 49.4, 53.0, "big");
  chipH("cComp", "Menys complicacions", 960, 900, 50.9, 53.0, "red");
}

// =============== S7 · La memòria ajuda a controlar-la (53.1–61.0) ===============
{
  let s = WHITE + C("mc", "b", 700, 600, 0.95) + mv("mcs", 790, 420, 1.6, star(), 1);
  s += mv("v7", 1300, 560, 1, VIR(70));
  s += `<g transform="translate(1300 560)"><circle id="ring7" r="105" fill="none" stroke="#16A34A" stroke-width="9" stroke-dasharray="20 14" opacity="0"/></g>`;
  for (let i = 0; i < 5; i++) s += mv(`ab${i}`, 1240, 500 + i * 30, 1, yAb(1.1, "#F59E0B", 90), 0);
  scene("s7", DEFS + s);
  sceneT("s7", 53.0, 61.0);
  J(`tl.to("#mv-v7",{x:-120,duration:.8,ease:"power2.out"},55.4);tl.to("#mv-v7",{rotation:15,duration:.3,yoyo:true,repeat:3},55.6);`);
  angry("mc", 56.0);
  for (let i = 0; i < 5; i++) J(`tl.fromTo("#mv-ab${i}",{opacity:1,x:${-440},y:${80 - i * 30}},{x:${-150 + (i - 2) * 6},y:0,duration:.55,ease:"power1.in",immediateRender:false},${(58.6 + i * 0.12).toFixed(2)});tl.to("#mv-ab${i}",{opacity:0,duration:.3},${(59.5 + i * 0.05).toFixed(2)});`);
  J(`tl.to("#mv-v7",{x:0,scale:.45,duration:.7,ease:"back.in(1.5)"},59.4);tl.fromTo("#ring7",{opacity:0,scale:2},{opacity:1,scale:1,svgOrigin:"0 0",duration:.5,ease:"back.out(2)",immediateRender:false},59.8);`);
  chipH("cMem", "Memòria immunològica", 960, 120, 54.2, 60.9, "big");
  chipH("cCtrl", "Controla la infecció", 960, 900, 59.0, 60.9, "red");
}

// =============== S8 · El virus circula menys (61.0–73.4) ===============
{
  let s = WHITE;
  const GX = (c) => 330 + c * 180, GY = (r) => 420 + r * 210;
  const NOSH = new Set(["0-6", "2-4", "1-7"]);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) {
    const k = r * 8 + c;
    s += at(GX(c), GY(r), pIcon(SKINS[k % 5], COLS[k % 7], HAIRS[(k * 3) % 5]), 1.05);
    if (!NOSH.has(`${r}-${c}`)) s += mv(`g${r}${c}`, GX(c) + 44, GY(r) + 6, 1, A9.shield(28), 0);
  }
  s += mv("v8", -100, 520, 1, VIR(26), 0);
  scene("s8", DEFS + s);
  sceneT("s8", 60.9, 73.4);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) if (!NOSH.has(`${r}-${c}`)) popIn(`g${r}${c}`, +(65.4 + (r * 8 + c) * 0.06).toFixed(2));
  const path = [[0, 1], [1, 0], [2, 1], [1, 2], [0, 3], [1, 4], [2, 3]];
  J(`tl.to("#mv-v8",{opacity:1,duration:.2},68.0);`);
  let t = 68.1;
  path.forEach(([c, r], i) => {
    const x = GX(c) + 100, y = GY(r) - 40;
    J(`tl.to("#mv-v8",{x:${x + 100},y:${y - 520},duration:.42,ease:"power1.in"},${t.toFixed(2)});tl.to("#mv-v8",{x:${x + 70},y:${y - 560},duration:.22,ease:"power1.out"},${(t + 0.42).toFixed(2)});`);
    t += 0.66;
  });
  J(`tl.to("#mv-v8",{x:${GX(5) + 160},y:${GY(1) - 620},scale:.5,opacity:0,duration:.8,ease:"power1.in"},${t.toFixed(2)});`);
  chipH("cPob", "Població immunitzada", 960, 120, 66.3, 73.3, "big");
  chipH("cCirc", "El virus circula menys", 960, 920, 68.9, 73.3, "red");
}

// =============== S9 · Immunitat col·lectiva (73.4–84.67) ===============
{
  let s = WHITE;
  s += `<g id="dome" opacity="0"><path d="M180 900 A780 640 0 0 1 1740 900 Z" fill="#22C55E" fill-opacity=".12" stroke="#16A34A" stroke-width="10"/></g>`;
  s += `<path d="M140 900 H1780" stroke="#E2E8F0" stroke-width="6"/>`;
  for (let i = 0; i < 8; i++) {
    const [x, y] = [[560, 520], [760, 520], [1160, 520], [1360, 520], [440, 820], [700, 820], [1220, 820], [1480, 820]][i];
    s += mv(`r${i}`, f0(x), f0(y), 1.25, pIcon(SKINS[i % 5], COLS[i % 7], HAIRS[(i * 2) % 5]) + `<g transform="translate(46 6)">${A9.shield(28)}</g>`, 0);
  }
  s += mv("pat", 960, 650, 1.9, pIcon("#F5D0B5", "#CBD5E1", HAIRS[2], true), 0);
  s += `<g id="lbl9" opacity="0">${TXT(960, 790, "Immunodeficiència", 38, "#64748B")}</g>`;
  s += mv("v9", 2050, 520, 1, VIR(30));
  scene("s9", DEFS + s);
  sceneT("s9", 73.3, DUR);
  popIn("pat", 73.8);
  for (let i = 0; i < 8; i++) popIn(`r${i}`, +(74.4 + i * 0.15).toFixed(2));
  J(`tl.to("#lbl9",{opacity:1,duration:.4},79.4);tl.fromTo("#dome",{opacity:0,scale:.2,svgOrigin:"960 900"},{opacity:1,scale:1,svgOrigin:"960 900",duration:.9,ease:"back.out(1.5)",immediateRender:false},81.3);`);
  J(`tl.to("#mv-v9",{x:-400,y:20,duration:.7,ease:"power1.in"},82.2);tl.to("#mv-v9",{x:-160,y:-80,rotation:200,duration:.6,ease:"power2.out"},82.9);tl.to("#mv-v9",{x:150,y:-260,opacity:0,duration:.8,ease:"power1.in"},83.5);`);
  chipH("cProt", "Protegeix qui no es pot vacunar", 960, 120, 74.3, 81.1, "red");
  chipH("cCol", "Immunitat col·lectiva", 960, 120, 82.6, DUR, "big");
}

// ---------- pestanya «Informació extra» ----------
ovl += `<div id="tab"><span class="ic">i</span>INFORMACIÓ EXTRA</div><div id="tabLine"></div>`;
J(`tl.fromTo("#tab",{y:-160},{y:0,duration:.7,ease:"bounce.out",immediateRender:true},0.15);tl.fromTo("#tabLine",{scaleX:0},{scaleX:1,duration:.6,ease:"power2.out",immediateRender:true},0.1);`);
// ---------- pantalles i xips ----------
J(`gsap.set("#s1",{opacity:1});`);
SC.forEach(([id, a, b], i) => { if (i) J(`tl.to("#${id}",{opacity:1,duration:.4},${a});`); if (i < SC.length - 1) J(`tl.to("#${id}",{opacity:0,duration:.4},${b});`); });
CH.forEach(([id, a, b]) => J(`chip("${id}",${a},${Math.min(b, DUR)});`));
IDS.forEach((id, i) => { const r = R(100 + i); for (let t = r() * 3; t < DUR; t += 2.5 + r() * 3) if (id !== "s6s" || t > 61.5) J(`blink("${id}",${t.toFixed(2)});`); });

const RUNTIME = `
const tl = gsap.timeline({ paused: true });
const $$ = (s) => Array.from(document.querySelectorAll(s));
gsap.set($$("svg g[id], svg circle[id], svg path[id]"),{svgOrigin:"0 0"});
function cam(id,t,d,x,y,s,ease){ if(s>=1){ x=Math.min(Math.max(x,960/s),1920-960/s); y=Math.min(Math.max(y,540/s),1080-540/s); } tl.to("#"+id,{x:960-x*s,y:540-y*s,scale:s,duration:d,ease:ease||"power2.inOut"},t); }
function rot(sel,t,d,deg,ease){ tl.to(sel,{rotation:deg,svgOrigin:"0 0",duration:d,ease:ease||"power2.inOut"},t); }
function hop(p,t){ tl.to("#"+p+"-body",{y:-36,duration:.16,ease:"power1.out"},t); tl.to("#"+p+"-body",{y:0,duration:.2,ease:"bounce.out"},t+.16); }
function blink(p,t){ const l=["#"+p+"-lidL .lidS","#"+p+"-lidR .lidS"]; tl.to(l,{scaleY:1,svgOrigin:"0 0",duration:.07},t); tl.to(l,{scaleY:.001,svgOrigin:"0 0",duration:.09},t+.1); }
function chip(id,t0,t1){ tl.fromTo("#"+id,{opacity:0,scale:.6},{opacity:1,scale:1,duration:.4,ease:"back.out(2.2)",immediateRender:false},t0); tl.to("#"+id,{opacity:0,duration:.3},t1-.3); }
`;
const CSS = `
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1920px;height:1080px;overflow:hidden;background:#000}
#root{position:absolute;inset:0;overflow:hidden;background:#fff;font-family:Nunito,Inter,sans-serif}
.sc{position:absolute;inset:0;opacity:0;overflow:hidden}
.cam{position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:0 0}
#ovl{position:absolute;inset:0;pointer-events:none}
.chip{position:absolute;transform:translateX(-50%);opacity:0;font:400 46px "Archivo Black",Inter,sans-serif;color:#1E293B;background:#fff;padding:8px 32px;border-radius:999px;border:6px solid #1E293B;box-shadow:0 8px 0 rgba(15,23,42,.3);white-space:nowrap}
.chip.big{font-size:62px;background:#FDE047;padding:10px 42px}
.chip.red{font-size:58px;background:#FCA5A5}
#tab{position:absolute;left:56px;top:0;display:flex;align-items:center;gap:16px;font:400 42px "Archivo Black",Inter,sans-serif;color:#1E293B;background:#FDE047;padding:18px 38px 20px 24px;border:6px solid #1E293B;border-top:none;border-radius:0 0 28px 28px;box-shadow:0 6px 0 rgba(15,23,42,.18);letter-spacing:1px}
#tab .ic{width:58px;height:58px;border-radius:50%;background:#2563EB;color:#fff;border:5px solid #1E293B;display:flex;align-items:center;justify-content:center;font:400 30px "Archivo Black",Inter,sans-serif}
#tabLine{position:absolute;left:0;top:0;width:1920px;height:10px;background:#FDE047;border-bottom:4px solid #1E293B;transform-origin:0 0}
`;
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
${RUNTIME}
${T.join("\n")}
window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
</script>
</body>
</html>`;
fs.writeFileSync(new URL("../index.html", import.meta.url), html);
console.log("index.html", (html.length / 1024).toFixed(0) + " KB", T.length, "instr.");
