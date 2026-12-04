// Genera index.html del vídeo 10 (la batalla de les cèl·lules). node scripts/build.mjs
import fs from "fs";
import { chr, INK, yAb } from "./cells.mjs";
import * as A from "./art.mjs";
import * as A9 from "./art9.mjs";

const DUR = 121.1;
const T = [];
const J = (s) => T.push(s);
const svg = (inner) => `<svg width="1920" height="1080" viewBox="0 0 1920 1080" xmlns="http://www.w3.org/2000/svg" style="position:absolute;left:0;top:0;overflow:visible">${inner}</svg>`;
const scene = (id, inner) => `<div class="sc" id="${id}"><div class="cam" id="${id}-cam">${svg(inner)}</div></div>`;
const at = (x, y, inner, s = 1) => `<g transform="translate(${x} ${y})${s !== 1 ? ` scale(${s})` : ""}">${inner}</g>`;
// element mòbil: posició fixa + grup animable (#mv-id, x/y en px de pantalla) + escala interna
const mv = (id, x, y, s, inner, op = 1) => `<g transform="translate(${x} ${y})"><g id="mv-${id}"${op !== 1 ? ` opacity="${op}"` : ""}><g transform="scale(${s})">${inner}</g></g></g>`;
const mini = (id, kind, x, y, s, op = 1) => mv(id, x, y, s, chr(id, kind), op);
const R = (seed) => A.rnd(seed);

// ---------- personatges principals ----------
const MAIN = ["neu", "mac", "den", "nk", "b", "cd4", "cd8"];
const BS = { neu: 0.36, mac: 0.3, den: 0.3, nk: 0.36, b: 0.36, cd4: 0.36, cd8: 0.36 };
const CS = { neu: 1, mac: 0.85, den: 0.85, nk: 1, b: 1, cd4: 1, cd8: 1 };
const BX = (k) => 160 + MAIN.indexOf(k) * 266.67, BY = 978;
const CX = 520, CY = 590;
const hand4 = `<g transform="rotate(-12)"><rect x="-6" y="-58" width="62" height="80" rx="8" fill="#FEF3C7" stroke="${INK}" stroke-width="5"/><rect x="12" y="-66" width="26" height="14" rx="4" fill="#94A3B8" stroke="${INK}" stroke-width="4"/><path d="M6 -36 h38 M6 -20 h38 M6 -4 h26" stroke="#94A3B8" stroke-width="5" stroke-linecap="round"/></g>`;

// ---------- escenari ----------
let st = A.DEFS + A9.DEFS9 + `<defs>
<linearGradient id="gStage" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E1B4B"/><stop offset=".7" stop-color="#3B2A6E"/><stop offset="1" stop-color="#4C1D95"/></linearGradient>
<linearGradient id="gBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FEF9C3" stop-opacity=".55"/><stop offset="1" stop-color="#FEF9C3" stop-opacity="0"/></linearGradient>
<radialGradient id="gPod" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FDE68A" stop-opacity=".55"/><stop offset="1" stop-color="#FDE68A" stop-opacity="0"/></radialGradient>
<clipPath id="clipP"><rect x="1000" y="320" width="860" height="520" rx="30"/></clipPath>
<linearGradient id="gTis" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FCE7F3"/><stop offset="1" stop-color="#FBCFE8"/></linearGradient>
</defs>`;
st += `<rect width="1920" height="1080" fill="url(#gStage)"/>`;
{ const r = R(21); for (let i = 0; i < 26; i++) st += `<circle cx="${(r() * 1920).toFixed(0)}" cy="${(r() * 820).toFixed(0)}" r="${(10 + r() * 38).toFixed(0)}" fill="#A78BFA" opacity="${(0.05 + r() * 0.08).toFixed(2)}"/>`; }
st += `<g id="beams" opacity="0"><path d="M380 -20 L680 -20 L860 800 L180 800Z" fill="url(#gBeam)" opacity=".45"/><path d="M60 -20 L160 -20 L420 760 L240 760Z" fill="url(#gBeam)" opacity=".25"/><path d="M1760 -20 L1860 -20 L1640 760 L1460 760Z" fill="url(#gBeam)" opacity=".25"/></g>`;
st += `<g id="podium"><ellipse cx="${CX}" cy="${CY + 160}" rx="330" ry="56" fill="url(#gPod)"/><ellipse cx="${CX}" cy="${CY + 160}" rx="260" ry="40" fill="none" stroke="#FDE68A" stroke-width="5" opacity=".5"/></g>`;
st += `<rect id="benchBar" x="30" y="1000" width="1860" height="100" rx="30" fill="#2E1065" stroke="#7C3AED" stroke-width="5"/>`;
// trofeu (intro)
const trophy = `<path d="M-90 -120 H90 V-40 Q90 40 0 60 Q-90 40 -90 -40Z" fill="#FACC15" stroke="${INK}" stroke-width="8"/><path d="M-90 -100 Q-150 -100 -140 -50 Q-130 -10 -80 0 M90 -100 Q150 -100 140 -50 Q130 -10 80 0" stroke="${INK}" stroke-width="14" fill="none"/><path d="M-90 -100 Q-150 -100 -140 -50 Q-130 -10 -80 0 M90 -100 Q150 -100 140 -50 Q130 -10 80 0" stroke="#FACC15" stroke-width="6" fill="none"/><rect x="-18" y="58" width="36" height="50" fill="#EAB308" stroke="${INK}" stroke-width="7"/><rect x="-70" y="104" width="140" height="34" rx="8" fill="#A16207" stroke="${INK}" stroke-width="7"/><text x="0" y="-18" text-anchor="middle" font-family="Archivo Black,Inter" font-size="110" fill="#fff" stroke="${INK}" stroke-width="5">?</text><ellipse cx="-50" cy="-80" rx="14" ry="26" fill="#fff" opacity=".5"/>`;
st += `<g transform="translate(960 430)"><g id="trophy" transform="scale(0.001)">${trophy}</g></g>`;

