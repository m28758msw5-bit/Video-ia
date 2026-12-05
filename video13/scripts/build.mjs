// Genera index.html del vídeo 13 (quan el sistema immunitari falla). node scripts/build.mjs
import fs from "fs";
import { chr, INK, yAb } from "./cells.mjs";
import { cast } from "./people.mjs";
import * as A from "./art.mjs";
import * as A9 from "./art9.mjs";

const DUR = 135.38;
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
// =============== S1 · No sempre funciona (0–11.4) ===============
{
  let s = tissueBg(41);
  s += C("a1", "ly", 380, 600, 0.85) + C("a2", "neu", 960, 600, 0.85) + C("a3", "cd8", 1430, 600, 0.75) + C("a4", "self", 1720, 640, 0.55);
  s += shoot("a3g", 1500, 620, 1680, 640, 10.0) + `<g transform="translate(1720 640)"><circle id="a4hit" r="70" fill="#EF4444" opacity="0"/></g>`;
  s += `<g transform="translate(960 380)"><g id="a2sh" transform="scale(0.001)"><text text-anchor="middle" font-family="Archivo Black" font-size="90" fill="#FDE047" stroke="${INK}" stroke-width="5">!!!</text></g></g>`;
  scene("s1", DEFS + s);
  sceneT("s1", 0, 11.4);
  J(`hop("a1",0.6);hop("a2",0.8);hop("a3",1.0);rot("#a1-armR",1.2,.3,-90);rot("#a2-armR",1.3,.3,-90);rot("#a3-armR",1.4,.3,-90);rot(["#a1-armR","#a2-armR","#a3-armR"],2.6,.3,0);`);
  J(`tl.to(["#a1-lidL .lidS","#a1-lidR .lidS"],{scaleY:.6,svgOrigin:"0 0",duration:.4},6.6);tl.to("#mv-a1",{scale:.85,y:30,duration:.6},6.6);rot("#a1-armL",6.6,.5,-30);rot("#a1-armR",6.6,.5,30);`);
  angry("a2", 7.5); J(`tl.to("#a2-body",{x:10,duration:.06,yoyo:true,repeat:15},7.6);tl.to("#a2sh",{scale:1,svgOrigin:"0 0",duration:.3,ease:"back.out(3)"},7.7);tl.set("#a2-mouthC",{opacity:0},7.6);tl.to("#a2-mouthO",{scaleY:1,svgOrigin:"0 0",duration:.15},7.6);`);
  angry("a3", 8.8); J(`tl.to(".a3-iris",{x:8,duration:.2},8.8);tl.to("#mv-a3",{x:110,duration:.6},9.0);tl.to("#a4hit",{opacity:.6,duration:.15,yoyo:true,repeat:3},10.5);`); sad("a4", 10.5);
  chipH("cSI", "Sistema immunitari", 960, 80, 0.6, 5.2, "big");
  chipH("cNo", "No sempre funciona bé", 960, 80, 5.3, 11.2, "red");
  chipH("cIns", "Insuficient", 380, 880, 6.8, 11.2); chipH("cExc", "Excessiva", 960, 880, 7.6, 11.2); chipH("cCon", "Contra el propi cos", 1560, 880, 8.9, 11.2);
}
// =============== S2 · Tres grups (11.3–20.5) ===============
{
  let s = tissueBg(42);
  const card = (x, inner) => `<rect x="${x - 250}" y="210" width="500" height="560" rx="40" fill="#fff" stroke="${INK}" stroke-width="8"/>${at(x, 470, inner)}`;
  const flower = `<g>${[0, 1, 2, 3, 4].map((i) => `<ellipse cx="0" cy="-60" rx="34" ry="56" fill="#F9A8D4" stroke="${INK}" stroke-width="5" transform="rotate(${i * 72})"/>`).join("")}<circle r="40" fill="#FDE047" stroke="${INK}" stroke-width="5"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<circle cx="${f0(120 + i * 14)}" cy="${f0(-60 + (i % 3) * 30)}" r="8" fill="#FACC15"/>`).join("")}</g>`;
  s += `<g id="k1" opacity="0">${card(380, `<g transform="scale(1.4)">${A9.shield(100)}${crack}</g>`)}</g>`;
  s += `<g id="k2" opacity="0">${card(960, flower)}</g>`;
  s += `<g id="k3" opacity="0">${card(1540, `${at(-80, 0, chr("k3l", "ly"), 0.6)}${at(110, 20, chr("k3s", "self"), 0.55)}`)}</g>`;
  IDS.push("k3l", "k3s");
  scene("s2", DEFS + s);
  sceneT("s2", 11.3, 20.5);
  [["k1", 15.4], ["k2", 16.7], ["k3", 18.2]].forEach(([id, t]) => J(`tl.fromTo("#${id}",{opacity:0,y:60},{opacity:1,y:0,duration:.5,ease:"back.out(1.8)",immediateRender:false},${t});`));
  angry("k3l", 18.6); sad("k3s", 18.8);
  chipH("cTres", "3 grans grups", 960, 70, 12.8, 20.3, "big");
  chipH("cG1", "Immunodeficiències", 380, 800, 15.5, 20.3); chipH("cG2", "Hipersensibilitats", 960, 800, 16.8, 20.3); chipH("cG3", "Autoimmunitàries", 1540, 800, 18.3, 20.3);
}
// =============== S3 · Immunodeficiències (20.4–33.0) ===============
{
  let s = tissueBg(43);
  const xs = [260, 520, 780, 1040, 1300];
  xs.forEach((x, i) => { if (i === 1 || i === 3) s += `<circle id="gap${i}" cx="${x}" cy="580" r="80" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="16 14" opacity="0"/>`; else s += C(`d${i}`, ["neu", "mac", "nk", "b", "cd8"][i], x, 580, i === 1 ? 0.45 : 0.6); });
  s += C("d1", "mac", 520, 580, 0.45) + C("d3", "b", 1040, 580, 0.6);
  for (let i = 0; i < 6; i++) s += mv(`im${i}`, 1700 + (i % 3) * 70, 380 + i * 70, 1, MIC(i, 28));
  scene("s3", DEFS + s);
  sceneT("s3", 20.4, 33.0);
  J(`tl.to(["#mv-d1","#mv-d3"],{opacity:0,scale:.3,duration:.5},24.6);tl.to(["#gap1","#gap3"],{opacity:1,duration:.4},25.0);`);
  ["d0", "d2", "d4"].forEach((k) => sad(k, 26.6));
  for (let i = 0; i < 6; i++) { const gx = i % 2 ? 1040 : 520; const x1 = gx - 1700 - (i % 3) * 70, y1 = 580 - 380 - i * 70; J(`tl.to("#mv-im${i}",{x:${x1},y:${y1},duration:1.1,ease:"power1.inOut"},${28.6 + i * 0.35});tl.fromTo("#mv-im${i}",{x:${x1},y:${y1}},{x:${x1 - 520 - (i % 3) * 60},y:${y1 + (i - 2.5) * 70},duration:1.0,ease:"power1.out",immediateRender:false},${(29.71 + i * 0.35).toFixed(2)});`); }
  chipH("cImm", "Immunodeficiències", 960, 70, 21.8, 32.8, "big");
  chipH("cMI", "Més dificultats contra les infeccions", 960, 900, 29.9, 32.8, "red");
}
// =============== S4 · Primàries / secundàries (32.9–41.4) ===============
{
  let s = tissueBg(44) + `<path d="M960 160 V980" stroke="#fff" stroke-width="6" stroke-dasharray="20 18" opacity=".5"/>`;
  let dna = "";
  for (let i = 0; i <= 24; i++) { const y = -260 + i * 22, a = i * 0.45; const x1 = Math.sin(a) * 70, x2 = -x1; if (i % 2 === 0) dna += `<path d="M${f0(x1)} ${y} L${f0(x2)} ${y}" stroke="${["#F472B6", "#60A5FA", "#FBBF24", "#34D399"][i % 4]}" stroke-width="8" stroke-linecap="round"/>`; }
  let p1 = "", p2 = "";
  for (let i = 0; i <= 48; i++) { const y = -260 + i * 11, a = i * 0.225; p1 += (i ? "L" : "M") + f0(Math.sin(a) * 70) + " " + y + " "; p2 += (i ? "L" : "M") + f0(-Math.sin(a) * 70) + " " + y + " "; }
  dna += `<path d="${p1}" stroke="#7C3AED" stroke-width="12" fill="none" stroke-linecap="round"/><path d="${p2}" stroke="#2563EB" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  s += mv("dna", 480, 560, 1, dna, 0);
  const hiv = `${[...Array(12)].map((_, i) => { const a = (i / 12) * 6.283; return `<path d="M${f0(Math.cos(a) * 60)} ${f0(Math.sin(a) * 60)} L${f0(Math.cos(a) * 84)} ${f0(Math.sin(a) * 84)}" stroke="#15803D" stroke-width="8"/><circle cx="${f0(Math.cos(a) * 88)}" cy="${f0(Math.sin(a) * 88)}" r="10" fill="#86EFAC" stroke="#15803D" stroke-width="4"/>`; }).join("")}<circle r="64" fill="#4ADE80" stroke="#15803D" stroke-width="8"/><path d="M-22 -30 L22 -30 L12 30 L-12 30Z" fill="#FDE047" stroke="#A16207" stroke-width="5"/>`;
  s += mv("hiv", 1440, 520, 1.6, hiv, 0);
  scene("s4", DEFS + s);
  sceneT("s4", 32.9, 41.4);
  J(`tl.fromTo("#mv-dna",{opacity:0,scale:.4},{opacity:1,scale:1,duration:.6,ease:"back.out(2)",immediateRender:false},33.8);tl.to("#mv-dna",{rotation:8,duration:1.2,yoyo:true,repeat:5,ease:"sine.inOut"},34.4);`);
  J(`tl.fromTo("#mv-hiv",{opacity:0,scale:.4},{opacity:1,scale:1,duration:.6,ease:"back.out(2)",immediateRender:false},39.2);tl.to("#mv-hiv",{rotation:40,duration:2,ease:"sine.inOut"},39.8);`);
  chipH("cPri", "Primàries", 480, 90, 33.8, 41.2, "big"); chipH("cGen", "Origen genètic", 480, 880, 35.4, 41.2);
  chipH("cSec", "Secundàries", 1440, 90, 36.4, 41.2, "big"); chipH("cVida", "Al llarg de la vida", 1440, 200, 37.7, 41.2); chipH("cVIH", "VIH", 1440, 880, 40.2, 41.2, "red");
}
// =============== S5 · Xarampió i defenses febles (41.3–51.4) ===============
{
  let s = `<rect width="1920" height="1080" fill="url(#gRoom)"/><rect y="880" width="1920" height="200" fill="#CBD5E1"/><rect y="870" width="1920" height="14" fill="#94A3B8"/>`;
  s += at(640, 330, cast("pau", { id: "pauW", redNose: true }), 0.85);
  s += mv("wsh", 1060, 470, 1.25, `<g opacity=".55">${A9.shield(110)}</g>${crack}`, 0);
  s += mv("wv", 1900, 260, 1.8, VIR(40));
  s += burst("wsx", 1060, 470, "#93C5FD", 48.0, 10);
  scene("s5", DEFS + s);
  sceneT("s5", 41.3, 51.4);
  J(`tl.fromTo("#mv-wsh",{opacity:0,scale:.4},{opacity:1,scale:1,duration:.5,ease:"back.out(2)",immediateRender:false},42.0);tl.to("#mv-wsh",{opacity:.4,duration:.25,yoyo:true,repeat:7},45.8);`);
  J(`tl.to("#mv-wv",{x:-560,y:200,rotation:-120,duration:1.2,ease:"power2.in"},46.9);tl.to("#mv-wsh",{opacity:0,scale:1.2,duration:.25},48.0);tl.to("#mv-wv",{x:-1020,y:80,rotation:-200,duration:.8,ease:"power2.out"},48.1);`);
  J(`tl.to("#pauW-sick",{opacity:1,duration:.6},48.8);tl.to("#pauW .spot",{opacity:1,duration:.8,stagger:.02},49.0);tl.to(["#pauW-lidL .lidS","#pauW-lidR .lidS"],{scaleY:.4,svgOrigin:"0 0",duration:.4},49.2);`);
  chipH("cXar", "Xarampió", 960, 70, 42.0, 51.2, "big");
  chipH("cDeb", "Defenses molt debilitades", 1300, 760, 45.7, 49.4);
  chipH("cCG", "Complicacions greus", 1300, 760, 49.5, 51.2, "red");
}
// =============== S6 · Hipersensibilitat (51.3–61.1) ===============
{
  let s = tissueBg(45);
  s += C("h1", "neu", 520, 620, 1.0);
  s += mv("pol", 1450, 560, 1, `<circle r="22" fill="#FACC15" stroke="#A16207" stroke-width="5"/>${[...Array(8)].map((_, i) => `<circle cx="${f0(Math.cos(i * 0.785) * 22)}" cy="${f0(Math.sin(i * 0.785) * 22)}" r="6" fill="#FDE047" stroke="#A16207" stroke-width="2"/>`).join("")}`);
  for (let k = 0; k < 4; k++) s += shoot(`hs${k}`, 640, 600, 1450, 560, 57.6 + k * 0.6, 8, ["#DC2626", "#F97316", "#FACC15", "#DC2626"][k]);
  s += `<g transform="translate(520 330)"><g id="hx" transform="scale(0.001)"><text text-anchor="middle" font-family="Archivo Black" font-size="110" fill="#FDE047" stroke="${INK}" stroke-width="5">!!!</text></g></g>`;
  s += `<g transform="translate(1450 560)"><circle id="hboom" r="200" fill="url(#gHeat)" opacity="0"/></g>`;
  scene("s6", DEFS + s);
  sceneT("s6", 51.3, 61.1);
  J(`tl.to("#mv-pol",{rotation:30,duration:1,yoyo:true,repeat:3,ease:"sine.inOut"},52.0);tl.to(".h1-iris",{x:8,duration:.3},55.4);`);
  angry("h1", 57.2); J(`tl.to("#hx",{scale:1,svgOrigin:"0 0",duration:.3,ease:"back.out(3)"},57.4);tl.to("#h1-body",{x:12,duration:.06,yoyo:true,repeat:25},57.5);tl.set("#h1-mouthC",{opacity:0},57.5);tl.to("#h1-mouthO",{scaleY:1,svgOrigin:"0 0",duration:.15},57.5);rot("#h1-armR",57.5,.2,-90);tl.to("#hboom",{opacity:1,duration:.3,yoyo:true,repeat:5},58.2);`);
  chipH("cHip", "Hipersensibilitat", 960, 70, 52.9, 60.9, "big");
  chipH("cAnt", "Antigen", 1450, 680, 59.9, 60.9);
  chipH("cExa", "Resposta exagerada", 520, 900, 58.1, 60.9, "red");
}
// =============== S7 · Al·lèrgies (61.0–69.6) ===============
{
  let s = tissueBg(46);
  const flower = `<path d="M0 40 V200" stroke="#16A34A" stroke-width="14"/>${[0, 1, 2, 3, 4].map((i) => `<ellipse cx="0" cy="-60" rx="34" ry="56" fill="#F9A8D4" stroke="${INK}" stroke-width="5" transform="rotate(${i * 72})"/>`).join("")}<circle r="40" fill="#FDE047" stroke="${INK}" stroke-width="5"/>${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${f0(90 + i * 16)}" cy="${f0(-80 + (i % 3) * 26)}" r="8" fill="#FACC15"/>`).join("")}`;
  const peanut = `<path d="M-40 -110 C-100 -110 -100 -20 -50 0 C-100 20 -100 110 -40 110 C10 110 30 60 0 0 C30 -60 10 -110 -40 -110Z" transform="translate(30 0)" fill="#D6A15F" stroke="${INK}" stroke-width="7"/><path d="M-30 -60 l14 6 M-20 50 l14 6 M-50 -20 l10 4" stroke="#92400E" stroke-width="6" stroke-linecap="round"/>`;
  const glove = `<path d="M-70 140 V0 L-80 -90 Q-80 -110 -62 -110 Q-46 -110 -44 -90 L-36 -20 L-34 -130 Q-34 -150 -16 -150 Q2 -150 2 -130 L4 -30 L10 -140 Q12 -158 30 -156 Q46 -154 44 -136 L40 -30 L56 -110 Q60 -126 76 -122 Q90 -118 86 -100 L70 20 L96 -24 Q108 -40 122 -30 Q134 -20 124 -4 L70 90 V140Z" fill="#FEF08A" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  s += mv("al1", 400, 520, 1, flower, 0) + mv("al2", 960, 520, 1, peanut, 0) + mv("al3", 1520, 520, 1, glove, 0);
  scene("s7", DEFS + s);
  sceneT("s7", 61.0, 69.6);
  [["al1", 66.8], ["al2", 67.9], ["al3", 68.8]].forEach(([id, t]) => J(`tl.fromTo("#mv-${id}",{opacity:0,scale:.3},{opacity:1,scale:1,duration:.5,ease:"back.out(2)",immediateRender:false},${t});`));
  chipH("cAl", "Al·lèrgies", 960, 70, 62.2, 69.4, "big");
  chipH("cIno", "Substàncies inofensives", 960, 200, 65.5, 69.4);
  chipH("cPol", "Pol·len", 400, 820, 66.9, 69.4); chipH("cAli", "Aliments", 960, 820, 68.0, 69.4); chipH("cLat", "Làtex", 1520, 820, 68.9, 69.4);
}
// =============== S8 · Urticària / anafilaxi (69.5–75.9) ===============
{
  let s = `<rect width="960" height="1080" fill="#FEF3C7"/><rect x="960" width="960" height="1080" fill="#3A1235"/><rect id="anRed" x="960" width="960" height="1080" fill="#DC2626" opacity="0"/><path d="M960 0 V1080" stroke="${INK}" stroke-width="10"/>`;
  s += `<path d="M120 700 Q100 560 200 520 L700 380 Q820 350 850 440 Q870 520 760 560 L280 760 Q160 800 120 700Z" fill="#F6C9A4" stroke="#B45309" stroke-width="7"/>`;
  const r = R(47);
  s += `<g id="hives">` + [...Array(14)].map(() => { const t = r(); const x = 220 + t * 520, y = 650 - t * 220 + (r() - 0.5) * 120; return `<g class="hv" opacity="0"><ellipse cx="${f0(x)}" cy="${f0(y)}" rx="${f0(20 + r() * 18)}" ry="${f0(14 + r() * 10)}" fill="#F87171" opacity=".8"/><ellipse cx="${f0(x)}" cy="${f0(y)}" rx="8" ry="6" fill="#FCA5A5"/></g>`; }).join("") + `</g>`;
  const siren = `<path d="M-110 60 Q-110 -110 0 -110 Q110 -110 110 60Z" fill="#EF4444" stroke="${INK}" stroke-width="8"/><rect x="-140" y="56" width="280" height="50" rx="12" fill="#475569" stroke="${INK}" stroke-width="8"/><ellipse cx="-40" cy="-40" rx="18" ry="34" fill="#fff" opacity=".5"/>`;
  s += mv("sir", 1440, 500, 1.3, siren, 0);
  scene("s8", DEFS + s);
  sceneT("s8", 69.5, 75.9);
  J(`$$("#hives .hv").forEach((e,i)=>tl.to(e,{opacity:1,duration:.25},71.6+i*.06));`);
  J(`tl.fromTo("#mv-sir",{opacity:0,scale:.3},{opacity:1,scale:1,duration:.5,ease:"back.out(2)",immediateRender:false},73.0);tl.to("#mv-sir",{rotation:8,duration:.12,yoyo:true,repeat:13},73.5);tl.to("#anRed",{opacity:.45,duration:.3,yoyo:true,repeat:5,ease:"sine.inOut"},73.6);`);
  chipH("cLl", "Lleu: urticària", 480, 120, 71.0, 75.7, "big");
  chipH("cGr", "Molt greu: anafilaxi", 1440, 120, 72.8, 75.7, "red");
}
// =============== S9 · Autoimmunitat (75.8–86.1) ===============
{
  let s = tissueBg(48);
  [[1350, 520], [1600, 700], [1350, 860], [1720, 420]].forEach(([x, y], i) => (s += C(`u${i}`, "self", x, y, 0.55)));
  const stop = `<path d="M0 0 V200" stroke="#64748B" stroke-width="18"/><path d="M-62 -150 L62 -150 L150 -62 L150 62 L62 150 L-62 150 L-150 62 L-150 -62Z" transform="scale(.6)" fill="#DC2626" stroke="#fff" stroke-width="12"/><text y="18" text-anchor="middle" font-family="Archivo Black" font-size="44" fill="#fff">STOP</text>`;
  s += `<g transform="translate(1000 560)"><g id="ustop">${stop}</g></g>`;
  s += C("ua", "ly", 300, 480, 0.7) + C("ub", "cd8", 260, 780, 0.65);
  s += shoot("ug", 900, 460, 1300, 520, 83.6) + shoot("uh", 880, 760, 1300, 850, 84.0);
  s += `<g transform="translate(1350 520)"><circle id="uhit" r="80" fill="#EF4444" opacity="0"/></g><g transform="translate(1350 860)"><circle id="uhit2" r="80" fill="#EF4444" opacity="0"/></g>`;
  scene("s9", DEFS + s);
  sceneT("s9", 75.8, 86.1);
  J(`tl.to("#ustop",{rotation:80,duration:.7,ease:"bounce.out"},79.7);tl.to("#ustop",{opacity:0,duration:.4},80.6);`);
  angry("ua", 81.3); angry("ub", 81.4);
  go("ua", 82.0, 1.0, 560, 0, "power2.in"); go("ub", 82.2, 1.0, 560, 0, "power2.in");
  J(`tl.to(["#uhit","#uhit2"],{opacity:.6,duration:.15,yoyo:true,repeat:3},84.2);`); sad("u0", 84.3); sad("u2", 84.4);
  chipH("cAut", "Malalties autoimmunitàries", 960, 70, 76.4, 85.9, "big");
  chipH("cTol", "Es perd la tolerància", 1000, 820, 79.8, 82.8, "red");
  chipH("cPro", "Contra el propi organisme", 1000, 920, 83.6, 85.9);
}
// =============== S10 · Síndrome de Sjögren (86.0–102.1) ===============
{
  let s = `<rect width="1920" height="1080" fill="url(#gRoom)"/>`;
  s += at(520, 760, cast("pau", { id: "pauJ", pose: "bust", top: "#A855F7", topD: "#7E22CE" }), 2.1);
  const P = (x, y) => [520 + x * 2.1, 760 + y * 2.1];
  const gl = (id, x, y, rx, ry, c) => { const [X, Y] = P(x, y); return `<g transform="translate(${f0(X)} ${f0(Y)})"><g id="${id}" opacity="0"><ellipse rx="${rx}" ry="${ry}" fill="${c}" fill-opacity=".55" stroke="${INK}" stroke-width="5"/></g></g>`; };
  s += gl("glL1", -62, -178, 26, 16, "#38BDF8") + gl("glL2", 62, -178, 26, 16, "#38BDF8");
  s += gl("glS1", -86, -100, 24, 40, "#FBBF24") + gl("glS2", 86, -100, 24, 40, "#FBBF24") + gl("glS3", -46, -42, 28, 18, "#FBBF24") + gl("glS4", 46, -42, 28, 18, "#FBBF24");
  // dent i saliva
  const tooth = `<path d="M-120 -120 Q-130 -190 -60 -190 Q-20 -190 0 -170 Q20 -190 60 -190 Q130 -190 120 -120 Q118 -40 90 0 Q80 110 60 170 Q46 200 30 170 Q14 90 0 60 Q-14 90 -30 170 Q-46 200 -60 170 Q-80 110 -90 0 Q-118 -40 -120 -120Z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><ellipse cx="-60" cy="-130" rx="20" ry="34" fill="#E0F2FE"/>`;
  s += mv("tooth", 1440, 560, 1.3, tooth, 0);
  s += `<g transform="translate(1440 560) scale(1.3)"><g id="car" opacity="0"><path d="M10 -150 Q40 -160 46 -130 Q50 -100 20 -104 Q0 -110 10 -150Z" fill="#422006"/><circle cx="-80" cy="-40" r="16" fill="#422006"/><circle cx="-62" cy="-20" r="9" fill="#713F12"/></g></g>`;
  for (let i = 0; i < 5; i++) s += mv(`dr${i}`, 1230 + i * 100, 860, 1, `<path d="M0 -34 Q24 0 24 14 Q24 36 0 36 Q-24 36 -24 14 Q-24 0 0 -34Z" fill="#7DD3FC" stroke="#0369A1" stroke-width="4"/>`, 0);
  for (let i = 0; i < 4; i++) s += mv(`ob${i}`, [1230, 1660, 1250, 1640][i], [330, 340, 720, 760][i], 1, A9.bacterium(22, false, i + 9), 0);
  scene("s10", DEFS + s);
  sceneT("s10", 86.0, 102.1);
  ["glS1", "glS2", "glS3", "glS4"].forEach((id, i) => J(`tl.fromTo("#${id}",{opacity:0,scale:.3},{opacity:1,scale:1,svgOrigin:"0 0",duration:.4,ease:"back.out(2.5)",immediateRender:false},${90.6 + i * 0.1});`));
  ["glL1", "glL2"].forEach((id, i) => J(`tl.fromTo("#${id}",{opacity:0,scale:.3},{opacity:1,scale:1,svgOrigin:"0 0",duration:.4,ease:"back.out(2.5)",immediateRender:false},${91.1 + i * 0.1});`));
  J(`tl.to(["#glS1","#glS2","#glS3","#glS4","#glL1","#glL2"],{scale:.7,duration:.6},92.5);`);
  sad("pauJ", 92.6); J(`tl.to(["#pauJ-lidL .lidS","#pauJ-lidR .lidS"],{scaleY:.4,svgOrigin:"0 0",duration:.4},93.3);`);
  J(`tl.fromTo("#mv-tooth",{opacity:0,scale:.4},{opacity:1,scale:1,duration:.6,ease:"back.out(2)",immediateRender:false},94.2);`);
  for (let i = 0; i < 5; i++) J(`tl.fromTo("#mv-dr${i}",{opacity:0,y:20},{opacity:1,y:0,duration:.3,immediateRender:false},${94.8 + i * 0.1});tl.to("#mv-dr${i}",{scale:.2,opacity:0,duration:.6},${95.6 + i * 0.2});`);
  J(`tl.to("#car",{opacity:1,duration:.6},100.2);`);
  for (let i = 0; i < 4; i++) J(`tl.fromTo("#mv-ob${i}",{opacity:0,scale:.3},{opacity:1,scale:1,duration:.4,ease:"back.out(2)",immediateRender:false},${100.9 + i * 0.15});tl.to("#mv-ob${i}",{rotation:20,duration:.2,yoyo:true,repeat:3},${101.3 + i * 0.1});`);
  chipH("cSj", "Síndrome de Sjögren", 960, 50, 86.8, 101.9, "big");
  chipH("cGl", "Glàndules salivals i lacrimals", 520, 170, 89.9, 92.4);
  chipH("cSecs", "Boca i ulls secs", 520, 170, 92.5, 101.9, "red");
  chipH("cSal", "Menys saliva", 1440, 960, 95.2, 100.1); chipH("cCar", "Càries i infeccions orals", 1440, 960, 100.2, 101.9, "red");
}
// =============== S11 · Xarampió i memòria (102.0–122.9) ===============
{
  let s = tissueBg(49);
  const xs = [300, 630, 960, 1290, 1620], ks = ["b", "ly", "cd8", "b", "ly"];
  xs.forEach((x, i) => {
    s += C(`me${i}`, ks[i], x, 720, 0.55) + mv(`ms${i}`, x + 55, 630, 1.2, star(), 1);
    s += mv(`mb${i}`, x, 470, 1, `<circle cx="-30" cy="90" r="10" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="-14" cy="62" r="15" fill="#fff" stroke="${INK}" stroke-width="4"/><ellipse rx="88" ry="66" fill="#fff" stroke="${INK}" stroke-width="5"/>${MIC(i, 30)}`, 0);
  });
  s += mv("mv0", 960, 230, 2.4, VIR(40), 0);
  [0, 2, 3].forEach((i) => (s += burst(`mx${i}`, xs[i], 720, "#C4B5FD", 115.0 + [0, 0.5, 1.0][[0, 2, 3].indexOf(i)])));
  s += shoot("mz0", 900, 300, 300, 700, 114.4, 5, "#A855F7") + shoot("mz2", 960, 330, 960, 700, 114.9, 5, "#A855F7") + shoot("mz3", 1020, 300, 1290, 700, 115.4, 5, "#A855F7");
  scene("s11", DEFS + s);
  sceneT("s11", 102.0, 122.9);
  xs.forEach((_, i) => J(`tl.fromTo("#mv-mb${i}",{opacity:0,scale:.3},{opacity:1,scale:1,duration:.45,ease:"back.out(2)",immediateRender:false},${106.8 + i * 0.35});`));
  J(`tl.fromTo("#mv-mv0",{opacity:0,scale:.3},{opacity:1,scale:1,duration:.6,ease:"back.out(2)",immediateRender:false},102.4);tl.to("#mv-mv0",{rotation:30,duration:1.2,yoyo:true,repeat:7,ease:"sine.inOut"},103.0);`);
  J(`tl.to(["#mv-mb0","#mv-mb1","#mv-mb2","#mv-mb3","#mv-mb4"],{opacity:0,duration:.4},112.6);`);
  [0, 2, 3].forEach((i, j) => J(`tl.to(["#mv-me${i}","#mv-ms${i}"],{opacity:0,scale:.3,duration:.3},${115.0 + j * 0.5});`));
  [1, 4].forEach((i) => sad(`me${i}`, 116.6));
  J(`tl.to(["#mv-ms1","#mv-ms4"],{opacity:.35,duration:.6},119.0);`);
  chipH("cPart", "Una particularitat important", 960, 900, 103.0, 105.0, "red");
  chipH("cMem", "Memòria immunològica", 960, 900, 105.8, 112.4, "big");
  chipH("cEli", "Elimina cèl·lules de memòria", 960, 900, 114.4, 118.6, "red");
  chipH("cPerd", "El cos perd defenses", 960, 900, 118.7, 122.7, "big");
}
// =============== S12 · Amnèsia immunològica (122.8–135.38) ===============
{
  let s = `<rect width="1920" height="1080" fill="url(#gRoom)"/><rect y="880" width="1920" height="200" fill="#CBD5E1"/><rect y="870" width="1920" height="14" fill="#94A3B8"/>`;
  s += at(620, 330, cast("pau", { id: "pauZ" }), 0.85);
  s += `<g transform="translate(620 120)"><g id="zq" transform="scale(0.001)"><circle r="56" fill="#fff" stroke="${INK}" stroke-width="7"/><text y="30" text-anchor="middle" font-family="Archivo Black" font-size="80" fill="${INK}">?</text></g></g>`;
  for (let i = 0; i < 5; i++) s += mv(`zm${i}`, 2050, 340 + i * 115, 1.3, MIC(i, 30));
  s += mv("zsh", 1000, 470, 1.25, `<g opacity=".5">${A9.shield(110)}</g>${crack}`, 0);
  scene("s12", DEFS + s);
  sceneT("s12", 122.8, 135.38);
  J(`tl.to("#zq",{scale:1,svgOrigin:"0 0",duration:.45,ease:"back.out(2.5)"},124.9);tl.fromTo("#mv-zsh",{opacity:0,scale:.4},{opacity:1,scale:1,duration:.5,ease:"back.out(2)",immediateRender:false},126.8);tl.to("#mv-zsh",{opacity:.35,duration:.25,yoyo:true,repeat:9},128.0);`);
  for (let i = 0; i < 5; i++) J(`tl.to("#mv-zm${i}",{x:-${720 + (i % 2) * 120},duration:1.6,ease:"power2.out"},${129.4 + i * 0.25});tl.to("#mv-zm${i}",{rotation:20,duration:.25,yoyo:true,repeat:7},${131.0 + i * 0.1});`);
  J(`tl.to(".pauZ-iris",{x:6,duration:.3},129.8);`); sad("pauZ", 130.0);
  chipH("cAmn", "Amnèsia immunològica", 1250, 120, 124.9, 135.38, "big");
  chipH("cVul", "Més vulnerable a altres infeccions", 1250, 900, 128.5, 135.38, "red");
}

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
#root{position:absolute;inset:0;overflow:hidden;background:#000;font-family:Nunito,Inter,sans-serif}
.sc{position:absolute;inset:0;opacity:0;overflow:hidden}
.cam{position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:0 0}
#ovl{position:absolute;inset:0;pointer-events:none}
.chip{position:absolute;transform:translateX(-50%);opacity:0;font:400 46px "Archivo Black",Inter,sans-serif;color:#1E293B;background:#fff;padding:8px 32px;border-radius:999px;border:6px solid #1E293B;box-shadow:0 8px 0 rgba(15,23,42,.3);white-space:nowrap}
.chip.big{font-size:62px;background:#FDE047;padding:10px 42px}
.chip.red{font-size:58px;background:#FCA5A5}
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
