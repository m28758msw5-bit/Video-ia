// Genera index.html del vídeo 12 (memòria, vacunes i tolerància). node scripts/build.mjs
import fs from "fs";
import { chr, INK, yAb } from "./cells.mjs";
import { cast } from "./people.mjs";
import * as A from "./art.mjs";
import * as A9 from "./art9.mjs";

const DUR = 57.38;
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

// =============== S1 · En Pau malalt (0–5.1) ===============
{
  const bed = A.bedFront();
  let s = A.bedroom() + bed.back + at(780, 520, cast("pau", { id: "pauS", kind: "tshirt", top: "#7DD3FC", topD: "#38BDF8", redNose: true }), 0.9) + bed.front;
  s += mv("s1v", 1500, 300, 2.2, VIR(40), 0);
  scene("s1", DEFS + s);
  sceneT("s1", 0, 5.1);
  J(`gsap.set("#pauS-sick",{opacity:1});gsap.set("#pauS .spot",{opacity:1});gsap.set(["#pauS-lidL .lidS","#pauS-lidR .lidS"],{scaleY:.35,svgOrigin:"0 0"});`);
  J(`tl.fromTo("#mv-s1v",{opacity:0,scale:.3},{opacity:1,scale:1,duration:.6,ease:"back.out(2)",immediateRender:false},3.0);tl.to("#mv-s1v",{rotation:25,duration:.7,yoyo:true,repeat:2,ease:"sine.inOut"},3.6);cam("s1-cam",0.3,4.6,820,560,1.12,"sine.inOut");`);
  chipH("cXar", "Primer contacte amb el xarampió", 960, 60, 1.5, 5.0, "big");
}
// =============== S2 · Resposta primària i secundària (5.0–18.5) ===============
{
  let s = tissueBg(31);
  // gràfic
  s += `<rect x="960" y="140" width="910" height="800" rx="34" fill="#fff" stroke="${INK}" stroke-width="7"/>`;
  s += `<path d="M1040 820 H1830 M1040 820 V200" stroke="${INK}" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M1830 820 l-22 -14 v28Z M1040 200 l-14 22 h28Z" fill="${INK}"/>`;
  s += `<text x="1810" y="870" text-anchor="end" font-family="Archivo Black" font-size="34" fill="${INK}">Temps</text><text x="1010" y="190" text-anchor="end" font-family="Archivo Black" font-size="30" fill="${INK}" transform="rotate(-90 1010 190)">Anticossos</text>`;
  s += `<g transform="translate(1075 870)">${VIR(16)}</g><g id="s2m2" opacity="0"><g transform="translate(1470 870)">${VIR(16)}</g><path d="M1470 820 V230" stroke="#94A3B8" stroke-width="4" stroke-dasharray="10 10"/></g>`;
  const c1 = "M1075 815 C1140 815 1160 812 1200 780 C1250 735 1270 640 1300 640 C1335 640 1360 760 1440 808";
  const c2 = "M1470 812 C1490 790 1500 280 1560 260 C1630 240 1700 430 1820 560";
  s += `<path id="s2c1" d="${c1}" stroke="#3B82F6" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="520" stroke-dashoffset="520"/>`;
  s += `<path id="s2c2" d="${c2}" stroke="#EF4444" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="1500" stroke-dashoffset="1500"/>`;
  // esquerra: dins del cos
  s += C("s2l", "ly", 300, 640, 0.75);
  s += `<g transform="translate(300 420)"><g id="s2q" opacity="0"><circle r="36" fill="#fff" stroke="${INK}" stroke-width="5"/><text y="18" text-anchor="middle" font-family="Archivo Black" font-size="50" fill="${INK}">?</text></g></g>`;
  let clk = `<circle r="70" fill="#fff" stroke="${INK}" stroke-width="8"/><g id="s2h"><path d="M0 8 V-52" stroke="#EF4444" stroke-width="8" stroke-linecap="round"/></g><circle r="8" fill="${INK}"/>`;
  s += mv("s2clk", 700, 330, 1, clk, 0);
  s += mv("s2v", 760, 640, 1.2, VIR(36), 0);
  s += C("s2m", "b", 300, 640, 0.75, 0) + mv("s2st", 370, 540, 1.6, star(), 0);
  s += C("s2m2b", "cd8", 560, 800, 0.55, 0) + mv("s2st2", 610, 730, 1.3, star(), 0);
  for (let i = 0; i < 6; i++) s += `<g transform="translate(380 640)"><g id="s2y${i}" opacity="0">${yAb(1.0, "#F59E0B", 90 + (i - 3) * 12)}</g></g>`;
  scene("s2", DEFS + s);
  sceneT("s2", 5.0, 18.5);
  J(`tl.fromTo("#mv-s2v",{opacity:0,x:200},{opacity:1,x:0,duration:.7,ease:"power2.out",immediateRender:false},5.2);tl.to("#mv-s2v",{rotation:20,duration:.5,yoyo:true,repeat:5,ease:"sine.inOut"},5.9);`);
  J(`tl.to("#s2q",{opacity:1,duration:.3},5.6);tl.to(".s2l-iris",{x:8,duration:.3},5.5);tl.to("#mv-s2clk",{opacity:1,duration:.4},5.9);tl.to("#s2h",{rotation:720,duration:3.6,ease:"none"},5.9);`);
  J(`tl.to("#s2c1",{strokeDashoffset:0,duration:3.6,ease:"none"},5.6);`);
  J(`tl.to(["#mv-s2v","#s2q","#mv-s2clk"],{opacity:0,duration:.4},9.6);tl.to("#mv-s2l",{opacity:0,duration:.4},10.2);tl.to(["#mv-s2m","#mv-s2m2b"],{opacity:1,duration:.5},10.2);tl.fromTo(["#mv-s2st","#mv-s2st2"],{opacity:0,scale:.2},{opacity:1,scale:1,duration:.5,ease:"back.out(3)",immediateRender:false},10.6);`);
  J(`tl.to("#s2m2",{opacity:1,duration:.4},11.0);tl.fromTo("#mv-s2v",{opacity:0,x:200},{opacity:1,x:0,duration:.6,ease:"power2.out",immediateRender:false},11.0);hop("s2m",13.1);hop("s2m2b",13.3);tl.to([".s2m-iris",".s2m2b-iris"],{x:8,duration:.2},12.9);`);
  for (let i = 0; i < 6; i++) J(`tl.set("#s2y${i}",{opacity:1},${14.2 + i * 0.08});tl.to("#s2y${i}",{x:${340 + (i % 3) * 14},y:${(i - 2.5) * 22},duration:.45,ease:"power2.out"},${14.2 + i * 0.08});`);
  J(`tl.to("#mv-s2v",{opacity:.35,scale:.8,duration:.5},15.0);tl.to("#s2c2",{strokeDashoffset:0,duration:1.4,ease:"power2.out"},14.9);`);
  chipH("cRP", "Resposta primària", 1300, 420, 8.2, 18.4);
  chipH("cRS", "Resposta secundària", 1560, 165, 15.4, 18.4, "red");
  chipH("cRI", "Més ràpida i intensa", 470, 900, 17.0, 18.4, "big");
  chipH("cMem", "Cèl·lules de memòria", 470, 120, 12.9, 16.8);
}
// =============== S3 · Vacunació (18.4–27.5) ===============
{
  let s = tissueBg(32);
  let sy = `<rect x="-260" y="-48" width="420" height="96" rx="16" fill="#E0F2FE" stroke="${INK}" stroke-width="7"/><rect id="s3liq" x="-250" y="-38" width="400" height="76" rx="10" fill="#A5F3FC"/>`;
  for (let i = 0; i < 6; i++) sy += `<path d="M${-200 + i * 60} -48 v26" stroke="${INK}" stroke-width="5"/>`;
  sy += `<path d="M160 -20 H220 V20 H160Z" fill="#CBD5E1" stroke="${INK}" stroke-width="6"/><path d="M220 -5 H340 L346 0 L340 5 H220Z" fill="#94A3B8" stroke="${INK}" stroke-width="4"/>`;
  sy += `<g id="s3pl"><rect x="-420" y="-14" width="170" height="28" fill="#64748B" stroke="${INK}" stroke-width="5"/><rect x="-450" y="-56" width="30" height="112" rx="8" fill="#64748B" stroke="${INK}" stroke-width="5"/></g>`;
  s += mv("s3sy", 960, 500, 1.5, sy, 0);
  // virus de la vacuna: grisos, adormits
  const vv = (i) => `<g opacity=".9" filter="url(#fGray${i})">${VIR(30)}</g>`;
  s += `<defs><filter id="fGrayAll"><feColorMatrix type="saturate" values="0"/></filter></defs>`;
  [[1100, 420], [1240, 560], [1130, 690]].forEach(([x, y], i) => (s += mv(`s3v${i}`, 560, 500, 1, `<g filter="url(#fGrayAll)">${VIR(30)}</g><text x="22" y="-26" font-family="Archivo Black" font-size="26" fill="#fff">z</text>`, 0)));
  s += C("s3d", "den", 1520, 560, 0.5, 0);
  [[1200, 880], [1450, 880], [1700, 880]].forEach(([x, y], i) => (s += C(`s3m${i}`, ["b", "ly", "cd8"][i], x, y, 0.45, 0) + mv(`s3s${i}`, x + 45, y - 70, 1.2, star(), 0)));
  scene("s3", DEFS + s);
  sceneT("s3", 18.4, 27.5);
  J(`tl.fromTo("#mv-s3sy",{opacity:0,scale:.3,rotation:-20},{opacity:1,scale:1,rotation:0,duration:.7,ease:"back.out(1.8)",immediateRender:false},19.0);`);
  J(`tl.to("#mv-s3sy",{x:-560,scale:.6,duration:.8,ease:"power2.inOut"},22.2);tl.to("#s3pl",{x:150,duration:1.6,ease:"power1.inOut"},23.0);tl.to("#s3liq",{scaleX:.62,svgOrigin:"150 0",duration:1.6,ease:"power1.inOut"},23.0);`);
  [[1100, 420], [1240, 560], [1130, 690]].forEach(([x, y], i) => J(`tl.set("#mv-s3v${i}",{opacity:1},${23.2 + i * 0.3});tl.to("#mv-s3v${i}",{x:${x - 560},y:${y - 500},duration:.9,ease:"power2.out"},${23.2 + i * 0.3});`));
  J(`tl.to("#mv-s3d",{opacity:1,duration:.4},24.0);tl.to(".s3d-iris",{x:-8,duration:.3},24.4);hop("s3d",24.8);`);
  [0, 1, 2].forEach((i) => J(`tl.fromTo("#mv-s3m${i}",{opacity:0,scale:.3},{opacity:1,scale:1,duration:.5,ease:"back.out(2)",immediateRender:false},${25.3 + i * 0.3});tl.fromTo("#mv-s3s${i}",{opacity:0,scale:.2},{opacity:1,scale:1,duration:.45,ease:"back.out(3)",immediateRender:false},${25.8 + i * 0.3});`));
  chipH("cVac", "Vacunació", 960, 120, 21.0, 22.4, "big");
  chipH("cVac2", "Vacuna", 400, 120, 22.5, 27.4, "big");
  chipH("cIno", "Virus inactivat", 1170, 170, 24.0, 27.4);
  chipH("cMI", "Memòria immunològica", 1450, 960, 26.2, 27.4, "red");
}
// =============== S4 · En Pau protegit (27.4–30.2) ===============
{
  let s = `<rect width="1920" height="1080" fill="url(#gRoom)"/><rect y="880" width="1920" height="200" fill="#CBD5E1"/><rect y="870" width="1920" height="14" fill="#94A3B8"/>`;
  s += at(700, 330, cast("pau", { id: "pauB" }), 0.85);
  s += `<g transform="translate(700 330) scale(.85)"><rect x="-150" y="70" width="56" height="26" rx="10" fill="#FCD9B6" stroke="#B45309" stroke-width="4" transform="rotate(-12 -122 83)"/></g>`;
  s += mv("s4sh", 1120, 450, 1.3, A9.shield(110), 0);
  s += mv("s4v", 1900, 300, 1.5, VIR(40));
  scene("s4", DEFS + s);
  sceneT("s4", 27.4, 30.2);
  J(`tl.fromTo("#mv-s4sh",{opacity:0,scale:.3},{opacity:1,scale:1,duration:.5,ease:"back.out(2)",immediateRender:false},27.6);tl.to("#mv-s4v",{x:-560,y:140,rotation:-90,duration:.9,ease:"power2.in"},28.0);tl.to("#mv-s4v",{x:-200,y:-260,rotation:-200,duration:.8,ease:"power2.out"},28.9);blink("pauB",29.3);`);
  chipH("cReal", "Abans del virus real", 1300, 900, 28.6, 30.1, "big");
}
// =============== S5 · Estrany o propi (30.1–38.9) ===============
{
  let s = tissueBg(33);
  const lens = `<g id="s5lens"><path d="M0 0 L110 -110" stroke="#78350F" stroke-width="20" stroke-linecap="round"/><circle cx="150" cy="-150" r="62" fill="#E0F2FE" fill-opacity=".45" stroke="${INK}" stroke-width="12"/></g>`;
  s += C("s5l", "ly", 420, 640, 0.95, 1, { hand: lens });
  s += mv("s5a", 1150, 380, 1.4, VIR(36)) + mv("s5b", 1520, 380, 1, `<g transform="scale(1.4)">${A9.bacterium(30, false, 6)}</g>`);
  s += C("s5c", "self", 1150, 760, 0.62) + C("s5d", "self", 1520, 760, 0.62);
  const X = `<path d="M-40 -40 L40 40 M40 -40 L-40 40" stroke="#fff" stroke-width="26" stroke-linecap="round"/><path d="M-40 -40 L40 40 M40 -40 L-40 40" stroke="#DC2626" stroke-width="16" stroke-linecap="round"/>`;
  const V = `<path d="M-40 0 L-10 32 L44 -34" stroke="#fff" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M-40 0 L-10 32 L44 -34" stroke="#16A34A" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  s += mv("s5x1", 1240, 300, 1, X, 0) + mv("s5x2", 1610, 300, 1, X, 0) + mv("s5o1", 1240, 680, 1, V, 0) + mv("s5o2", 1610, 680, 1, V, 0);
  scene("s5", DEFS + s);
  sceneT("s5", 30.1, 38.9);
  J(`rot("#s5l-armR",31.0,.5,-35);tl.to(".s5l-iris",{x:8,y:-8,duration:.3},32.9);rot("#s5l-armR",32.8,.5,-70);`);
  ["s5x1", "s5x2"].forEach((id, i) => J(`tl.fromTo("#mv-${id}",{opacity:0,scale:.2},{opacity:1,scale:1,duration:.4,ease:"back.out(3)",immediateRender:false},${34.0 + i * 0.45});`));
  J(`tl.to(["#mv-s5a","#mv-s5b"],{rotation:15,duration:.15,yoyo:true,repeat:5},34.2);rot("#s5l-armR",36.0,.5,-10);tl.to(".s5l-iris",{x:8,y:6,duration:.3},36.1);`);
  ["s5o1", "s5o2"].forEach((id, i) => J(`tl.fromTo("#mv-${id}",{opacity:0,scale:.2},{opacity:1,scale:1,duration:.4,ease:"back.out(3)",immediateRender:false},${37.5 + i * 0.35});`));
  J(`hop("s5c",37.7);hop("s5d",38.05);`);
  chipH("cEst", "Estrany", 1720, 160, 34.6, 38.8, "red");
  chipH("cPro", "Propi", 1720, 930, 37.3, 38.8, "big");
}
// =============== S6 · Tolerància i autoimmunitat (38.8–57.38) ===============
{
  let s = tissueBg(34);
  s += `<rect id="s6al" width="1920" height="1080" fill="url(#gAlarm)" opacity="0"/>`;
  [[1350, 520], [1600, 700], [1350, 860], [1720, 420]].forEach(([x, y], i) => (s += C(`s6s${i}`, "self", x, y, 0.55)));
  const stop = `<path d="M0 0 V200" stroke="#64748B" stroke-width="18"/><path d="M-62 -150 L62 -150 L150 -62 L150 62 L62 150 L-62 150 L-150 62 L-150 -62Z" transform="scale(.6)" fill="#DC2626" stroke="#fff" stroke-width="12"/><text y="18" text-anchor="middle" font-family="Archivo Black" font-size="44" fill="#fff">STOP</text>`;
  s += `<g transform="translate(1000 560)"><g id="s6stop" transform="scale(0.001)">${stop}</g></g>`;
  s += C("s6a", "ly", 260, 640, 0.75);
  s += `<g transform="translate(300 860)"><g id="s6cage" opacity="0"><circle r="120" fill="#7DD3FC" fill-opacity=".25" stroke="#0EA5E9" stroke-width="8"/></g></g>` + C("s6b", "ly", 300, 860, 0.6, 0);
  s += C("s6c", "ly", 120, 360, 0.7, 0);
  s += shoot("s6g", 900, 380, 1290, 500, 54.1) + burst("s6p", 820, 640, "#C4B5FD", 46.6);
  s += `<g transform="translate(1350 520)"><circle id="s6hit" r="90" fill="#EF4444" opacity="0"/></g>`;
  scene("s6", DEFS + s);
  sceneT("s6", 38.8, 57.38);
  const angry = (k, t) => J(`tl.to("#${k}-browL",{rotation:22,duration:.2},${t});tl.to("#${k}-browR",{rotation:-22,duration:.2},${t});`);
  angry("s6a", 39.4); J(`tl.to(".s6a-iris",{x:8,duration:.2},39.4);`);
  go("s6a", 39.6, 1.6, 560, 0, "power2.in");
  J(`tl.to("#s6stop",{scale:1,svgOrigin:"0 0",duration:.45,ease:"back.out(2.5)"},41.3);tl.to("#mv-s6a",{x:470,duration:.3,ease:"power2.out"},41.9);tl.to("#s6a-body",{rotation:-12,duration:.15,yoyo:true,repeat:3},41.9);`);
  J(`tl.to("#mv-s6a",{scale:.2,opacity:0,duration:.35},46.5);`);
  // un altre queda controlat dins d'una bombolla
  J(`tl.to("#mv-s6b",{opacity:1,duration:.4},46.6);`); angry("s6b", 46.7);
  J(`tl.to("#s6cage",{opacity:1,duration:.4},47.5);tl.to(["#s6b-browL","#s6b-browR"],{rotation:0,duration:.4},48.4);tl.to(["#s6b-lidL .lidS","#s6b-lidR .lidS"],{scaleY:.5,svgOrigin:"0 0",duration:.4},48.6);`);
  // falla: cau el STOP i un limfòcit ataca les cèl·lules pròpies
  J(`tl.to("#s6stop",{rotation:80,duration:.6,ease:"bounce.out"},52.6);tl.to("#s6stop",{opacity:0,duration:.4},53.4);tl.to("#mv-s6c",{opacity:1,duration:.3},52.2);`); angry("s6c", 52.3);
  go("s6c", 53.0, 0.9, 780, 20, "power2.in");
  J(`tl.to("#s6hit",{opacity:.6,duration:.15,yoyo:true,repeat:3},54.6);tl.to("#s6s0-mouthC",{rotation:180,svgOrigin:"0 8",duration:.2},54.7);tl.to(["#s6s0-browL"],{rotation:-20,duration:.2},54.7);tl.to(["#s6s0-browR"],{rotation:20,duration:.2},54.7);tl.to("#s6al",{opacity:1,duration:.4,yoyo:true,repeat:5,ease:"sine.inOut"},54.8);`);
  chipH("cPT", "Propis teixits", 1500, 980, 40.0, 43.8);
  chipH("cTol", "Tolerància immunològica", 960, 60, 44.0, 51.2, "big");
  chipH("cEli", "Eliminen", 780, 800, 46.4, 47.6); chipH("cCon", "Controlen", 300, 640, 47.6, 51.2);
  chipH("cAut", "Malalties autoimmunitàries", 960, 60, 54.8, 57.38, "red");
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