// ---------- pantalla (panell d'accions) ----------
const P = {}; // contingut dels panells
const panelFrame = `<g id="panel" opacity="0"><rect x="992" y="312" width="876" height="536" rx="36" fill="#0F172A" opacity=".5"/><rect x="1000" y="320" width="860" height="520" rx="30" fill="url(#gTis)" stroke="#FDE68A" stroke-width="7"/></g>`;

// P1 · neutròfils: sang → inflamació → fagocitosi
{
  let s = `<rect x="1000" y="320" width="860" height="150" fill="#F87171"/><rect x="1000" y="462" width="860" height="14" fill="#B91C1C" opacity=".6"/>`;
  [[1080, 360], [1230, 420], [1390, 365], [1560, 425], [1700, 370], [1820, 430]].forEach(([x, y]) => (s += at(x, y, A.rbc(26))));
  s += `<g transform="translate(1430 720)"><circle id="p1heat" r="260" fill="url(#gHeat)" opacity="0"/></g>`;
  const bac = [[1180, 690], [1340, 770], [1500, 680], [1680, 760]];
  bac.forEach(([x, y], i) => (s += mv(`p1b${i}`, x, y, 1, `<g transform="rotate(${i * 30 - 30})">${A9.bacterium(24, false, i + 3)}</g>`)));
  [1100, 1300, 1500, 1700].forEach((x, i) => (s += mini(`p1n${i}`, "neu", x, 395, 0.3)));
  P.p1 = s;
  J(`tl.to("#p1heat",{opacity:1,duration:1},12.0);`);
  [1100, 1300, 1500, 1700].forEach((x, i) => {
    const [bx, by] = bac[i];
    J(`tl.to("#mv-p1n${i}",{x:60,duration:.8,ease:"sine.inOut"},11.1);`);
    J(`tl.to("#mv-p1n${i}",{x:${bx - x - 50},y:${by - 395 - 30},duration:1.1,ease:"power2.inOut"},${12.0 + i * 0.18});`);
    const te = 14.2 + i * 1.05;
    J(`tl.to("#mv-p1b${i}",{x:-40,y:-25,scale:.2,opacity:0,duration:.7,ease:"power2.in"},${te});`);
    J(`tl.to("#p1n${i}-body",{scaleX:1.12,scaleY:.9,svgOrigin:"0 0",duration:.2,yoyo:true,repeat:1},${te + 0.55});`);
  });
  [0, 1, 2, 3].forEach((i) => J(`tl.to("#mv-p1b${i}",{rotation:12,duration:.25,yoyo:true,repeat:5,ease:"sine.inOut"},${11.5 + i * 0.2});`));
}
// P2 · macròfag
{
  let s = "";
  s += mv("p2mic", 1150, 450, 1, A9.microbe(30, 4));
  [[1730, 450], [1760, 600], [1700, 760]].forEach(([x, y], i) => (s += mv(`p2d${i}`, x, y, 1, `<path d="M-22 -10 L4 -20 L20 -2 L8 18 L-16 14Z" fill="#94A3B8" stroke="#475569" stroke-width="4" transform="rotate(${i * 50})"/>`)));
  s += mini("p2m", "mac", 1400, 610, 0.55);
  const r = R(5);
  for (let i = 0; i < 12; i++) s += mv(`p2c${i}`, 1400, 610, 1, `<path d="M0 -12 L4 -4 L12 0 L4 4 L0 12 L-4 4 L-12 0 L-4 -4Z" fill="${["#FDE047", "#FB923C", "#38BDF8"][i % 3]}" stroke="${INK}" stroke-width="2"/>`, 0);
  s += mv("p2ag", 1400, 500, 1, `<path d="M0 -20 L18 12 L-18 12Z" fill="#EF4444" stroke="${INK}" stroke-width="4"/>`, 0);
  s += mini("p2t", "cd4", 1790, 760, 0.3);
  s += `<path id="p2link" d="M1430 480 L1640 520" stroke="#FDE047" stroke-width="8" stroke-dasharray="14 10" opacity="0"/>`;
  P.p2 = s;
  J(`tl.to("#mv-p2mic",{x:230,y:150,scale:.15,opacity:0,duration:.9,ease:"power2.in"},25.4);`);
  J(`tl.to("#p2m-body",{scaleX:1.08,scaleY:.93,svgOrigin:"0 0",duration:.2,yoyo:true,repeat:1},26.2);`);
  [0, 1, 2].forEach((i) => J(`tl.to("#mv-p2d${i}",{x:${[-290, -330, -270][i]},y:${[160, 10, -150][i]},scale:.2,opacity:0,duration:.8,ease:"power2.in"},${27.6 + i * 0.3});`));
  for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; J(`tl.set("#mv-p2c${i}",{opacity:1},29.4);tl.to("#mv-p2c${i}",{x:${(Math.cos(a) * 330).toFixed(0)},y:${(Math.sin(a) * 230).toFixed(0)},rotation:180,duration:1.2,ease:"power2.out"},29.4);tl.to("#mv-p2c${i}",{opacity:0,duration:.4},30.4);`); }
  J(`tl.fromTo("#mv-p2ag",{opacity:0,y:40,scale:.3},{opacity:1,y:-40,scale:1.4,duration:.5,ease:"back.out(2)",immediateRender:false},30.6);`);
  J(`tl.to("#mv-p2t",{x:-150,y:-240,duration:.9,ease:"power2.out"},30.9);tl.to("#p2link",{opacity:1,duration:.3},31.8);tl.to("#p2link",{strokeDashoffset:-48,duration:2,ease:"none"},31.8);`);
}
// P4 · cèl·lula dendrítica → gangli limfàtic
{
  let s = `<path d="M1540 500 Q1640 430 1760 470 Q1840 520 1800 610 Q1840 700 1760 740 Q1640 780 1550 720 Q1600 620 1540 500Z" fill="#BBF7D0" stroke="#15803D" stroke-width="6"/>`;
  [[1680, 530], [1740, 620], [1660, 690]].forEach(([x, y], i) => (s += `<g transform="translate(${x} ${y})"><circle id="p4g${i}" r="60" fill="url(#gGlow)" opacity="0"/><circle r="30" fill="url(#gT)" stroke="${INK}" stroke-width="4"/><circle cx="-8" cy="-4" r="4" fill="${INK}"/><circle cx="8" cy="-4" r="4" fill="${INK}"/></g>`));
  s += mv("p4mic", 1130, 460, 1, A9.microbe(34, 6));
  s += mv("p4ag", 1130, 410, 1, `<path d="M0 -18 L16 10 L-16 10Z" fill="#EF4444" stroke="${INK}" stroke-width="4"/>`);
  s += mini("p4d", "den", 1240, 680, 0.4);
  s += mv("p4f", 1240, 680, 1, `<g id="p4frag" opacity="0">` + [[-40, -50], [45, -40], [0, 55]].map(([x, y]) => `<path d="M${x} ${y - 10} L${x + 9} ${y + 6} L${x - 9} ${y + 6}Z" fill="#EF4444" stroke="${INK}" stroke-width="3"/>`).join("") + `</g>`);
  s += `<path id="p4link" d="M1600 590 L1680 540" stroke="#FDE047" stroke-width="8" stroke-dasharray="12 9" opacity="0"/>`;
  P.p4 = s;
  J(`tl.to("#mv-p4d",{x:-50,y:-150,duration:.9,ease:"power2.inOut"},45.3);tl.to("#mv-p4ag",{x:60,y:110,scale:.4,opacity:0,duration:.6,ease:"power2.in"},46.3);`);
  J(`tl.to("#mv-p4mic",{opacity:.35,duration:.5},46.6);tl.to("#p4d-body",{rotation:20,svgOrigin:"0 0",duration:.3,yoyo:true,repeat:3},47.6);`);
  J(`tl.set("#mv-p4f",{x:-50,y:-150},45);tl.fromTo("#p4frag",{opacity:0,scale:.3},{opacity:1,scale:1,svgOrigin:"0 0",duration:.4,ease:"back.out(2)",immediateRender:false},48.0);`);
  J(`tl.to(["#mv-p4d","#mv-p4f"],{x:290,y:-80,duration:1.6,ease:"power2.inOut"},48.6);`);
  J(`tl.to("#p4link",{opacity:1,duration:.3},50.9);tl.to("#p4link",{strokeDashoffset:-42,duration:2,ease:"none"},50.9);tl.to("#p4g0",{opacity:1,duration:.4},51.3);tl.to("#p4g1",{opacity:1,duration:.4},53.8);tl.to("#p4g2",{opacity:1,duration:.4},54.3);`);
}
// trossos que surten disparats
function burst(key, x, y, col, t, n = 9) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283 + 0.3;
    s += `<g transform="translate(${x} ${y})"><g id="${key}${i}" opacity="0"><path d="M-14 -10 L16 -6 L8 16 L-12 10Z" fill="${col}" stroke="${INK}" stroke-width="3"/></g></g>`;
    J(`tl.set("#${key}${i}",{opacity:1},${t});tl.to("#${key}${i}",{x:${(Math.cos(a) * 150).toFixed(0)},y:${(Math.sin(a) * 130).toFixed(0)},rotation:${(i % 2 ? 1 : -1) * 200},duration:.9,ease:"power2.out"},${t});tl.to("#${key}${i}",{opacity:0,duration:.35},${t + 0.6});`);
  }
  return s;
}
function shoot(key, x0, y0, x1, y1, t, n = 6, col = "#DC2626") {
  let s = "";
  for (let i = 0; i < n; i++) {
    s += `<g transform="translate(${x0} ${y0})"><circle id="${key}${i}" r="9" fill="${col}" stroke="#7F1D1D" stroke-width="3" opacity="0"/></g>`;
    const dy = (i - n / 2) * 14;
    J(`tl.set("#${key}${i}",{opacity:1},${t + i * 0.07});tl.to("#${key}${i}",{x:${x1 - x0},y:${y1 - y0 + dy},duration:.45,ease:"power1.in"},${t + i * 0.07});tl.to("#${key}${i}",{opacity:0,duration:.1},${t + i * 0.07 + 0.45});`);
  }
  return s;
}
// P5 · NK
{
  let s = mini("p5i", "inf", 1220, 560, 0.62);
  const tum = `<path d="M-90 -20 Q-100 -90 -30 -95 Q10 -130 60 -90 Q110 -80 100 -20 Q130 40 80 80 Q40 120 -20 100 Q-90 110 -95 50 Q-120 10 -90 -20Z" fill="#D8B4FE" stroke="${INK}" stroke-width="6"/><circle cx="-30" cy="20" r="22" fill="#7E22CE" opacity=".35"/><circle cx="40" cy="40" r="16" fill="#7E22CE" opacity=".35"/><circle cx="20" cy="-40" r="12" fill="#7E22CE" opacity=".35"/><path d="M-34 -30 l10 -4 M30 -30 l-10 -4" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><circle cx="-28" cy="-18" r="7" fill="${INK}"/><circle cx="28" cy="-18" r="7" fill="${INK}"/><path d="M-16 18 Q0 8 16 18" stroke="${INK}" stroke-width="5" fill="none"/>`;
  s += mv("p5t", 1700, 560, 0.75, tum);
  s += mini("p5n", "nk", 1460, 760, 0.42);
  s += shoot("p5g", 1400, 600, 1250, 570, 65.7) + burst("p5x", 1220, 560, "#CBD5E1", 66.7);
  s += shoot("p5h", 1590, 600, 1690, 560, 68.2, 6) + burst("p5y", 1700, 560, "#D8B4FE", 69.0);
  P.p5 = s;
  J(`tl.to("#mv-p5n",{x:-60,y:-160,duration:.8,ease:"power2.out"},64.6);tl.to("#mv-p5i",{scale:1.15,opacity:0,duration:.3},66.7);`);
  J(`tl.to("#mv-p5n",{x:130,y:-160,duration:.7,ease:"power2.inOut"},67.4);tl.to("#mv-p5t",{scale:1.15,opacity:0,duration:.3},69.0);`);
}
// P6 · limfòcit B → plasmòcit → anticossos, memòria
{
  let s = mv("p6glow", 1230, 590, 1, `<circle r="130" fill="url(#gGlow)"/>`, 0);
  s += mini("p6b", "b", 1230, 590, 0.5) + mini("p6p", "pla", 1230, 590, 0.55, 0);
  s += mv("p6ag", 1470, 430, 1, `<path d="M0 -18 L16 10 L-16 10Z" fill="#EF4444" stroke="${INK}" stroke-width="4"/>`);
  const mics = [[1720, 440], [1770, 600], [1700, 740]];
  mics.forEach(([x, y], i) => (s += mv(`p6m${i}`, x, y, 1, A9.microbe(30, 7 + i))));
  for (let i = 0; i < 6; i++) { const [mx, my] = mics[i % 3]; const a = (i < 3 ? -0.6 : 0.7) + Math.PI; s += `<g transform="translate(1300 590)"><g id="p6y${i}" opacity="0">${yAb(1.1, "#F59E0B", (a * 180) / Math.PI - 90)}</g></g>`;
    J(`tl.set("#p6y${i}",{opacity:1},${78.0 + i * 0.18});tl.to("#p6y${i}",{x:${(mx + Math.cos(a) * 38 - 1300).toFixed(0)},y:${(my + Math.sin(a) * 38 - 590).toFixed(0)},duration:.6,ease:"power2.out"},${78.0 + i * 0.18});`); }
  [0, 1, 2].forEach((i) => (s += mini(`p6r${i}`, "b", 1320 + i * 150, 770, 0.24, 0) + `<g transform="translate(${1350 + i * 150} 730)"><g id="p6s${i}" opacity="0"><path d="M0 -16 L5 -5 L16 -5 L7 2 L10 14 L0 7 L-10 14 L-7 2 L-16 -5 L-5 -5Z" fill="#FDE047" stroke="${INK}" stroke-width="3"/></g></g>`));
  P.p6 = s;
  J(`tl.to("#mv-p6ag",{x:-150,y:40,duration:.7,ease:"power2.inOut"},73.9);tl.to("#mv-p6glow",{opacity:1,duration:.4},75.0);tl.to("#mv-p6glow",{scale:1.2,duration:.3,yoyo:true,repeat:3},75.0);`);
  J(`tl.to("#mv-p6b",{opacity:0,scale:.8,duration:.4},76.2);tl.to("#mv-p6ag",{opacity:0,duration:.3},76.2);tl.fromTo("#mv-p6p",{opacity:0,scale:.6},{opacity:1,scale:1,duration:.5,ease:"back.out(2)",immediateRender:false},76.3);tl.to("#mv-p6glow",{opacity:0,duration:.5},76.8);`);
  mics.forEach((_, i) => J(`tl.to("#mv-p6m${i}",{rotation:15,duration:.15,yoyo:true,repeat:3},${78.6 + i * 0.2});tl.to("#mv-p6m${i}",{opacity:.35,duration:.5},${79.4});`));
  [0, 1, 2].forEach((i) => J(`tl.fromTo("#mv-p6r${i}",{opacity:0,scale:.3},{opacity:1,scale:1,duration:.45,ease:"back.out(2)",immediateRender:false},${80.8 + i * 0.4});tl.fromTo("#p6s${i}",{opacity:0,scale:.2},{opacity:1,scale:1,duration:.4,ease:"back.out(3)",immediateRender:false},${81.9 + i * 0.25});`));
  J(`tl.to(["#p6y0","#p6y1","#p6y2","#p6y3","#p6y4","#p6y5"],{opacity:0,duration:.4},80.4);tl.to(["#mv-p6m0","#mv-p6m1","#mv-p6m2"],{opacity:0,duration:.4},80.4);tl.to("#mv-p6p",{x:150,y:-90,scale:.85,duration:.6},80.4);`);
}
// P8 · CD8
{
  let s = mini("p8i", "inf", 1640, 580, 0.6);
  s += `<g transform="translate(1560 560)"><g id="p8flag"><path d="M0 0 H-34" stroke="${INK}" stroke-width="6"/><path d="M-34 -16 L-58 0 L-34 16Z" fill="#EF4444" stroke="${INK}" stroke-width="4"/></g></g>`;
  s += mini("p8c", "cd8", 1130, 600, 0.45);
  s += `<g transform="translate(1390 430)"><g id="p8ex" transform="scale(0.001)"><circle r="34" fill="#FDE047" stroke="${INK}" stroke-width="5"/><text y="20" text-anchor="middle" font-family="Archivo Black" font-size="52" fill="${INK}">!</text></g></g>`;
  s += `<path id="p8link" d="M1440 575 L1500 565" stroke="#FDE047" stroke-width="10" stroke-linecap="round" opacity="0"/>`;
  s += shoot("p8g", 1450, 590, 1610, 580, 103.7) + burst("p8x", 1640, 580, "#CBD5E1", 104.3);
  P.p8 = s;
  J(`tl.to("#mv-p8c",{x:260,y:-10,duration:.9,ease:"power2.out"},101.4);tl.to("#p8ex",{scale:1,svgOrigin:"0 0",duration:.4,ease:"back.out(3)"},102.5);tl.to("#p8ex",{scale:.001,svgOrigin:"0 0",duration:.2},103.6);tl.to("#p8link",{opacity:1,duration:.3},102.6);`);
  J(`tl.to(["#mv-p8i","#p8flag"],{scale:1.15,opacity:0,duration:.3},104.3);tl.to("#p8link",{opacity:0,duration:.2},104.3);`);
}
const panelContent = Object.entries(P).map(([k, v]) => `<g id="${k}" opacity="0" clip-path="url(#clipP)">${v}</g>`).join("");

