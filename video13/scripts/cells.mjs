// Personatges-cèl·lula 2D (vídeo 10). Cada personatge: <g id="w-ID"> (posició) > <g id="ID-body"> (bot) > forma, nucli, braços, cara, accessoris.
// Ids compatibles amb talk/blink: ID-mouthC, ID-mouthO, ID-lidL .lidS, ID-lidR .lidS, .ID-iris, ID-armL, ID-armR, ID-browL/R
import { rnd } from "./art.mjs";
export const INK = "#1E293B";
const f1 = (n) => +n.toFixed(1);

function blob(R, n, amp, seed) {
  const r = rnd(seed), pts = [];
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; const rr = R * (1 + (r() - 0.5) * amp); pts.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
  let d = "";
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (!i) d += `M${f1(p1[0])} ${f1(p1[1])}`;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${f1(c1[0])} ${f1(c1[1])} ${f1(c2[0])} ${f1(c2[1])} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return d + "Z";
}
export const yAb = (s = 1, col = "#F59E0B", rot = 0) =>
  `<g transform="rotate(${rot}) scale(${s})"><path d="M0 22 V0 M0 0 L-16 -22 M0 0 L16 -22" stroke="${col}" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="-17" cy="-24" r="6" fill="#FDE047"/><circle cx="17" cy="-24" r="6" fill="#FDE047"/></g>`;

const K = {
  neu: { R: 130, fill: "#E9D5FF", dk: "#7C3AED", seed: 3 },
  mac: { R: 175, fill: "#FBCFE8", dk: "#BE185D", seed: 7 },
  mono: { R: 115, fill: "#E0E7FF", dk: "#4F46E5", seed: 4 },
  den: { R: 105, fill: "#FED7AA", dk: "#C2410C", seed: 11 },
  nk: { R: 120, fill: "#99F6E4", dk: "#0F766E", seed: 5 },
  b: { R: 112, fill: "#BFDBFE", dk: "#1D4ED8", seed: 8 },
  pla: { R: 130, fill: "#C7D2FE", dk: "#3730A3", seed: 12 },
  cd4: { R: 112, fill: "#BBF7D0", dk: "#15803D", seed: 9 },
  cd8: { R: 112, fill: "#FECACA", dk: "#B91C1C", seed: 10 },
  self: { R: 108, fill: "#FFE4E6", dk: "#E11D48", seed: 15 },
  ly: { R: 112, fill: "#DDD6FE", dk: "#6D28D9", seed: 14 },
  inf: { R: 105, fill: "#E2E8F0", dk: "#64748B", seed: 13 },
};

