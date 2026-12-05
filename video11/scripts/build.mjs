// Genera index.html del vídeo 11 (immunitat innata i adaptativa). node scripts/build.mjs
import fs from "fs";
import { chr, INK, yAb } from "./cells.mjs";
import { cast } from "./people.mjs";
import * as A from "./art.mjs";
import * as A9 from "./art9.mjs";

const DUR = 156.33;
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

// =============== S1 · En Pau → dins del cos (0–2.9) ===============
{
  let s = `<rect width="1920" height="1080" fill="url(#gRoom)"/><rect y="880" width="1920" height="200" fill="#CBD5E1"/><rect y="870" width="1920" height="14" fill="#94A3B8"/>`;
  s += `<rect x="1300" y="160" width="380" height="300" rx="16" fill="#FEF9C3" stroke="#64748B" stroke-width="10"/><path d="M1490 160 V460 M1300 310 H1680" stroke="#64748B" stroke-width="8"/>`;
  s += `<rect x="240" y="300" width="300" height="200" rx="12" fill="#fff" stroke="#64748B" stroke-width="8"/><circle cx="330" cy="380" r="34" fill="#FCA5A5"/><path d="M270 470 L360 400 L420 450 L470 410 L520 470Z" fill="#86EFAC"/>`;
  s += at(960, 330, cast("pau", { id: "pauA" }), 0.85);
  s += `<g transform="translate(960 470)"><circle id="s1glow" r="150" fill="url(#gGlow)" opacity="0"/></g>`;
  scene("s1", DEFS + s);
  sceneT("s1", 0, 2.9);
  J(`tl.to("#s1glow",{opacity:1,duration:.6},1.0);cam("s1-cam",1.4,1.4,960,470,3.2,"power2.in");blink("pauA",0.9);`);
}
// =============== S1b · Dos equips (2.6–7.9) ===============
{
  let s = tissueBg(11) + `<path d="M960 120 V1000" stroke="#fff" stroke-width="6" stroke-dasharray="20 18" opacity=".5"/>`;
  [["t1n", "neu", 250, 640, 0.62], ["t1m", "mac", 500, 600, 0.5], ["t1k", "nk", 740, 650, 0.62], ["t1b", "b", 1180, 650, 0.62], ["t1c", "cd4", 1430, 620, 0.62], ["t1d", "cd8", 1680, 650, 0.62]].forEach(([id, k, x, y, sc], i) => {
    s += C(id, k, x, y, sc, 0);
    popIn(id, (i < 3 ? 3.0 : 5.5) + (i % 3) * 0.3);
  });
  scene("s1b", DEFS + s);
  sceneT("s1b", 2.6, 7.9);
  chipH("cInn", "Immunitat innata", 480, 170, 2.8, 7.8, "big");
  chipH("cNat", "natural", 480, 290, 4.4, 7.8);
  chipH("cAda", "Immunitat adaptativa", 1440, 170, 5.3, 7.8, "big");
  chipH("cEsp", "específica", 1440, 290, 5.9, 7.8);
}
// =============== S2 · Barreres superades (7.8–13.9) ===============
{
  let s = `<rect width="1920" height="1080" fill="url(#gBg)"/><rect width="1920" height="380" fill="url(#gLumen)"/>`;
  for (let i = 0; i < 12; i++) { const x = i * 170 - 30; s += `<rect x="${x}" y="370" width="164" height="120" rx="26" fill="#FBCFE8" stroke="#BE185D" stroke-width="5"/><ellipse cx="${x + 82}" cy="440" rx="26" ry="18" fill="#DB2777" opacity=".45"/>`; }
  const vs = [[260, 180], [520, 260], [790, 150], [1110, 250], [1380, 160], [1650, 240]];
  vs.forEach(([x, y], i) => (s += mv(`s2v${i}`, x, y, 1, VIR(36))));
  s += `<rect id="s2al" width="1920" height="1080" fill="url(#gAlarm)" opacity="0"/>`;
  s += C("s2n", "neu", -200, 820, 0.55) + C("s2m", "mac", 2120, 800, 0.45);
  scene("s2", DEFS + s);
  sceneT("s2", 7.8, 13.9);
  vs.forEach((_, i) => J(`tl.to("#mv-s2v${i}",{y:${i % 2 ? 40 : 60},rotation:40,duration:${i === 2 || i === 3 ? 0.6 : 1.3},ease:"sine.inOut",yoyo:true,repeat:${i === 2 || i === 3 ? 1 : 3}},${7.9 + i * 0.15});`));
  // dos virus travessen la barrera (entre dues cèl·lules)
  J(`tl.to("#mv-s2v2",{x:${820 - 790},y:${640 - 150},duration:1.6,ease:"power1.in"},10.6);tl.to("#mv-s2v3",{x:${1160 - 1110},y:${690 - 250},duration:1.6,ease:"power1.in"},10.9);`);
  J(`tl.to("#s2al",{opacity:1,duration:.3,yoyo:true,repeat:5,ease:"sine.inOut"},12.1);`);
  go("s2n", 12.6, 1.0, 640, -20, "power3.out"); go("s2m", 12.7, 1.0, -720, -20, "power3.out");
  chipH("cBar", "Barreres", 960, 520, 8.8, 13.6);
  chipH("cAl", "ALARMA!", 960, 70, 12.2, 13.8, "red");
}
// =============== S3 · Fagòcits (13.8–23.5) ===============
{
  let s = tissueBg(12);
  s += C("s3n", "neu", 520, 620, 0.85) + C("s3m", "mac", 1400, 600, 0.72);
  s += mv("s3b1", 860, 380, 1, A9.bacterium(30, false, 3)) + mv("s3v1", 880, 760, 1, VIR(34));
  s += mv("s3b2", 1040, 420, 1, A9.bacterium(30, false, 5)) + mv("s3v2", 1760, 300, 1, VIR(32));
  s += burst("s3x", 520, 620, "#C4B5FD", 21.0) + burst("s3y", 1400, 600, "#F9A8D4", 21.6);
  scene("s3", DEFS + s);
  sceneT("s3", 13.8, 23.5);
  ["s3b1", "s3v1", "s3b2", "s3v2"].forEach((id, i) => J(`tl.to("#mv-${id}",{rotation:${i % 2 ? 25 : -25},duration:.6,yoyo:true,repeat:7,ease:"sine.inOut"},${14 + i * 0.2});`));
  J(`tl.to(".s3n-iris",{x:8,y:-4,duration:.3},19.1);tl.to(".s3m-iris",{x:-8,y:-4,duration:.3},19.2);hop("s3n",19.3);hop("s3m",19.4);`);
  J(`rot("#s3n-armR",19.6,.3,-80);rot("#s3m-armL",19.8,.3,80);`);
  J(`tl.to("#mv-s3b1",{x:-330,y:230,scale:.2,opacity:0,duration:.6,ease:"power2.in"},19.9);tl.to("#mv-s3v1",{x:-350,y:-130,scale:.2,opacity:0,duration:.6,ease:"power2.in"},20.15);`);
  J(`tl.to("#mv-s3b2",{x:350,y:170,scale:.2,opacity:0,duration:.7,ease:"power2.in"},20.0);tl.to("#mv-s3v2",{x:-350,y:300,scale:.2,opacity:0,duration:.6,ease:"power2.in"},20.3);`);
  J(`rot("#s3n-armR",20.5,.3,0);rot("#s3m-armL",20.6,.3,0);tl.to("#s3n-body",{scaleX:1.1,scaleY:.9,duration:.2,yoyo:true,repeat:3},20.4);tl.to("#s3m-body",{scaleX:1.1,scaleY:.9,duration:.2,yoyo:true,repeat:3},20.9);`);
  chipH("cFag", "Fagòcits", 960, 70, 15.7, 23.3, "big");
  chipH("cNeu", "Neutròfil", 520, 880, 16.8, 23.3); chipH("cMac", "Macròfag", 1400, 880, 17.7, 23.3);
  chipH("cFgc", "Fagocitosi", 960, 190, 22.3, 23.4, "red");
  J(`tl.to("#cFag",{opacity:0,duration:.2},22.2);`);
}
// =============== S4 · NK + complement (23.4–34.9) ===============
{
  let s = tissueBg(13);
  // dreta: vas sanguini amb proteïnes del complement
  s += `<rect x="980" y="0" width="940" height="1080" fill="#3A1235" opacity=".35"/><rect x="980" y="330" width="940" height="420" fill="url(#gVes)"/><rect x="980" y="318" width="940" height="16" fill="#7F1D1D"/><rect x="980" y="746" width="940" height="16" fill="#7F1D1D"/>`;
  s += `<path d="M960 0 V1080" stroke="#fff" stroke-width="6" stroke-dasharray="20 18" opacity=".5"/>`;
  { const r = R(44); s += `<g id="s4rbc">`; for (let i = 0; i < 9; i++) s += at(f0(1000 + r() * 1100), f0(380 + r() * 320), A.rbc(30)); s += `</g>`; }
  s += mv("s4bac", 1500, 540, 1, `<g transform="scale(1.6)">${A9.bacterium(30, false, 8)}</g>`);
  const cp = [];
  for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.283; cp.push([1500 + Math.cos(a) * 82, 540 + Math.sin(a) * 58]); s += `<g transform="translate(${f0(1500 + Math.cos(a) * 82)} ${f0(540 + Math.sin(a) * 58)})"><g id="s4c${i}" opacity="0"><circle r="15" fill="#FB923C" stroke="${INK}" stroke-width="3"/><text y="6" text-anchor="middle" font-family="Archivo Black" font-size="16" fill="${INK}">C</text></g></g>`; }
  s += `<g transform="translate(1500 540)"><g id="s4ring" opacity="0">${[0, 1, 2, 3, 4].map((i) => `<circle cx="${f0(Math.cos(i * 1.25) * 40)}" cy="${f0(Math.sin(i * 1.25) * 22)}" r="9" fill="#1E293B"/>`).join("")}</g></g>`;
  s += burst("s4x", 1500, 540, "#FCA5A5", 33.5, 10);
  // esquerra: NK i cèl·lula infectada
  s += C("s4k", "nk", 300, 620, 0.7) + C("s4i", "inf", 720, 600, 0.72);
  s += shoot("s4g", 400, 640, 650, 600, 26.1) + burst("s4y", 720, 600, "#CBD5E1", 27.2);
  scene("s4", DEFS + s);
  sceneT("s4", 23.4, 34.9);
  J(`tl.to("#s4rbc",{x:-180,duration:11,ease:"none"},23.4);`);
  J(`tl.to(".s4k-iris",{x:8,duration:.3},24.6);tl.to("#mv-s4k",{x:60,duration:.6},25.4);rot("#s4k-armR",25.9,.3,-90);rot("#s4k-armR",27.0,.3,0);tl.to("#mv-s4i",{scale:1.15,opacity:0,duration:.3},27.2);`);
  // les proteïnes del complement circulen i s'enganxen
  for (let i = 0; i < 10; i++) { const sx = -560 - i * 60, sy = (i % 3 - 1) * 110; J(`tl.set("#s4c${i}",{x:${sx},y:${sy},opacity:1},28.4);tl.to("#s4c${i}",{x:${sx + 380},duration:3.4,ease:"none"},28.4);tl.to("#s4c${i}",{x:0,y:0,duration:.6,ease:"back.out(1.6)"},${31.9 + i * 0.07});tl.to("#s4c${i}",{opacity:0,duration:.2},33.5);`); }
  J(`tl.to("#s4ring",{opacity:1,duration:.3},32.9);tl.to(["#mv-s4bac","#s4ring"],{opacity:0,duration:.25},33.5);`);
  chipH("cNK", "Cèl·lules NK", 480, 70, 24.6, 34.7, "big");
  chipH("cInf", "Cèl·lula infectada", 720, 840, 26.7, 28.6);
  chipH("cCom", "Sistema del complement", 1440, 70, 28.6, 34.7, "big");
  chipH("cSang", "Sang", 1440, 860, 31.4, 34.7);
}
// =============== S5 · Ràpida però sense memòria (34.8–46.7) ===============
{
  let s = tissueBg(14);
  let sw = `<rect x="-26" y="-250" width="52" height="40" rx="8" fill="#94A3B8" stroke="${INK}" stroke-width="7"/><circle r="215" fill="#fff" stroke="${INK}" stroke-width="14"/><circle r="190" fill="none" stroke="#E2E8F0" stroke-width="4"/>`;
  for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; sw += `<path d="M${f0(Math.cos(a) * 165)} ${f0(Math.sin(a) * 165)} L${f0(Math.cos(a) * 185)} ${f0(Math.sin(a) * 185)}" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`; }
  sw += `<g id="s5nd"><path d="M0 18 V-160" stroke="#EF4444" stroke-width="10" stroke-linecap="round"/></g><circle r="16" fill="${INK}"/>`;
  s += mv("s5sw", 960, 530, 1, sw);
  let nb = `<rect x="-190" y="-240" width="380" height="480" rx="20" fill="#FEF9C3" stroke="${INK}" stroke-width="8"/>`;
  for (let i = 0; i < 6; i++) nb += `<circle cx="-190" cy="${-190 + i * 76}" r="14" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
  nb += `<text y="-160" text-anchor="middle" font-family="Archivo Black,Inter" font-size="50" fill="${INK}">MEMÒRIA</text>`;
  for (let i = 0; i < 5; i++) nb += `<path d="M-140 ${-80 + i * 60} H140" stroke="#CBD5E1" stroke-width="5"/>`;
  nb += `<path id="s5x" d="M-120 -90 L120 190 M120 -90 L-120 190" stroke="#DC2626" stroke-width="26" stroke-linecap="round" stroke-dasharray="760" stroke-dashoffset="760" fill="none"/>`;
  s += mv("s5nb", 1440, 530, 1, nb, 0);
  scene("s5", DEFS + s);
  sceneT("s5", 34.8, 46.7);
  J(`tl.to("#s5nd",{rotation:2160,duration:6,ease:"power1.inOut"},35.0);`);
  J(`tl.to("#mv-s5sw",{x:-440,duration:.8,ease:"power2.inOut"},40.4);tl.fromTo("#mv-s5nb",{opacity:0,scale:.6},{opacity:1,scale:1,duration:.6,ease:"back.out(2)",immediateRender:false},40.8);tl.to("#s5x",{strokeDashoffset:0,duration:.8,ease:"power2.out"},42.4);`);
  chipH("cRap", "Ràpida i essencial", 960, 860, 36.0, 40.4, "big");
  J(`tl.to("#cRap",{x:-440,duration:.8,ease:"power2.inOut"},40.0);`);
  chipH("cNoM", "Sense memòria duradora", 1440, 860, 42.7, 46.6, "red");
}
// =============== S6 · Citocines (46.6–67.4) ===============
{
  let s = tissueBg(15);
  const ring = [["s6a", "neu"], ["s6b", "mac"], ["s6c", "nk"], ["s6d", "den"], ["s6e", "b"], ["s6f", "cd4"]];
  const P6 = ring.map((_, i) => { const a = -Math.PI / 2 + (i / 6) * 6.283; return [960 + Math.cos(a) * 520, 560 + Math.sin(a) * 300]; });
  s += `<g id="s6ring">` + ring.map(([id, k], i) => C(id, k, f0(P6[i][0]), f0(P6[i][1]), k === "mac" || k === "den" ? 0.42 : 0.5)).join("");
  const flights = [[0, 3], [1, 4], [5, 2], [3, 0], [4, 1], [2, 5], [5, 0], [1, 3]];
  flights.forEach(([a, b], i) => { s += mv(`s6e${i}`, f0(P6[a][0]), f0(P6[a][1]), 1, envelope(["#FDE047", "#7DD3FC", "#FDBA74"][i % 3]), 0);
    const t = 50.8 + i * 0.85; J(`tl.set("#mv-s6e${i}",{opacity:1},${t});tl.to("#mv-s6e${i}",{x:${f0(P6[b][0] - P6[a][0])},y:${f0(P6[b][1] - P6[a][1])},rotation:${i % 2 ? 20 : -20},duration:.9,ease:"power1.inOut"},${t});tl.to("#mv-s6e${i}",{opacity:0,duration:.15},${t + 0.9});`);
    J(`hop("${ring[b][0]}",${(t + 0.9).toFixed(2)});`); });
  s += mv("s6big", 960, 560, 2.4, envelope(), 0) + `</g>`;
  J(`tl.fromTo("#mv-s6big",{opacity:0,scale:.3},{opacity:1,scale:1,duration:.5,ease:"back.out(2)",immediateRender:false},57.4);tl.to("#s6ring",{opacity:0,duration:.4},59.0);`);
  // tres funcions
  s += `<g id="s6fun" opacity="0">`;
  s += `<path d="M640 120 V960 M1280 120 V960" stroke="#fff" stroke-width="5" stroke-dasharray="18 16" opacity=".4"/>`;
  // 1 · activar
  s += glowC("s6g1", 320, 560, 170) + C("s6s", "b", 320, 560, 0.75) + `<g id="s6z"><text x="410" y="430" font-family="Archivo Black" font-size="54" fill="#fff" opacity=".85">z</text><text x="450" y="380" font-family="Archivo Black" font-size="40" fill="#fff" opacity=".7">z</text></g>`;
  s += mv("s6e1", 80, 260, 1.2, envelope());
  // 2 · atreure
  s += `<g transform="translate(960 330)"><circle r="200" fill="url(#gHeat)"/></g>` + mv("s6v1", 900, 300, 1, VIR(30)) + mv("s6v2", 1030, 360, 1, VIR(26));
  s += C("s6n", "neu", 960, 860, 0.55);
  for (let i = 0; i < 4; i++) s += mv(`s6t${i}`, 960, 380, 0.8, envelope("#7DD3FC"), 0);
  // 3 · regular
  s += `<rect x="1570" y="220" width="60" height="560" rx="30" fill="#1E293B" stroke="#fff" stroke-width="5"/><rect x="1580" y="230" width="40" height="540" rx="20" fill="url(#gVes)" opacity=".7"/>`;
  s += `<text x="1660" y="250" font-family="Archivo Black" font-size="56" fill="#fff">+</text><text x="1660" y="790" font-family="Archivo Black" font-size="56" fill="#fff">−</text>`;
  s += mv("s6k", 1600, 500, 1, `<rect x="-70" y="-26" width="140" height="52" rx="18" fill="#FDE047" stroke="${INK}" stroke-width="6"/>`);
  s += `</g>`;
  scene("s6", DEFS + s);
  sceneT("s6", 46.6, 67.4);
  J(`gsap.set(["#s6s-lidL .lidS","#s6s-lidR .lidS"],{scaleY:1,svgOrigin:"0 0"});`);
  J(`tl.to("#s6fun",{opacity:1,duration:.5},59.2);`);
  J(`tl.to("#mv-s6e1",{x:150,y:230,rotation:20,duration:.7,ease:"power1.in"},59.9);tl.to("#mv-s6e1",{opacity:0,scale:.5,duration:.2},60.6);tl.to(["#s6s-lidL .lidS","#s6s-lidR .lidS"],{scaleY:.001,svgOrigin:"0 0",duration:.15},60.7);tl.to("#s6z",{opacity:0,duration:.2},60.7);tl.to("#s6g1",{opacity:1,duration:.3},60.8);hop("s6s",60.9);rot("#s6s-armL",61.0,.3,95);rot("#s6s-armR",61.0,.3,-95);`);
  for (let i = 0; i < 4; i++) J(`tl.set("#mv-s6t${i}",{opacity:1},${62.3 + i * 0.25});tl.to("#mv-s6t${i}",{y:440,duration:.9,ease:"power1.in"},${62.3 + i * 0.25});tl.to("#mv-s6t${i}",{opacity:0,duration:.15},${63.15 + i * 0.25});`);
  J(`tl.to(".s6n-iris",{y:-10,duration:.3},62.9);go_s6n();`.replace("go_s6n();", ""));
  go("s6n", 63.4, 1.1, 0, -280, "power2.inOut");
  J(`tl.to("#mv-s6k",{y:-240,duration:.55,ease:"power2.inOut"},64.6);tl.to("#mv-s6k",{y:200,duration:.6,ease:"power2.inOut"},65.3);tl.to("#mv-s6k",{y:-20,duration:.5,ease:"power2.inOut"},66.1);`);
  chipH("cCit", "Citocines", 960, 60, 55.9, 59.1, "big");
  chipH("cAct", "Activar", 320, 900, 59.9, 67.2); chipH("cAtr", "Atreure", 960, 960, 62.4, 67.2); chipH("cReg", "Regular", 1600, 900, 64.5, 67.2);
}
// =============== S7 · Arriba l'adaptativa (67.3–74.0) ===============
{
  let s = tissueBg(16);
  s += `<g transform="translate(960 600)"><circle r="560" fill="url(#gGlow)" opacity=".25"/></g>`;
  [["s7b", "b", 620], ["s7c", "cd4", 960], ["s7d", "cd8", 1300]].forEach(([id, k, x], i) => { s += C(id, k, x + 1300, 620, 0.85); go(id, 68.3 + i * 0.3, 1.2, -1300, 0, "power3.out"); });
  [620, 960, 1300].forEach((x, i) => (s += mv(`s7s${i}`, x + 80, 470, 1.6, star(), 0)));
  scene("s7", DEFS + s);
  sceneT("s7", 67.3, 74.0);
  [0, 1, 2].forEach((i) => J(`tl.fromTo("#mv-s7s${i}",{opacity:0,scale:.2},{opacity:1,scale:1,duration:.5,ease:"back.out(3)",immediateRender:false},${72.4 + i * 0.25});`));
  ["s7b", "s7c", "s7d"].forEach((id, i) => hop(id, 72.5 + i * 0.25));
  chipH("cAd2", "Immunitat adaptativa", 960, 80, 68.9, 73.8, "big");
  chipH("cEspc", "Molt especialitzada", 960, 900, 72.5, 73.8);
}
// =============== S8 · Dendrítica → gangli (73.9–83.0) ===============
{
  let s = tissueBg(17);
  s += `<path d="M1080 330 Q1250 170 1500 230 Q1760 280 1800 470 Q1850 640 1720 800 Q1560 930 1340 870 Q1160 820 1210 640 Q1240 560 1150 520 Q1040 460 1080 330Z" fill="#BBF7D0" stroke="#15803D" stroke-width="9"/>`;
  s += glowC("s8g", 1500, 470, 130) + C("s8t1", "cd4", 1500, 470, 0.45) + C("s8t2", "cd4", 1620, 700, 0.42) + C("s8t3", "cd4", 1380, 720, 0.42);
  s += mv("s8v", 330, 380, 1.6, VIR(40));
  const fr = [[-40, -40], [40, -30], [0, 45]];
  fr.forEach(([dx, dy], i) => (s += mv(`s8f${i}`, 330 + dx * 1.6, 380 + dy * 1.6, 1, tri())));
  s += C("s8d", "den", 380, 780, 0.55);
  s += `<path id="s8link" d="M1240 560 L1430 490" stroke="#FDE047" stroke-width="10" stroke-dasharray="14 10" opacity="0"/>`;
  scene("s8", DEFS + s);
  sceneT("s8", 73.9, 83.0);
  go("s8d", 75.3, 0.9, 30, -200, "power2.inOut"); J(`rot("#s8d-armL",75.9,.3,90);rot("#s8d-armR",75.9,.3,-90);`);
  fr.forEach(([dx, dy], i) => go(`s8f${i}`, 76.4 + i * 0.15, 0.6, f0(410 - (330 + dx * 1.6) + dx * 0.9), f0(580 - (380 + dy * 1.6) + dy * 0.9)));
  J(`tl.to("#mv-s8v",{opacity:.3,duration:.5},77.0);rot("#s8d-armL",77.4,.3,0);rot("#s8d-armR",77.4,.3,0);tl.to("#s8d-body",{rotation:15,duration:.2,yoyo:true,repeat:3},78.3);`);
  ["s8d", "s8f0", "s8f1", "s8f2"].forEach((id) => J(`tl.to("#mv-${id}",{x:"+=${1240 - 410}",y:"+=${560 - 580}",duration:1.6,ease:"power2.inOut"},78.8);`));
  J(`tl.to("#s8link",{opacity:1,duration:.3},80.4);tl.to("#s8link",{strokeDashoffset:-48,duration:2.4,ease:"none"},80.4);tl.to("#s8g",{opacity:1,duration:.4},80.7);hop("s8t1",80.9);`);
  chipH("cDen", "Cèl·lula dendrítica", 400, 950, 74.6, 82.8);
  chipH("cGan", "Gangli limfàtic", 1450, 950, 80.9, 82.8);
  chipH("cLT", "Limfòcits T", 1450, 60, 80.1, 82.8, "big");
}
// =============== S9 · Antigen i receptors (82.9–96.6) ===============
{
  let s = tissueBg(18);
  const notch = {
    sq: `M-40 -24 H-16 V-4 H16 V-24 H40 V20 H-40Z`,
    ci: `M-40 -24 H-22 A22 22 0 0 0 22 -24 H40 V20 H-40Z`,
    tr: `M-40 -24 H-20 L0 8 L20 -24 H40 V20 H-40Z`,
    wv: `M-40 -24 Q-20 0 0 -24 Q20 0 40 -24 V20 H-40Z`,
  };
  const L9 = [["s9a", 420, "sq"], ["s9b", 780, "ci"], ["s9c", 1140, "tr"], ["s9d", 1500, "wv"]];
  L9.forEach(([id, x, n], i) => {
    s += glowC(`${id}g`, x, 680, 150) + `<g id="${id}w">` + C(id, "ly", x, 680, 0.62) + `<g transform="translate(${x} 586)"><g id="${id}r"><rect x="-8" y="16" width="16" height="30" fill="#6D28D9" stroke="${INK}" stroke-width="4"/><path d="${notch[n]}" fill="#A78BFA" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></g></g></g>`;
  });
  s += mv("s9ag", 960, 260, 1, `<path d="M0 12 L20 -20 L-20 -20Z" transform="scale(1.6) translate(0 4)" fill="#EF4444" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`, 0);
  for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.283; s += `<g transform="translate(1140 600)"><g id="s9sp${i}" opacity="0">${star(["#FDE047", "#7DD3FC"][i % 2])}</g></g>`;
    J(`tl.set("#s9sp${i}",{opacity:1},${94.0 + (i % 5) * 0.12});tl.to("#s9sp${i}",{x:${f0(Math.cos(a) * 240)},y:${f0(Math.sin(a) * 200)},rotation:180,duration:1.1,ease:"power2.out"},${94.0 + (i % 5) * 0.12});tl.to("#s9sp${i}",{opacity:0,duration:.3},${94.9 + (i % 5) * 0.12});`); }
  scene("s9", DEFS + s);
  sceneT("s9", 82.9, 96.6);
  J(`tl.fromTo("#mv-s9ag",{opacity:0,scale:.3},{opacity:1,scale:1,duration:.5,ease:"back.out(2.5)",immediateRender:false},83.4);tl.to("#mv-s9ag",{rotation:10,duration:.5,yoyo:true,repeat:5,ease:"sine.inOut"},84.0);`);
  L9.forEach(([id], i) => J(`tl.to("#${id}r",{scale:1.35,svgOrigin:"0 0",duration:.25,yoyo:true,repeat:1},${86.0 + i * 0.25});`));
  // prova amb el receptor quadrat (no encaixa) i després el triangular (sí)
  J(`tl.to("#mv-s9ag",{x:-180,y:300,rotation:0,duration:.6,ease:"power2.in"},90.4);tl.to("#mv-s9ag",{x:-120,y:160,rotation:-30,duration:.4,ease:"power2.out"},91.0);`);
  J(`tl.to("#mv-s9ag",{x:180,y:328,rotation:0,duration:.6,ease:"power2.in"},91.6);tl.to("#s9cg",{opacity:1,duration:.3},92.3);hop("s9c",92.35);`);
  J(`tl.to(["#s9aw","#s9bw","#s9dw"],{opacity:.35,duration:.5},92.6);`);
  chipH("cAg", "Antigen", 960, 80, 83.8, 96.4, "big");
  chipH("cRec", "Receptors", 960, 900, 86.0, 92.2);
  chipH("cEnc", "Encaixa!", 1140, 900, 92.3, 96.4, "red");
  chipH("cActv", "Activació", 1500, 300, 94.0, 96.4);
}
// =============== S10 · Expansió clonal (96.4–110.7) ===============
{
  let s = tissueBg(19);
  const G = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) G.push([660 + c * 200, 290 + r * 180]);
  const gen = (i) => (i === 0 ? 0 : Math.floor(Math.log2(i)) + 1);
  s += `<g id="s10cl">`;
  G.forEach(([x, y], i) => (s += C(`c${i}`, "ly", x, y, 0.5, i ? 0 : 1)));
  s += `</g>`;
  [[1720, 300], [1800, 520], [1700, 760], [1830, 880], [1640, 520]].forEach(([x, y], i) => (s += mv(`s10v${i}`, x + 400, y, 1, VIR(34))));
  scene("s10", DEFS + s);
  sceneT("s10", 96.4, 110.7);
  J(`gsap.set("#mv-c0",{x:${960 - G[0][0]},y:${560 - G[0][1]}});tl.to("#mv-c0",{x:0,y:0,duration:.6,ease:"power2.inOut"},97.0);`);
  G.forEach(([x, y], i) => { if (!i) return; const g = gen(i), p = i - 2 ** (g - 1), t = 97.0 + g * 0.85;
    J(`gsap.set("#mv-c${i}",{x:${G[p][0] - x},y:${G[p][1] - y}});tl.set("#mv-c${i}",{opacity:1},${t});tl.to("#mv-c${i}",{x:0,y:0,duration:.6,ease:"back.out(1.4)"},${t});`);
    J(`tl.to("#c${p}-body",{scaleX:1.15,scaleY:.88,duration:.15,yoyo:true,repeat:1},${t - 0.25});`); });
  J(`tl.to("#s10cl",{x:-260,duration:1.0,ease:"power2.inOut"},103.0);`);
  [0, 1, 2, 3, 4].forEach((i) => J(`tl.to("#mv-s10v${i}",{x:-400,duration:1.2,ease:"power2.out"},${105.6 + i * 0.12});tl.to("#mv-s10v${i}",{rotation:20,duration:.12,yoyo:true,repeat:9},${107.6 + i * 0.05});`));
  J(`tl.to("#s10cl",{x:120,duration:2.4,ease:"power1.inOut"},107.0);`);
  for (let i = 0; i < 16; i++) J(`tl.to(".c${i}-iris",{x:8,duration:.3},106.4);`);
  chipH("cExp", "Expansió clonal", 960, 40, 100.0, 105.5, "big");
  chipH("cMult", "Es multipliquen", 960, 980, 96.9, 99.8);
}
// =============== S11 · Humoral i cel·lular (110.6–132.7) ===============
{
  let s = `<g transform="translate(960 0)">${tissueBg(20)}</g><rect width="960" height="1080" fill="#FCE7F3"/>`;
  s += `<path d="M960 0 V1080" stroke="#1E293B" stroke-width="10"/>`;
  s += C("s11p", "pla", 230, 600, 0.72);
  const fv = [[700, 330], [780, 600], [640, 840]];
  fv.forEach(([x, y], i) => (s += mv(`s11v${i}`, x, y, 1, VIR(40))));
  for (let i = 0; i < 9; i++) { const [vx, vy] = fv[i % 3], a = (Math.floor(i / 3) - 1) * 0.9 + Math.PI; s += `<g transform="translate(320 600)"><g id="s11y${i}" opacity="0">${yAb(1.1, "#F59E0B", (a * 180) / Math.PI - 90)}</g></g>`;
    J(`tl.set("#s11y${i}",{opacity:1},${118.0 + i * 0.16});tl.to("#s11y${i}",{x:${f0(vx + Math.cos(a) * 58 - 320)},y:${f0(vy + Math.sin(a) * 58 - 600)},duration:.7,ease:"power2.out"},${118.0 + i * 0.16});`); }
  s += C("s11c", "cd8", 1200, 620, 0.7) + C("s11i1", "inf", 1680, 400, 0.58) + C("s11i2", "inf", 1680, 800, 0.58);
  s += `<g transform="translate(1420 300)"><g id="s11ex" transform="scale(0.001)"><circle r="36" fill="#FDE047" stroke="${INK}" stroke-width="5"/><text y="20" text-anchor="middle" font-family="Archivo Black" font-size="54" fill="${INK}">!</text></g></g>`;
  s += shoot("s11g", 1490, 420, 1640, 400, 128.4) + burst("s11x", 1680, 400, "#CBD5E1", 129.0);
  s += shoot("s11h", 1490, 780, 1640, 800, 130.6) + burst("s11z", 1680, 800, "#CBD5E1", 131.2);
  s += `<g id="s11mid" opacity="0">` + `<rect width="1920" height="1080" fill="#0F172A" opacity=".55"/>` + mv("s11big", 960, 520, 3, VIR(40), 0) + `</g>`;
  scene("s11", DEFS + s);
  sceneT("s11", 110.6, 132.7);
  J(`tl.to("#s11mid",{opacity:1,duration:.4},114.3);tl.fromTo("#mv-s11big",{opacity:0,scale:.3},{opacity:1,scale:1,duration:.6,ease:"back.out(2)",immediateRender:false},114.6);tl.to("#mv-s11big",{rotation:30,duration:1,ease:"sine.inOut"},115.0);tl.to("#s11mid",{opacity:0,duration:.5},116.3);`);
  fv.forEach((_, i) => J(`tl.to("#mv-s11v${i}",{rotation:${i % 2 ? 15 : -15},duration:.8,yoyo:true,repeat:5,ease:"sine.inOut"},${116.4 + i * 0.2});tl.to("#mv-s11v${i}",{opacity:.35,scale:.85,duration:.6},${123.4 + i * 0.15});`));
  J(`tl.to("#s11y0,#s11y1,#s11y2,#s11y3,#s11y4,#s11y5,#s11y6,#s11y7,#s11y8",{opacity:.5,duration:.6},123.6);rot("#s11p-armR",117.8,.3,-80);rot("#s11p-armR",120.0,.3,0);`);
  go("s11c", 127.5, 0.8, 220, -200, "power2.out");
  J(`tl.to("#s11ex",{scale:1,svgOrigin:"0 0",duration:.35,ease:"back.out(3)"},127.9);tl.to("#s11ex",{scale:.001,svgOrigin:"0 0",duration:.2},128.4);tl.to("#mv-s11i1",{scale:1.15,opacity:0,duration:.3},129.0);`);
  go("s11c", 129.7, 0.8, 220, 180, "power2.inOut"); J(`tl.to("#mv-s11i2",{scale:1.15,opacity:0,duration:.3},131.2);`);
  chipH("cXar", "Xarampió", 960, 760, 114.8, 116.4, "red");
  chipH("cHum", "Resposta humoral", 480, 40, 111.2, 132.5, "big");
  chipH("cCel", "Resposta cel·lular", 1440, 40, 111.6, 132.5, "big");
  J(`tl.to(["#cHum","#cCel"],{opacity:.45,duration:.3},112.4);tl.to("#cHum",{opacity:1,duration:.3},116.6);tl.to("#cCel",{opacity:1,duration:.3},125.4);`);
  chipH("cPla", "Plasmòcit", 230, 860, 117.3, 132.5); chipH("cAnt", "Anticossos", 700, 960, 119.3, 132.5);
  chipH("cTc", "Limfòcit T citotòxic", 1300, 960, 126.8, 132.5);
}
// =============== S12 · Memòria immunològica (132.6–156.33) ===============
{
  let s = tissueBg(21);
  const L = [["m0", "b", 360], ["m1", "ly", 600], ["m2", "cd8", 840], ["m3", "b", 1080], ["m4", "ly", 1320], ["m5", "cd8", 1560]];
  L.forEach(([id, k, x], i) => (s += glowC(`${id}g`, x, 560, 130) + C(id, k, x, 560, 0.6) + mv(`${id}s`, x + 55, 470, 1.4, star(), 0)));
  for (let i = 0; i < 5; i++) s += mv(`s12v${i}`, 2100, 260 + i * 140, 1, VIR(30));
  scene("s12", DEFS + s);
  sceneT("s12", 132.6, 156.33);
  L.forEach(([id], i) => J(`tl.to("#${id}g",{opacity:1,duration:.4},${141.8 + i * 0.12});`));
  // les cèl·lules de memòria (0,2,4) es queden; les altres marxen
  [0, 2, 4].forEach((i, j) => J(`tl.fromTo("#mv-m${i}s",{opacity:0,scale:.2},{opacity:1,scale:1,duration:.5,ease:"back.out(3)",immediateRender:false},${143.4 + j * 0.3});hop("m${i}",${143.5 + j * 0.3});`));
  [1, 3, 5].forEach((i) => J(`tl.to(["#mv-m${i}","#m${i}g"],{opacity:0,duration:.6},145.2);`));
  J(`tl.to(["#m0g","#m2g","#m4g"],{opacity:0,duration:.5},146.0);`);
  [0, 2, 4].forEach((i, j) => J(`tl.to(["#mv-m${i}","#mv-m${i}s"],{x:${[-60, -100, -140][j]},duration:.8},146.2);`));
  // torna el mateix virus → reacció immediata
  [0, 1, 2, 3, 4].forEach((i) => J(`tl.to("#mv-s12v${i}",{x:-${480 + (i % 2) * 70},duration:1.2,ease:"power2.out"},${149.6 + i * 0.12});`));
  [0, 2, 4].forEach((i) => J(`tl.to(".m${i}-iris",{x:8,duration:.2},150.4);hop("m${i}",151.4);hop("m${i}",152.4);`));
  for (let i = 0; i < 10; i++) { const tv = i % 5, y0 = 560, vx = 2100 - 480 - (tv % 2) * 70, vy = 260 + tv * 140;
    s = `<g transform="translate(1280 ${y0})"><g id="s12y${i}" opacity="0">${yAb(1.0, "#F59E0B", 90 + (i - 5) * 6)}</g></g>`; HTML[HTML.length - 1] = HTML[HTML.length - 1].replace("</svg></div></div>", s + "</svg></div></div>");
    J(`tl.set("#s12y${i}",{opacity:1},${152.3 + i * 0.07});tl.to("#s12y${i}",{x:${vx - 1280 - 50},y:${vy - y0 + (i < 5 ? -20 : 20)},duration:.5,ease:"power2.out"},${152.3 + i * 0.07});`); }
  [0, 1, 2, 3, 4].forEach((i) => J(`tl.to("#mv-s12v${i}",{opacity:.3,scale:.8,duration:.4},${153.2 + i * 0.08});`));
  chipH("cMem", "Memòria immunològica", 960, 80, 137.1, 145.8, "big");
  chipH("cCM", "Cèl·lules de memòria", 960, 860, 144.3, 149.4);
  chipH("cRap2", "Més ràpida", 620, 900, 154.2, 157, "big");
  chipH("cEf", "Més eficaç", 1300, 900, 155.0, 157, "big");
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