// ---------- coordinació CD4 (línies cap al banc) ----------
let links = `<g id="links" opacity="0">`;
MAIN.filter((k) => k !== "cd4").forEach((k, i) => {
  const x = BX(k), y = BY - 30, L = Math.hypot(x - CX, y - CY);
  links += `<path id="ln${i}" d="M${CX} ${CY} L${x.toFixed(0)} ${y}" stroke="#FDE047" stroke-width="7" stroke-linecap="round" stroke-dasharray="${L.toFixed(0)}" stroke-dashoffset="${L.toFixed(0)}" opacity=".9"/>`;
  links += `<g transform="translate(${x.toFixed(0)} ${BY})"><circle id="lg${i}" r="80" fill="url(#gGlow)" opacity="0"/></g>`;
});
links += `</g>`;

// ---------- xarxa final ----------
const NET = {};
MAIN.forEach((k, i) => { const a = -Math.PI / 2 + (i / 7) * Math.PI * 2; NET[k] = [960 + Math.cos(a) * 600, 570 + Math.sin(a) * 330]; });
let net = `<g id="net" opacity="0">`;
const pairs = [];
MAIN.forEach((a, i) => { pairs.push([a, MAIN[(i + 1) % 7]]); pairs.push([a, MAIN[(i + 3) % 7]]); });
pairs.forEach(([a, b], i) => { const [x1, y1] = NET[a], [x2, y2] = NET[b]; const L = Math.hypot(x2 - x1, y2 - y1).toFixed(0); net += `<path class="nl" d="M${x1.toFixed(0)} ${y1.toFixed(0)} L${x2.toFixed(0)} ${y2.toFixed(0)}" stroke="#FDE047" stroke-width="6" stroke-dasharray="${L}" stroke-dashoffset="${L}" opacity=".75"/>`; });
net += `</g>`;
const shieldEnd = `<g transform="translate(960 620)"><g id="shEnd" transform="scale(0.001)">${A9.shield(110)}</g></g>`;