export function chr(id, kind, o = {}) {
  const k = K[kind], R = k.R, r = rnd(k.seed);
  let back = "", shape = "", inner = "", acc = "", top = "";
  const st = `stroke="${INK}" stroke-width="6" stroke-linejoin="round"`;
  // ---------- forma i interior ----------
  if (kind === "mac") {
    for (let i = 0; i < 5; i++) { const a = -2.6 + i * 1.25; back += `<path d="M${f1(Math.cos(a - 0.25) * R * 0.8)} ${f1(Math.sin(a - 0.25) * R * 0.8)} Q${f1(Math.cos(a) * R * 1.35)} ${f1(Math.sin(a) * R * 1.35)} ${f1(Math.cos(a + 0.1) * R * 1.32)} ${f1(Math.sin(a + 0.1) * R * 1.32)} Q${f1(Math.cos(a + 0.2) * R * 1.2)} ${f1(Math.sin(a + 0.2) * R * 1.2)} ${f1(Math.cos(a + 0.3) * R * 0.8)} ${f1(Math.sin(a + 0.3) * R * 0.8)}Z" fill="${k.fill}" ${st}/>`; }
    shape = `<path d="${blob(R, 11, 0.16, k.seed)}" fill="${k.fill}" ${st}/>`;
    inner = `<ellipse cx="62" cy="88" rx="58" ry="40" fill="${k.dk}" opacity=".28"/><circle cx="-80" cy="70" r="22" fill="#fff" opacity=".55" stroke="${k.dk}" stroke-width="3"/><circle cx="-80" cy="70" r="8" fill="#F87171" opacity=".7"/><circle cx="-30" cy="115" r="16" fill="#fff" opacity=".55" stroke="${k.dk}" stroke-width="3"/><circle cx="-30" cy="115" r="6" fill="#4ADE80" opacity=".8"/><circle cx="110" cy="10" r="14" fill="#fff" opacity=".5" stroke="${k.dk}" stroke-width="3"/>`;
  } else if (kind === "den") {
    for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + (i / 8) * Math.PI * 2 + 0.2; const L = R * (1.85 + r() * 0.45), w = 0.22;
      const tip = [Math.cos(a) * L, Math.sin(a) * L], b1 = [Math.cos(a - w) * R * 0.85, Math.sin(a - w) * R * 0.85], b2 = [Math.cos(a + w) * R * 0.85, Math.sin(a + w) * R * 0.85];
      const m = [Math.cos(a + 0.12) * L * 0.6, Math.sin(a + 0.12) * L * 0.6];
      back += `<path d="M${f1(b1[0])} ${f1(b1[1])} Q${f1(m[0])} ${f1(m[1])} ${f1(tip[0])} ${f1(tip[1])} Q${f1(m[0] * 0.92)} ${f1(m[1] * 0.92)} ${f1(b2[0])} ${f1(b2[1])}Z" fill="${k.fill}" ${st}/>`;
      const br = [Math.cos(a + 0.35) * L * 0.95, Math.sin(a + 0.35) * L * 0.95];
      back += `<path d="M${f1(m[0])} ${f1(m[1])} Q${f1((m[0] + br[0]) / 2)} ${f1((m[1] + br[1]) / 2 - 8)} ${f1(br[0])} ${f1(br[1])}" stroke="${INK}" stroke-width="17" stroke-linecap="round" fill="none"/><path d="M${f1(m[0])} ${f1(m[1])} Q${f1((m[0] + br[0]) / 2)} ${f1((m[1] + br[1]) / 2 - 8)} ${f1(br[0])} ${f1(br[1])}" stroke="${k.fill}" stroke-width="7" stroke-linecap="round" fill="none"/>`;
    }
    shape = `<circle r="${R}" fill="${k.fill}" ${st}/>`;
    inner = `<ellipse cx="0" cy="62" rx="44" ry="26" fill="${k.dk}" opacity=".25"/>`;
  } else {
    shape = `<path d="${blob(R, 9, kind === "inf" ? 0.12 : 0.07, k.seed)}" fill="${k.fill}" ${st}/>`;
    if (kind === "neu") {
      inner = `<path d="M-62 78 Q-30 108 0 92 Q30 108 62 78" stroke="${k.dk}" stroke-width="14" fill="none" opacity=".5"/>` +
        [[-62, 78], [0, 92], [62, 78]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="24" fill="${k.dk}" opacity=".5"/>`).join("");
      for (let i = 0; i < 16; i++) { const a = r() * 6.28, d = R * (0.35 + r() * 0.5); const x = Math.cos(a) * d, y = Math.sin(a) * d; if (y < 15 && Math.abs(x) < 85) continue; inner += `<circle cx="${f1(x)}" cy="${f1(y)}" r="5" fill="#A78BFA"/>`; }
    } else if (kind === "mono") {
      inner = `<path d="M-60 40 Q-70 105 0 108 Q70 105 60 40 Q35 70 0 62 Q-35 70 -60 40Z" fill="${k.dk}" opacity=".4"/>`;
    } else if (kind === "nk") {
      for (let i = 0; i < 12; i++) { const a = 0.3 + r() * 2.5, d = R * (0.45 + r() * 0.4); inner += `<circle cx="${f1(Math.cos(a) * d)}" cy="${f1(Math.sin(a) * d)}" r="${f1(7 + r() * 5)}" fill="#EF4444" stroke="#7F1D1D" stroke-width="2.5"/>`; }
    } else if (kind === "b" || kind === "cd4" || kind === "cd8" || kind === "ly") {
      inner = `<circle cx="6" cy="8" r="${R * 0.74}" fill="${k.dk}" opacity=".16"/>`;
      if (kind === "b") for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i / 9) * 6.28 + 0.35; back += `<g transform="translate(${f1(Math.cos(a) * (R + 14))} ${f1(Math.sin(a) * (R + 14))})">${yAb(0.9, "#2563EB", (a * 180) / Math.PI + 90)}</g>`; }
      else for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i / 9) * 6.28 + 0.35; back += `<rect x="-6" y="-18" width="12" height="26" rx="5" fill="${k.dk}" stroke="${INK}" stroke-width="3" transform="translate(${f1(Math.cos(a) * (R + 6))} ${f1(Math.sin(a) * (R + 6))}) rotate(${f1((a * 180) / Math.PI + 90)})"/>`; }
      if (kind === "cd4" || kind === "cd8") top += `<text x="0" y="${R * 0.72}" text-anchor="middle" font-family="Archivo Black,Inter" font-size="34" fill="${k.dk}">${kind.toUpperCase()}</text>`;
    } else if (kind === "pla") {
      inner = `<circle cx="-50" cy="50" r="46" fill="${k.dk}" opacity=".35"/>` + [0, 1, 2].map((i) => `<path d="M${20 + i * 16} 30 q30 30 0 80" stroke="${k.dk}" stroke-width="5" fill="none" opacity=".35"/>`).join("");
    } else if (kind === "inf" || kind === "self") {
      inner = `<circle cx="0" cy="62" r="28" fill="${kind === "self" ? "#FDA4AF" : "#94A3B8"}" opacity=".5"/>`;
    }
  }
  // ---------- braços ----------
  const al = o.armLen || R * 0.62, ay = R * 0.18, ax = R * 0.86;
  const arm = (s) => `<g transform="translate(${f1(s * ax)} ${f1(ay)})"><g id="${id}-arm${s < 0 ? "L" : "R"}"><path d="M0 0 Q${f1(s * al * 0.6)} ${f1(al * 0.15)} ${f1(s * al * 0.7)} ${f1(al * 0.75)}" stroke="${INK}" stroke-width="24" stroke-linecap="round" fill="none"/><path d="M0 0 Q${f1(s * al * 0.6)} ${f1(al * 0.15)} ${f1(s * al * 0.7)} ${f1(al * 0.75)}" stroke="${k.fill}" stroke-width="13" stroke-linecap="round" fill="none"/><circle cx="${f1(s * al * 0.7)}" cy="${f1(al * 0.75)}" r="17" fill="${k.fill}" stroke="${INK}" stroke-width="5"/>${s > 0 && o.hand ? `<g transform="translate(${f1(s * al * 0.7)} ${f1(al * 0.75)})">${o.hand}</g>` : ""}</g></g>`;
  const arms = kind === "inf" || kind === "self" ? "" : arm(-1) + arm(1);
  // ---------- cara ----------
  const ex = R * 0.34, ey = -R * 0.2, er = 25;
  const sad = kind === "inf";
  let face = "";
  for (const s of [-1, 1]) {
    const S = s < 0 ? "L" : "R";
    face += `<g transform="translate(${f1(s * ex)} ${f1(ey)})"><ellipse rx="${er}" ry="${er * 1.15}" fill="#fff" stroke="${INK}" stroke-width="5"/><g class="${id}-iris"><circle cy="3" r="12" fill="${INK}"/><circle cx="4" cy="-2" r="4.5" fill="#fff"/></g><g id="${id}-lid${S}" transform="translate(0 ${f1(-er * 1.15 - 2)})"><ellipse class="lidS" cx="0" cy="${f1(er * 1.15 + 2)}" rx="${er + 3}" ry="${f1(er * 1.15 + 3)}" fill="${k.fill}" stroke="${INK}" stroke-width="5" transform="scale(1 0.001)"/></g>` +
      `<g transform="translate(0 ${f1(-er * 1.15 - 14)})"><path id="${id}-brow${S}" d="M${-s * 18} ${sad ? -6 : 2} Q0 -8 ${s * 18} ${sad ? 6 : 0}" stroke="${INK}" stroke-width="7" stroke-linecap="round" fill="none"/></g></g>`;
  }
  const my = R * 0.14;
  face += `<g transform="translate(0 ${f1(my)})"><path id="${id}-mouthC" d="${sad ? "M-22 12 Q0 -4 22 12" : "M-26 0 Q0 18 26 0"}" stroke="${INK}" stroke-width="6" stroke-linecap="round" fill="none"/><g id="${id}-mouthO" transform="scale(1 0.001)"><path d="M-27 -2 Q0 -8 27 -2 Q24 40 0 42 Q-24 40 -27 -2Z" fill="#7F1D1D" stroke="${INK}" stroke-width="5"/><ellipse cx="0" cy="30" rx="13" ry="7" fill="#F87171"/></g></g>`;
  if (kind !== "inf" && kind !== "cd8") face += `<ellipse cx="${f1(-ex - 18)}" cy="${f1(my + 2)}" rx="14" ry="8" fill="#FB7185" opacity=".35"/><ellipse cx="${f1(ex + 18)}" cy="${f1(my + 2)}" rx="14" ry="8" fill="#FB7185" opacity=".35"/>`;
  // ---------- accessoris ----------
  if (kind === "neu") { // cinta esportiva
    const y = -R * 0.66, w = Math.sqrt(R * R - y * y) - 4;
    acc = `<path d="M${f1(-w)} ${f1(y - 12)} Q0 ${f1(y - 26)} ${f1(w)} ${f1(y - 12)} L${f1(w + 2)} ${f1(y + 12)} Q0 ${f1(y - 2)} ${f1(-w - 2)} ${f1(y + 12)}Z" fill="#EF4444" stroke="${INK}" stroke-width="5"/><path d="M${f1(w - 4)} ${f1(y)} q40 -6 52 18 M${f1(w - 4)} ${f1(y)} q46 8 44 36" stroke="#EF4444" stroke-width="12" stroke-linecap="round" fill="none"/>`;
  }
  if (kind === "nk") { // antifaç de ninja
    acc = `<path d="M${f1(-R * 0.97)} ${f1(ey - 30)} Q0 ${f1(ey - 44)} ${f1(R * 0.97)} ${f1(ey - 30)} L${f1(R * 0.99)} ${f1(ey + 18)} Q0 ${f1(ey + 4)} ${f1(-R * 0.99)} ${f1(ey + 18)}Z" fill="#1E293B"/><path d="M${f1(R * 0.92)} ${f1(ey - 8)} q50 -20 80 6 M${f1(R * 0.92)} ${f1(ey - 2)} q44 14 66 46" stroke="#1E293B" stroke-width="14" stroke-linecap="round" fill="none"/>`;
  }
  if (kind === "cd4") { // auriculars amb micròfon
    acc = `<path d="M${f1(-R * 0.95)} ${f1(-R * 0.15)} Q${f1(-R * 0.95)} ${f1(-R * 1.25)} 0 ${f1(-R * 1.22)} Q${f1(R * 0.95)} ${f1(-R * 1.25)} ${f1(R * 0.95)} ${f1(-R * 0.15)}" stroke="${INK}" stroke-width="12" fill="none"/><rect x="${f1(-R - 16)}" y="${f1(-R * 0.35)}" width="30" height="52" rx="12" fill="#334155" stroke="${INK}" stroke-width="4"/><rect x="${f1(R - 14)}" y="${f1(-R * 0.35)}" width="30" height="52" rx="12" fill="#334155" stroke="${INK}" stroke-width="4"/><path d="M${f1(-R - 2)} ${f1(-R * 0.05)} Q${f1(-R * 0.75)} ${f1(my + 26)} -34 ${f1(my + 14)}" stroke="#334155" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="-32" cy="${f1(my + 14)}" r="9" fill="#334155"/>`;
  }
  if (kind === "cd8") { // ulleres de sol
    top += `<g transform="translate(0 ${f1(ey)})"><rect x="${f1(-ex - 34)}" y="-22" width="68" height="46" rx="16" fill="#0F172A" stroke="${INK}" stroke-width="4"/><rect x="${f1(ex - 34)}" y="-22" width="68" height="46" rx="16" fill="#0F172A" stroke="${INK}" stroke-width="4"/><path d="M${f1(-ex + 34)} -6 Q0 -16 ${f1(ex - 34)} -6" stroke="#0F172A" stroke-width="8" fill="none"/><path d="M${f1(-ex - 22)} -10 l18 -6 M${f1(ex - 22)} -10 l18 -6" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/></g>`;
  }
  if (kind === "inf") { // virus enganxats
    for (let i = 0; i < 6; i++) { const a = -2.6 + i * 0.95; inner += `<g transform="translate(${f1(Math.cos(a) * R * 0.96)} ${f1(Math.sin(a) * R * 0.96)})"><circle r="15" fill="#A855F7" stroke="#581C87" stroke-width="3"/>${[0, 1, 2, 3, 4, 5].map((j) => `<circle cx="${f1(Math.cos(j) * 19)}" cy="${f1(Math.sin(j) * 19)}" r="4" fill="#F472B6"/>`).join("")}</g>`; }
  }
  const shine = `<ellipse cx="${f1(-R * 0.5)}" cy="${f1(-R * 0.55)}" rx="${f1(R * 0.2)}" ry="${f1(R * 0.11)}" fill="#fff" opacity=".55" transform="rotate(-35 ${f1(-R * 0.5)} ${f1(-R * 0.55)})"/>`;
  const shadow = `<ellipse cx="0" cy="${R + 14}" rx="${R * 0.85}" ry="${R * 0.14}" fill="#000" opacity=".28"/>`;
  const pre = kind === "nk" ? acc : "", post = kind === "nk" ? "" : acc;
  return `<g id="w-${id}">${shadow}<g id="${id}-body">${back}${shape}${inner}${shine}${arms}${pre}${face}${post}${top}</g></g>`;
}
export const R = (kind) => K[kind].R;
export const COL = (kind) => K[kind];