// ---------- personatges al DOM ----------
let chars = "";
MAIN.forEach((k) => (chars += chr(k, k, k === "cd4" ? { hand: hand4 } : {})));

st += links + net + shieldEnd + panelFrame + panelContent + chars;

// ---------- escena del monòcit (sang → teixit) ----------
let sm = `<rect width="1920" height="1080" fill="url(#gTis)"/>`;
{ const r = R(31); for (let i = 0; i < 18; i++) { const y = 620 + r() * 440; sm += `<path d="M${(r() * 1920).toFixed(0)} ${y.toFixed(0)} q120 ${(r() * 60 - 30).toFixed(0)} 260 ${(r() * 30 - 15).toFixed(0)}" stroke="#F9A8D4" stroke-width="10" stroke-linecap="round" fill="none"/>`; } }
sm += `<rect width="1920" height="520" fill="#FCA5A5"/><rect y="0" width="1920" height="520" fill="#EF4444" opacity=".35"/>`;
{ const r = R(32); sm += `<g id="rbcs">`; for (let i = 0; i < 14; i++) sm += at((r() * 2200 - 140).toFixed(0), (60 + r() * 400).toFixed(0), `<g transform="rotate(${(r() * 60 - 30).toFixed(0)})">${A.rbc(40)}</g>`); sm += `</g>`; }
for (let i = 0; i < 12; i++) sm += `<rect x="${i * 170 - 20}" y="505" width="${i === 5 ? 120 : 160}" height="58" rx="28" fill="#FDA4AF" stroke="#BE123C" stroke-width="5"/>`;
sm += mv("mono1", -150, 290, 0.75, chr("mono1", "mono"));
sm += mv("mac2", 975, 800, 0.62, chr("mac2", "mac"), 0);
J(`tl.to("#rbcs",{x:-260,duration:6,ease:"none"},34.4);`);
J(`tl.to("#mv-mono1",{x:1125,duration:2.0,ease:"power1.inOut"},34.5);tl.to("#mv-mono1",{y:270,scaleX:.55,scaleY:1.25,duration:.9,ease:"power1.in"},36.6);tl.to("#mv-mono1",{y:510,scaleX:1,scaleY:1,duration:.6,ease:"back.out(2)"},37.5);`);
J(`tl.to("#mv-mono1",{opacity:0,scale:.6,duration:.4},38.2);tl.fromTo("#mv-mac2",{opacity:0,scale:.4},{opacity:1,scale:1,duration:.6,ease:"back.out(2)",immediateRender:false},38.3);`);

const HTML = [scene("scS", st), scene("scM", sm)];

// ---------- overlay HTML ----------
const NAMES = { neu: ["NEUTRÒFIL", "#7C3AED"], mac: ["MACRÒFAG", "#DB2777"], den: ["CÈL·LULA DENDRÍTICA", "#EA580C"], nk: ["CÈL·LULA NK", "#0D9488"], b: ["LIMFÒCIT B", "#2563EB"], cd4: ["LIMFÒCIT T CD4", "#16A34A"], cd8: ["LIMFÒCIT T CD8", "#DC2626"] };
let ovl = Object.entries(NAMES).map(([k, [n, c]]) => `<div class="nm" id="nm-${k}" style="background:${c}">${n}</div>`).join("");
const PH = [
  ["phNeu", "neutro_smear.jpg", "Neutròfil · microscopi òptic"],
  ["phNeu2", "neutro_bact.png", "Neutròfils amb bacteris a dins", "contain"],
  ["phMac", "macro_sem.jpg", "Macròfag · microscopi electrònic"],
  ["phMono", "mono_illu_c.jpg", "Monòcit · il·lustració"],
  ["phDen", "dendri2.jpg", "Cèl·lula dendrítica · microscopi"],
  ["phDen2", "dendri_sem.jpg", "Cèl·lula dendrítica · microscopi electrònic"],
  ["phNk", "nk_sem.jpg", "Cèl·lula NK · microscopi electrònic"],
  ["phB", "b_illu_c.jpg", "Limfòcit B · il·lustració"],
  ["phPla", "plasma_smear.jpg", "Plasmòcits · microscopi òptic"],
  ["phT", "tcell_sem.jpg", "Limfòcit T · microscopi electrònic"],
  ["phT8", "killerT.jpg", "Limfòcits T CD8 atacant una cèl·lula"],
];
ovl += PH.map(([id, f, c, fit]) => `<div class="ph" id="${id}"><img src="assets/img/${f}" style="object-fit:${fit || "cover"}"/><div class="cap">${c}</div></div>`).join("");
const LAB = { lInf: "Inflamació", lFag: "Fagocitosi", lFag2: "Fagocitosi", lRes: "Restes cel·lulars", lCit: "Citocines", lAnt: "Presenta antígens", lAg: "Antigen", lGan: "Gangli limfàtic", lLT: "Limfòcit T", lRE: "Resposta específica", lCI: "Cèl·lula infectada", lCT: "Cèl·lula tumoral", lAg2: "Antigen", lPla: "Plasmòcit", lAc: "Anticossos", lMem: "Cèl·lules de memòria", lRec: "Reconeix", lDes: "Destrueix" };
ovl += Object.entries(LAB).map(([id, t]) => `<div class="plab" id="${id}">${t}</div>`).join("");
ovl += `<div class="chip" id="kSang" style="left:150px;top:40px">Sang</div><div class="chip" id="kTeix" style="left:150px;top:600px">Teixit</div>`;
ovl += `<div class="chip" id="kMono" style="left:640px;top:150px">Monòcit</div><div class="chip" id="kMac" style="left:1330px;top:860px">Macròfag</div>`;
ovl += `<div class="chip big" id="kXar" style="left:960px;top:40px">Xarxa de defensa</div>`;
ovl += `<div class="chip big" id="kRap" style="left:470px;top:170px">Ràpides</div><div class="chip big" id="kEsp" style="left:1460px;top:170px">Específiques</div>`;
ovl += `<div id="title">QUI FA MILLOR FEINA?</div>`;

// ---------- línia de temps ----------
J(`gsap.set("#scS",{opacity:1});`);
MAIN.forEach((k) => J(`gsap.set("#w-${k}",{x:${BX(k).toFixed(0)},y:${BY},scale:0.001});`));
// intro
J(`tl.to("#beams",{opacity:1,duration:1.4},0.2);`);
MAIN.forEach((k, i) => J(`tl.to("#w-${k}",{scale:${BS[k]},duration:.5,ease:"back.out(2.2)"},${0.7 + i * 0.32});`));
J(`pop("trophy",2.0,1);tl.to("#trophy",{rotation:6,svgOrigin:"0 0",duration:.6,yoyo:true,repeat:5,ease:"sine.inOut"},2.6);tl.to("#trophy",{scale:.001,svgOrigin:"0 0",duration:.35},6.4);`);
J(`tl.fromTo("#title",{opacity:0,scale:.6},{opacity:1,scale:1,duration:.5,ease:"back.out(2)",immediateRender:false},2.4);tl.to("#title",{opacity:0,duration:.3},6.3);`);

// parpelleig per a tothom
MAIN.forEach((k, i) => { const r = R(40 + i); for (let t = 1.5 + r() * 2; t < DUR - 0.3; t += 2.6 + r() * 2.6) J(`blink("${k}",${t.toFixed(2)});`); });
["mono1", "mac2"].forEach((k) => J(`blink("${k}",36.0);blink("${k}",39.5);`));

// torns
function turn(k, tIn, tOut, talkSegs) {
  J(`tl.to("#w-${k}",{x:${CX},y:${CY},scale:${CS[k]},duration:.55,ease:"power3.out"},${tIn});hop("${k}",${tIn + 0.5});`);
  if (tOut) J(`tl.to("#w-${k}",{x:${BX(k).toFixed(0)},y:${BY},scale:${BS[k]},duration:.5,ease:"power2.inOut"},${tOut});`);
  talkSegs.forEach(([a, b]) => J(`talk("${k}",${a},${b});`));
  // els altres miren cap al centre
  MAIN.filter((o) => o !== k).forEach((o) => { const dx = Math.max(-8, Math.min(8, (CX - BX(o)) / 60)); J(`tl.to(".${o}-iris",{x:${dx.toFixed(1)},y:-5,duration:.3},${tIn + 0.3});`); });
  J(`tl.to(".${k}-iris",{x:6,y:0,duration:.3},${tIn + 0.3});`);
}
function name(k, a, b) { J(`tl.fromTo("#nm-${k}",{opacity:0,x:-90},{opacity:1,x:0,duration:.45,ease:"back.out(1.8)",immediateRender:false},${a});tl.to("#nm-${k}",{opacity:0,duration:.3},${b});`); }
function photo(id, a, small, out) { J(`tl.fromTo("#${id}",{opacity:0,scale:.75,x:0,y:0},{opacity:1,scale:1,duration:.5,ease:"back.out(1.6)",immediateRender:false},${a});`); if (small) J(`tl.to("#${id}",{x:516,y:-112,scale:.4,duration:.6,ease:"power2.inOut"},${small});tl.to("#${id} .cap",{opacity:0,duration:.2},${small});`); J(`tl.to("#${id}",{opacity:0,duration:.3},${out});`); }
function photoS(id, a, out) { J(`tl.fromTo("#${id}",{opacity:0,x:516,y:-112,scale:.3},{opacity:1,scale:.4,duration:.45,ease:"back.out(2)",immediateRender:false},${a});tl.set("#${id} .cap",{opacity:0},${a});tl.to("#${id}",{opacity:0,duration:.3},${out});`); }
function panel(p, a, b) { J(`tl.to("#panel",{opacity:1,duration:.35},${a});tl.to("#${p}",{opacity:1,duration:.35},${a});tl.to("#${p}",{opacity:0,duration:.3},${b});tl.to("#panel",{opacity:0,duration:.3},${b});`); }
function lab(id, a, b) { J(`chip("${id}",${a},${b});`); }

// 1 · Neutròfil
turn("neu", 6.5, null, [[7.18, 13.4], [13.5, 20.2]]);
J(`rot("#neu-armR",7.4,.35,-75);rot("#neu-armR",9.0,.4,0);rot("#neu-armL",13.6,.4,95);rot("#neu-armR",13.6,.4,-95);rot("#neu-armL",15.0,.4,0);rot("#neu-armR",15.0,.4,0);`);
name("neu", 7.0, 20.3); photo("phNeu", 7.4, 11.0, 15.2); photoS("phNeu2", 15.0, 20.3); panel("p1", 11.0, 20.3);
lab("lInf", 12.2, 13.6); lab("lFag", 13.7, 20.2);
// 2 · Macròfag (aparta el neutròfil)
J(`tl.to("#w-neu",{x:180,y:640,scale:.55,duration:.5,ease:"power2.out"},20.35);tl.to("#w-neu",{x:${BX("neu").toFixed(0)},y:${BY},scale:${BS.neu},duration:.5},24.2);`);
turn("mac", 20.4, 34.5, [[21.06, 24.0], [24.8, 32.6], [32.74, 34.4]]);
J(`rot("#mac-armL",21.3,.4,55);rot("#mac-armL",23.9,.4,0);tl.to(["#neu-browL"],{rotation:18,svgOrigin:"0 0",duration:.25},22.5);tl.to(["#neu-browR"],{rotation:-18,svgOrigin:"0 0",duration:.25},22.5);`);
J(`rot("#mac-armR",30.5,.4,-80);rot("#mac-armR",32.5,.3,0);rot("#mac-armL",32.8,.35,70);rot("#mac-armL",34.2,.3,0);tl.to(".neu-iris",{x:6,y:-8,duration:.3},33.1);`);
J(`tl.to(["#neu-browL","#neu-browR"],{rotation:0,svgOrigin:"0 0",duration:.3},40);`);
name("mac", 20.9, 34.45); photo("phMac", 21.2, 25.0, 34.45); panel("p2", 25.0, 34.45);
lab("lFag2", 25.3, 27.4); lab("lRes", 27.6, 29.3); lab("lCit", 29.4, 30.5); lab("lAnt", 30.6, 34.4);
// 3 · Narradora: monòcit → macròfag
J(`tl.to("#scM",{opacity:1,duration:.4},34.45);tl.to("#scM",{opacity:0,duration:.4},40.1);`);
lab("kSang", 34.8, 40.0); lab("kTeix", 34.8, 40.0); lab("kMono", 35.0, 38.2); lab("kMac", 38.6, 40.0); photoS("phMono", 35.2, 40.0);
// 4 · Cèl·lula dendrítica
turn("den", 40.4, 57.9, [[41.5, 44.76], [45.26, 52.7], [52.8, 57.7]]);
J(`rot("#den-armR",42.7,.35,-80);rot("#den-armR",44.2,.35,0);rot("#den-armL",52.9,.4,95);rot("#den-armR",52.9,.4,-95);rot("#den-armL",55.0,.4,0);rot("#den-armR",55.0,.4,0);`);
name("den", 41.2, 57.85); photo("phDen", 41.6, 45.2, 51.0); photoS("phDen2", 50.8, 57.85); panel("p4", 45.2, 57.85);
lab("lAg", 45.5, 48.4); lab("lGan", 48.7, 50.7); lab("lLT", 50.9, 54.7); lab("lRE", 54.9, 57.8);
// 5 · NK
J(`tl.to("#w-nk",{rotation:360,duration:.55,ease:"power2.out"},58.0);`);
turn("nk", 58.0, 70.75, [[58.73, 62.68], [63.44, 63.8], [64.38, 70.6]]);
J(`rot("#nk-armL",59.2,.4,40);rot("#nk-armL",62.4,.3,0);hop("nk",63.4);rot("#nk-armR",63.4,.25,-110);rot("#nk-armR",65.0,.4,0);`);
J(`cam("scS-cam",63.35,.35,${CX},${CY},1.12,"power3.out");cam("scS-cam",64.6,.6,960,540,1);`);
name("nk", 58.7, 70.7); photo("phNk", 59.0, 63.6, 70.7); panel("p5", 63.6, 70.7);
lab("lCI", 64.2, 67.3); lab("lCT", 67.5, 70.6);
// 6 · Limfòcit B
turn("b", 70.8, 84.85, [[71.42, 79.95], [80.06, 84.7]]);
J(`rot("#b-armR",71.6,.35,-70);rot("#b-armR",73.2,.35,0);rot("#b-armL",76.3,.4,90);rot("#b-armR",76.3,.4,-90);rot("#b-armL",78.0,.4,0);rot("#b-armR",78.0,.4,0);`);
name("b", 71.3, 84.8); photo("phB", 71.6, 73.6, 76.6); photoS("phPla", 76.4, 84.8); panel("p6", 73.6, 84.8);
lab("lAg2", 73.8, 76.0); lab("lPla", 76.3, 77.9); lab("lAc", 78.0, 80.5); lab("lMem", 80.8, 84.7);
// 7 · Limfòcit T CD4 (coordina)
turn("cd4", 84.9, 98.45, [[85.46, 88.3], [88.61, 89.35], [89.44, 94.14], [94.46, 98.4]]);
J(`hop("cd4",88.6);rot("#cd4-armL",88.65,.3,75);rot("#cd4-armL",89.6,.3,0);rot("#cd4-armL",94.6,.4,95);rot("#cd4-armL",96.4,.4,0);`);
name("cd4", 85.3, 98.4); photo("phT", 85.6, 89.3, 98.4);
MAIN.filter((k) => k !== "cd4").forEach((k, i) => { const t = 89.6 + i * 0.4; J(`tl.to("#ln${i}",{strokeDashoffset:0,duration:.5,ease:"power2.out"},${t});tl.to("#lg${i}",{opacity:1,duration:.3},${t + 0.45});hop("${k}",${t + 0.45});`); });
J(`tl.set("#links",{opacity:1},89.5);tl.to("#links",{opacity:0,duration:.5},95.0);`);
// 8 · Limfòcit T CD8
turn("cd8", 98.45, 105.2, [[98.56, 105.0]]);
J(`rot("#cd8-armR",98.9,.35,-60);rot("#cd8-armR",100.2,.35,0);rot("#cd8-armL",102.3,.3,80);rot("#cd8-armL",103.6,.3,0);`);
name("cd8", 98.5, 105.15); photo("phT8", 98.8, 101.2, 105.15); panel("p8", 101.2, 105.15);
lab("lRec", 102.4, 103.8); lab("lDes", 103.9, 105.1);
// 9 · Narradora: xarxa
J(`tl.to("#beams",{opacity:.4,duration:.6},105.3);tl.to(["#benchBar","#podium"],{opacity:0,duration:.6},105.4);`);
MAIN.forEach((k, i) => { const [x, y] = NET[k]; J(`tl.to("#w-${k}",{x:${x.toFixed(0)},y:${y.toFixed(0)},scale:${(BS[k] * 2).toFixed(2)},duration:.9,ease:"power2.inOut"},${105.6 + i * 0.12});tl.to(".${k}-iris",{x:${(((960 - x) / 560) * 7).toFixed(1)},y:${(((545 - y) / 300) * 6).toFixed(1)},duration:.4},${106.6});`); });
J(`tl.to("#net",{opacity:1,duration:.1},110.1);`);
J(`$$("#net .nl").forEach((e,i)=>tl.to(e,{strokeDashoffset:0,duration:.6,ease:"power2.out"},110.2+i*.18));`);
lab("kXar", 110.4, 115.6);
J(`tl.to("#net",{opacity:0,duration:.4},115.4);`);
const SPLIT = { neu: [300, 440], mac: [640, 450], den: [300, 800], nk: [640, 800], b: [1290, 450], cd4: [1630, 450], cd8: [1460, 800] };
MAIN.forEach((k, i) => { const [x, y] = SPLIT[k]; J(`tl.to("#w-${k}",{x:${x},y:${y},duration:.8,ease:"power2.inOut"},${115.7 + i * 0.06});tl.to(".${k}-iris",{x:0,y:0,duration:.3},115.8);`); });
lab("kRap", 116.2, 121.4); lab("kEsp", 118.4, 121.4);
J(`pop("shEnd",119.6,.75);`);
MAIN.forEach((k, i) => J(`hop("${k}",${(119.9 + i * 0.1).toFixed(2)});`));

// ---------- runtime ----------
const RUNTIME = `
const tl = gsap.timeline({ paused: true });
const $$ = (s) => Array.from(document.querySelectorAll(s));
gsap.set($$("svg g[id], svg circle[id], svg path[id]"),{svgOrigin:"0 0"});
function cam(id,t,d,x,y,s,ease){ if(s>=1){ x=Math.min(Math.max(x,960/s),1920-960/s); y=Math.min(Math.max(y,540/s),1080-540/s); } tl.to("#"+id,{x:960-x*s,y:540-y*s,scale:s,duration:d,ease:ease||"power2.inOut"},t); }
function rot(sel,t,d,deg,ease){ tl.to(sel,{rotation:deg,svgOrigin:"0 0",duration:d,ease:ease||"power2.inOut"},t); }
function pop(id,t,s){ tl.to("#"+id,{scale:s,svgOrigin:"0 0",duration:.45,ease:"back.out(2)"},t); }
function hop(p,t){ tl.to("#"+p+"-body",{y:-38,duration:.16,ease:"power1.out"},t); tl.to("#"+p+"-body",{y:0,duration:.2,ease:"bounce.out"},t+.16); }
function talk(p,t0,t1){
  tl.set("#"+p+"-mouthC",{opacity:0},t0);
  let t=t0,i=0;
  while(t<t1-.15){ const a=.55+.45*Math.abs(Math.sin(i*1.7+p.length)); const d=.075+.04*Math.abs(Math.sin(i*2.3+1));
    tl.to("#"+p+"-mouthO",{scaleY:a,svgOrigin:"0 0",duration:d,ease:"sine.inOut"},t);
    tl.to("#"+p+"-mouthO",{scaleY:.15,svgOrigin:"0 0",duration:d,ease:"sine.inOut"},t+d); t+=2*d; i++; }
  tl.to("#"+p+"-mouthO",{scaleY:.001,svgOrigin:"0 0",duration:.08},t); tl.set("#"+p+"-mouthC",{opacity:1},t+.08);
}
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
.nm{position:absolute;left:56px;top:48px;opacity:0;font:400 70px "Archivo Black",Inter,sans-serif;color:#fff;padding:14px 40px 18px;border-radius:26px;border:7px solid #fff;box-shadow:0 12px 0 rgba(0,0,0,.35);white-space:nowrap;letter-spacing:.01em}
.ph{position:absolute;left:1010px;top:150px;width:840px;height:600px;opacity:0;transform-origin:0 0;background:#fff;border-radius:26px;padding:12px;box-shadow:0 18px 40px rgba(0,0,0,.45)}
.ph img{display:block;width:100%;height:516px;border-radius:16px;background:#000}
.ph .cap{height:60px;display:flex;align-items:center;justify-content:center;font:800 34px Nunito,Inter,sans-serif;color:#1E293B}
.plab{position:absolute;left:1430px;top:338px;transform:translateX(-50%);opacity:0;font:400 44px "Archivo Black",Inter,sans-serif;color:#1E293B;background:#FDE047;padding:6px 30px;border-radius:999px;border:5px solid #1E293B;white-space:nowrap}
.chip{position:absolute;transform:translateX(-50%);opacity:0;font:400 52px "Archivo Black",Inter,sans-serif;color:#1E293B;background:#fff;padding:8px 34px;border-radius:999px;border:6px solid #1E293B;box-shadow:0 8px 0 rgba(15,23,42,.25);white-space:nowrap}
.chip.big{font-size:66px;background:#FDE047;padding:10px 44px}
#title{position:absolute;left:0;right:0;top:640px;text-align:center;opacity:0;font:400 92px "Archivo Black",Inter,sans-serif;color:#FDE047;text-shadow:0 8px 0 #4C1D95}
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
