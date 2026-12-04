// Escenaris, elements biològics i icones (SVG 1920×1080)
export function rnd(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
const lerp = (a, b, t) => a + (b - a) * t;

export const DEFS = `
<defs>
  <radialGradient id="gDrop" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".9"/><stop offset=".45" stop-color="#BFE6FF" stop-opacity=".45"/><stop offset="1" stop-color="#7CC4F0" stop-opacity=".25"/></radialGradient>
  <radialGradient id="gVir" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#E9B6FF"/><stop offset=".6" stop-color="#A855F7"/><stop offset="1" stop-color="#6D28D9"/></radialGradient>
  <radialGradient id="gWbc" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".7" stop-color="#E0F2FE"/><stop offset="1" stop-color="#93C5FD"/></radialGradient>
  <radialGradient id="gRbc" cx=".5" cy=".5" r=".55"><stop offset="0" stop-color="#B91C1C"/><stop offset=".55" stop-color="#DC2626"/><stop offset="1" stop-color="#EF4444"/></radialGradient>
  <linearGradient id="gNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1E3F"/><stop offset="1" stop-color="#1E3A8A"/></linearGradient>
  <radialGradient id="gTissue" cx=".5" cy=".3" r=".9"><stop offset="0" stop-color="#7F1D4F"/><stop offset="1" stop-color="#2A0A24"/></radialGradient>
  <radialGradient id="gHeat" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#F97316" stop-opacity=".55"/><stop offset="1" stop-color="#F97316" stop-opacity="0"/></radialGradient>
  <radialGradient id="gGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FDE68A" stop-opacity=".9"/><stop offset="1" stop-color="#FDE68A" stop-opacity="0"/></radialGradient>
  <linearGradient id="gMuc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E86A7E"/><stop offset=".5" stop-color="#F38B9B"/><stop offset="1" stop-color="#D9546B"/></linearGradient>
  <filter id="fSh" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="14" stdDeviation="12" flood-color="#0F172A" flood-opacity=".22"/></filter>
  <filter id="fBlur"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="fBlur2"><feGaussianBlur stdDeviation="2.5"/></filter>
</defs>`;

// ---------- biologia ----------
export function virus(r = 40, opts = {}) {
  const n = 16;
  let spikes = "";
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    spikes += `<line x1="${(c * r * 0.9).toFixed(1)}" y1="${(s * r * 0.9).toFixed(1)}" x2="${(c * r * 1.32).toFixed(1)}" y2="${(s * r * 1.32).toFixed(1)}" stroke="${opts.spike || "#F0ABFC"}" stroke-width="${(r * 0.09).toFixed(1)}" stroke-linecap="round"/>
      <circle cx="${(c * r * 1.36).toFixed(1)}" cy="${(s * r * 1.36).toFixed(1)}" r="${(r * 0.11).toFixed(1)}" fill="${opts.knob || (i % 2 ? "#FDE047" : "#F472B6")}"/>`;
  }
  const rna = `<path d="M${-r * 0.5} ${-r * 0.1} q${r * 0.12} ${-r * 0.3} ${r * 0.25} 0 t${r * 0.25} 0 t${r * 0.25} 0 t${r * 0.25} 0" stroke="#4C1D95" stroke-width="${(r * 0.08).toFixed(1)}" fill="none" stroke-linecap="round"/>
    <path d="M${-r * 0.4} ${r * 0.3} q${r * 0.12} ${-r * 0.25} ${r * 0.22} 0 t${r * 0.22} 0 t${r * 0.22} 0" stroke="#4C1D95" stroke-width="${(r * 0.08).toFixed(1)}" fill="none" stroke-linecap="round" opacity=".7"/>`;
  return `<g class="spk">${spikes}</g><circle r="${r}" fill="url(#gVir)"/>${rna}<ellipse cx="${-r * 0.35}" cy="${-r * 0.42}" rx="${r * 0.22}" ry="${r * 0.13}" fill="#fff" opacity=".5" transform="rotate(-30 ${-r * 0.35} ${-r * 0.42})"/>`;
}

export function droplet(r, nVir, seed) {
  const R = rnd(seed);
  let v = "";
  for (let i = 0; i < nVir; i++) {
    const a = R() * 6.28, d = R() * r * 0.45;
    v += `<g transform="translate(${(Math.cos(a) * d).toFixed(1)} ${(Math.sin(a) * d).toFixed(1)})">${virus(r * 0.16)}</g>`;
  }
  return `<circle r="${r}" fill="#9BD3F5" opacity=".18"/>${v}<circle r="${r}" fill="url(#gDrop)" stroke="#E0F2FE" stroke-width="${Math.max(2, r * 0.03)}" stroke-opacity=".7"/>
    <ellipse cx="${-r * 0.38}" cy="${-r * 0.42}" rx="${r * 0.22}" ry="${r * 0.12}" fill="#fff" opacity=".75" transform="rotate(-35 ${-r * 0.38} ${-r * 0.42})"/>`;
}

export function wbc(r = 70, seed = 1) {
  const R = rnd(seed);
  let d = "";
  const n = 14;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2, rr = r * (0.9 + R() * 0.2);
    d += (i ? " L" : "M") + (Math.cos(a) * rr).toFixed(1) + " " + (Math.sin(a) * rr).toFixed(1);
  }
  return `<path d="${d}Z" fill="url(#gWbc)" stroke="#BAE6FD" stroke-width="4" stroke-linejoin="round"/>
    <g fill="#818CF8" opacity=".85"><circle cx="${-r * 0.25}" cy="${-r * 0.1}" r="${r * 0.24}"/><circle cx="${r * 0.15}" cy="${-r * 0.2}" r="${r * 0.22}"/><circle cx="${r * 0.1}" cy="${r * 0.22}" r="${r * 0.22}"/></g>
    <g fill="#C7D2FE">${Array.from({ length: 8 }, () => `<circle cx="${((R() - 0.5) * r * 1.2).toFixed(1)}" cy="${((R() - 0.5) * r * 1.2).toFixed(1)}" r="${(r * 0.05).toFixed(1)}"/>`).join("")}</g>`;
}

export function rbc(r = 50) {
  return `<ellipse rx="${r}" ry="${r * 0.92}" fill="url(#gRbc)"/><ellipse rx="${r * 0.48}" ry="${r * 0.42}" fill="#991B1B" opacity=".55"/><ellipse cx="${-r * 0.4}" cy="${-r * 0.45}" rx="${r * 0.25}" ry="${r * 0.1}" fill="#fff" opacity=".3"/>`;
}

// ---------- icones (aprox. 120 px) ----------
export const ICON = {
  thermo: `<g><circle cx="0" cy="40" r="26" fill="#EF4444"/><rect x="-13" y="-56" width="26" height="96" rx="13" fill="#fff" stroke="#334155" stroke-width="6"/><rect x="-6" y="-20" width="12" height="62" rx="6" fill="#EF4444"/><circle cx="0" cy="40" r="26" fill="#EF4444" stroke="#334155" stroke-width="6"/>
    <path d="M20 -40 h14 M20 -22 h10 M20 -4 h14" stroke="#334155" stroke-width="5" stroke-linecap="round"/></g>`,
  cough: `<g><circle r="46" fill="#FDE68A"/><path d="M-26 -10 q8 -8 16 0 M10 -10 q8 -8 16 0" stroke="#334155" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="20" rx="14" ry="10" fill="#7F1D1D"/>
    <path d="M56 -20 q14 0 22 -10 M60 6 h28 M56 32 q14 0 22 10" stroke="#64748B" stroke-width="7" fill="none" stroke-linecap="round"/></g>`,
  nose: `<g><circle r="46" fill="#FDE68A"/><path d="M-4 -28 Q-14 4 -12 12 Q0 20 14 12" stroke="#B45309" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M8 18 Q16 40 8 50 Q0 40 8 18Z" fill="#7DD3FC" stroke="#0284C7" stroke-width="3"/></g>`,
  eye: `<g><path d="M-56 0 Q0 -46 56 0 Q0 46 -56 0Z" fill="#FECACA" stroke="#334155" stroke-width="6"/><path d="M-40 -6 l14 6 M-36 12 l16 -4 M40 -6 l-14 6 M36 12 l-16 -4" stroke="#DC2626" stroke-width="4"/><circle r="18" fill="#3F7D4E"/><circle r="8" fill="#111827"/><circle cx="6" cy="-6" r="4" fill="#fff"/></g>`,
  mouth: `<g><path d="M-56 -10 Q0 -40 56 -10 Q46 40 0 44 Q-46 40 -56 -10Z" fill="#F38B9B" stroke="#334155" stroke-width="6"/><g fill="#fff" stroke="#FCA5A5" stroke-width="3"><circle cx="-24" cy="4" r="6"/><circle cx="-6" cy="16" r="6"/><circle cx="14" cy="2" r="6"/><circle cx="28" cy="18" r="6"/><circle cx="2" cy="-6" r="5"/></g></g>`,
  skin: `<g><rect x="-50" y="-50" width="100" height="100" rx="24" fill="#F6C9A4" stroke="#334155" stroke-width="6"/><g fill="#D93B3B"><circle cx="-22" cy="-18" r="9"/><circle cx="14" cy="-24" r="7"/><circle cx="-10" cy="12" r="8"/><circle cx="22" cy="10" r="10"/><circle cx="-26" cy="30" r="6"/><circle cx="8" cy="32" r="6"/></g></g>`,
};

// ---------- escenaris ----------
export function school() {
  const VP = [960, 470];
  let s = `<rect width="1920" height="1080" fill="#F2E6CE"/>`;
  // sostre, terra, paret del fons
  s += `<path d="M0 0 H1920 L1160 330 H760Z" fill="#FBF6EA"/>`;
  s += `<path d="M0 1080 H1920 L1160 640 H760Z" fill="#CFB693"/>`;
  for (let i = -8; i <= 8; i++) s += `<path d="M${960 + i * 25} 640 L${960 + i * 260} 1080" stroke="#BFA27C" stroke-width="3"/>`;
  for (const t of [0.12, 0.3, 0.52, 0.78]) { const y = lerp(640, 1080, t * t); s += `<path d="M${lerp(760, 0, t * t)} ${y} H${lerp(1160, 1920, t * t)}" stroke="#BFA27C" stroke-width="3"/>`; }
  s += `<path d="M0 0 L760 330 V640 L0 1080Z" fill="#E9D9B8"/><path d="M1920 0 L1160 330 V640 L1920 1080Z" fill="#E4D2AE"/>`;
  s += `<rect x="760" y="330" width="400" height="310" fill="#EFE2C6"/>`;
  // porta del fons
  s += `<rect x="900" y="440" width="120" height="200" fill="#8B5E34"/><rect x="920" y="460" width="80" height="70" fill="#BAE6FD" stroke="#6B4423" stroke-width="5"/><circle cx="1004" cy="560" r="5" fill="#FACC15"/>`;
  s += `<rect x="790" y="370" width="90" height="56" rx="6" fill="#16A34A"/><path d="M806 398 h58 M835 384 v28" stroke="#fff" stroke-width="7"/>`;
  s += `<rect x="1050" y="372" width="84" height="50" rx="5" fill="#fff" stroke="#CBD5E1" stroke-width="3"/><path d="M1062 388 h60 M1062 400 h44 M1062 412 h52" stroke="#94A3B8" stroke-width="4"/>`;
  // llums del sostre
  for (const t of [0.25, 0.5, 0.75]) {
    const y = lerp(0, 330, t), w = lerp(300, 120, t), h = lerp(24, 10, t);
    s += `<rect x="${960 - w / 2}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="#FFFDF2" stroke="#E5DCC5" stroke-width="2"/>`;
  }
  // taquilles a les dues parets
  const side = (sx) => {
    let o = "";
    const xs = [];
    for (let i = 0; i <= 9; i++) { const u = i / 9; xs.push(lerp(0, 760, 1 - Math.pow(1 - u, 1.6))); }
    for (let i = 0; i < 9; i++) {
      const x0 = xs[i] + 3, x1 = xs[i + 1] - 3;
      const yT = (x) => lerp(170, 382, x / 760), yB = (x) => lerp(930, 612, x / 760);
      const X = (x) => (sx < 0 ? x : 1920 - x);
      const col = i % 2 ? "#2F6FD8" : "#3B82F6";
      o += `<path d="M${X(x0)} ${yT(x0)} L${X(x1)} ${yT(x1)} L${X(x1)} ${yB(x1)} L${X(x0)} ${yB(x0)}Z" fill="${col}" stroke="#1E40AF" stroke-width="3"/>`;
      for (let k = 0; k < 3; k++) {
        const f = 0.08 + k * 0.035;
        o += `<path d="M${X(lerp(x0, x1, 0.2))} ${lerp(yT(x0), yB(x0), f)} L${X(lerp(x0, x1, 0.8))} ${lerp(yT(x1), yB(x1), f)}" stroke="#1E40AF" stroke-width="${lerp(5, 2, i / 9)}"/>`;
      }
      const hx = X(lerp(x0, x1, sx < 0 ? 0.82 : 0.82)), hy = lerp(yT(x1), yB(x1), 0.5);
      o += `<rect x="${hx - 3}" y="${hy - 14 * (1 - i / 12)}" width="6" height="${28 * (1 - i / 12)}" rx="3" fill="#CBD5E1"/>`;
    }
    return o;
  };
  s += side(-1) + side(1);
  return s;
}

export function bedroom() {
  let s = `<rect width="1920" height="1080" fill="#CFE3F5"/>`;
  for (let x = 0; x < 1920; x += 80) s += `<rect x="${x}" width="40" height="820" fill="#C2DAF0"/>`;
  s += `<rect y="790" width="1920" height="290" fill="#B98552"/>`;
  for (let y = 820; y < 1080; y += 52) s += `<path d="M0 ${y} H1920" stroke="#A26F42" stroke-width="3"/>`;
  s += `<rect y="782" width="1920" height="18" fill="#F1F5F9"/>`;
  // finestra amb cortines
  s += `<rect x="110" y="140" width="380" height="330" rx="8" fill="#93C5FD" stroke="#fff" stroke-width="14"/><path d="M300 140 V470 M110 305 H490" stroke="#fff" stroke-width="10"/>
    <circle cx="410" cy="220" r="34" fill="#FEF3C7"/><path d="M130 440 Q220 380 320 420 Q400 450 480 400 V460 H130Z" fill="#86EFAC"/>
    <path d="M80 120 Q120 300 96 500 L60 500 Q40 300 60 120Z" fill="#F59E0B"/><path d="M520 120 Q480 300 504 500 L540 500 Q560 300 540 120Z" fill="#F59E0B"/><rect x="50" y="110" width="500" height="14" rx="7" fill="#78350F"/>`;
  // pòster
  s += `<g transform="translate(1180 170) rotate(3)"><rect width="200" height="260" rx="6" fill="#1E293B"/><circle cx="100" cy="110" r="56" fill="#fff"/><path d="M100 54 L120 92 L162 96 L130 124 L140 166 L100 144 L60 166 L70 124 L38 96 L80 92Z" fill="#1E293B" transform="translate(0 0) scale(.6) translate(66 70)"/><rect x="30" y="200" width="140" height="18" rx="9" fill="#F97316"/></g>`;
  // prestatge
  s += `<rect x="640" y="250" width="300" height="14" rx="5" fill="#78350F"/><rect x="660" y="190" width="30" height="60" fill="#EF4444"/><rect x="694" y="200" width="26" height="50" fill="#22C55E"/><rect x="724" y="186" width="32" height="64" fill="#3B82F6"/><circle cx="860" cy="222" r="28" fill="#FB923C"/><path d="M834 222 h52 M860 196 v52" stroke="#9A3412" stroke-width="4"/>`;
  // porta
  s += `<rect x="1470" y="300" width="300" height="490" fill="#E5C9A6" stroke="#B98552" stroke-width="10"/><rect x="1500" y="340" width="240" height="190" rx="6" fill="none" stroke="#C9A77E" stroke-width="6"/><rect x="1500" y="560" width="240" height="190" rx="6" fill="none" stroke="#C9A77E" stroke-width="6"/><circle cx="1500" cy="560" r="12" fill="#FACC15"/>`;
  return s;
}

export function bedFront() {
  // llit: capçal darrere (bedBack) i manta davant (bedBlanket)
  return {
    back: `<rect x="420" y="430" width="720" height="380" rx="40" fill="#8B5E34"/><rect x="450" y="460" width="660" height="80" rx="30" fill="#A87444"/>
      <rect x="470" y="560" width="620" height="150" rx="60" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="6"/>`,
    front: `<path d="M380 760 Q380 700 450 700 H1110 Q1180 700 1180 760 V1080 H380Z" fill="#38BDF8"/>
      <path d="M380 760 Q380 700 450 700 H1110 Q1180 700 1180 760 V800 H380Z" fill="#E0F2FE"/>
      <g fill="#0EA5E9" opacity=".55">${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${470 + i * 130}" cy="900" r="22"/><circle cx="${535 + i * 130}" cy="1000" r="22"/>`).join("")}</g>
      <rect x="1190" y="640" width="200" height="440" rx="10" fill="#A87444"/><rect x="1210" y="690" width="160" height="12" rx="6" fill="#78350F"/>
      <path d="M1250 640 L1270 540 H1330 L1350 640Z" fill="#FDE68A"/><rect x="1294" y="600" width="12" height="40" fill="#78350F"/>
      <rect x="1220" y="600" width="44" height="40" rx="4" fill="#BAE6FD" opacity=".9"/>`,
  };
}

export function bathroom() {
  let s = `<rect width="1920" height="1080" fill="#CCEDE8"/>`;
  for (let x = 0; x < 1920; x += 96) s += `<path d="M${x} 0 V1080" stroke="#B4E0DA" stroke-width="4"/>`;
  for (let y = 0; y < 1080; y += 96) s += `<path d="M0 ${y} H1920" stroke="#B4E0DA" stroke-width="4"/>`;
  s += `<rect x="1580" y="200" width="120" height="420" rx="20" fill="#FB7185"/><rect x="1560" y="190" width="160" height="20" rx="10" fill="#94A3B8"/>`;
  s += `<rect x="190" y="260" width="200" height="16" rx="8" fill="#94A3B8"/><rect x="220" y="196" width="40" height="64" rx="8" fill="#A7F3D0"/><rect x="280" y="180" width="36" height="80" rx="8" fill="#FDE68A"/>`;
  return s;
}

export function mirrorBack() {
  // el que es veu dins del mirall (habitació reflectida)
  let s = `<rect x="560" y="80" width="800" height="760" fill="#DDF3EF"/>`;
  for (let x = 560; x < 1360; x += 80) s += `<path d="M${x} 80 V840" stroke="#C9EAE4" stroke-width="4"/>`;
  for (let y = 80; y < 840; y += 80) s += `<path d="M560 ${y} H1360" stroke="#C9EAE4" stroke-width="4"/>`;
  s += `<rect x="1180" y="160" width="110" height="300" rx="18" fill="#FDA4AF"/>`;
  return s;
}

export function mirrorFrame() {
  return `<rect x="548" y="68" width="824" height="784" rx="40" fill="none" stroke="#E2E8F0" stroke-width="26"/>
    <rect x="548" y="68" width="824" height="784" rx="40" fill="none" stroke="#94A3B8" stroke-width="4"/>
    <path d="M640 120 L760 120 L620 300 Z" fill="#fff" opacity=".25"/><path d="M1250 700 L1320 620 L1320 760Z" fill="#fff" opacity=".18"/>
    <path d="M380 860 H1540 Q1560 860 1560 880 V920 Q1560 1080 1400 1080 H520 Q360 1080 360 920 V880 Q360 860 380 860Z" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="6"/>
    <ellipse cx="960" cy="905" rx="300" ry="28" fill="#E2E8F0"/><rect x="940" y="830" width="40" height="60" rx="10" fill="#94A3B8"/><rect x="900" y="826" width="120" height="18" rx="9" fill="#CBD5E1"/>
    <rect x="1220" y="790" width="54" height="76" rx="10" fill="#A5F3FC" opacity=".9"/><rect x="1236" y="720" width="8" height="90" rx="4" fill="#F472B6"/><rect x="1252" y="730" width="8" height="80" rx="4" fill="#22C55E"/>`;
}

export function mucosa(seed = 5) {
  // primer pla de la mucosa de la galta amb taques de Koplik
  const R = rnd(seed);
  let s = `<rect width="1920" height="1080" fill="url(#gMuc)"/>`;
  for (let i = 0; i < 26; i++) s += `<path d="M${R() * 1920} ${R() * 1080} q${40 + R() * 80} ${-20 + R() * 40} ${120 + R() * 120} ${-10 + R() * 20}" stroke="#C94A63" stroke-width="${2 + R() * 3}" fill="none" opacity=".45"/>`;
  // dents (part superior i inferior)
  for (let i = 0; i < 6; i++) {
    s += `<path d="M${180 + i * 270} 0 H${420 + i * 270} V110 Q${420 + i * 270} 170 ${360 + i * 270} 170 H${240 + i * 270} Q${180 + i * 270} 170 ${180 + i * 270} 110Z" fill="#FBF7EE" stroke="#E2D9C3" stroke-width="5"/>`;
    s += `<path d="M${180 + i * 270} 1080 H${420 + i * 270} V970 Q${420 + i * 270} 910 ${360 + i * 270} 910 H${240 + i * 270} Q${180 + i * 270} 910 ${180 + i * 270} 970Z" fill="#FBF7EE" stroke="#E2D9C3" stroke-width="5"/>`;
  }
  s += `<path d="M0 0 H1920 V120 Q960 220 0 120Z" fill="#C2415A" opacity=".25"/><path d="M0 1080 H1920 V960 Q960 860 0 960Z" fill="#C2415A" opacity=".25"/>`;
  return s;
}

export function kopliks(seed = 9, n = 34) {
  const R = rnd(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = 360 + R() * 1200, y = 330 + R() * 420, r = 7 + R() * 7;
    s += `<g class="kop" opacity="0" transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><circle r="${(r * 2.6).toFixed(1)}" fill="#E0314F" opacity=".45"/><circle r="${r.toFixed(1)}" fill="#FFFFFF"/><circle r="${(r * 0.5).toFixed(1)}" cx="${-r * 0.2}" cy="${-r * 0.2}" fill="#F1F5F9"/></g>`;
  }
  return s;
}

export function classroom() {
  let s = `<rect width="1920" height="1080" fill="#FDF0C8"/><rect y="800" width="1920" height="280" fill="#D6B98C"/><rect y="792" width="1920" height="14" fill="#B9935F"/>`;
  s += `<rect x="900" y="130" width="860" height="440" rx="12" fill="#1F5F45" stroke="#8B5E34" stroke-width="18"/>
    <path d="M960 220 q40 -40 80 0 t80 0 M980 300 h220 M980 360 h160 M1300 210 l60 80 l60 -80 M1320 380 a60 60 0 1 0 120 0" stroke="#E2F3EA" stroke-width="7" fill="none" opacity=".8" stroke-linecap="round"/>
    <path d="M1500 230 h140 M1520 300 h100 M1500 450 l40 -60 l40 60z" stroke="#E2F3EA" stroke-width="6" fill="none" opacity=".7"/>
    <rect x="940" y="568" width="780" height="16" rx="6" fill="#8B5E34"/>`;
  s += `<rect x="40" y="170" width="120" height="120" rx="60" fill="#fff" stroke="#334155" stroke-width="8"/><path d="M100 230 V190 M100 230 L130 248" stroke="#334155" stroke-width="7" stroke-linecap="round"/>`;
  return s;
}

export function calendarPage(n) {
  return `<rect x="0" y="0" width="420" height="440" rx="22" fill="#fff" filter="url(#fSh)"/>
    <path d="M0 22 Q0 0 22 0 H398 Q420 0 420 22 V110 H0Z" fill="#EF4444"/>
    <circle cx="110" cy="0" r="14" fill="#334155"/><circle cx="310" cy="0" r="14" fill="#334155"/>
    <text x="210" y="80" text-anchor="middle" font-family="Archivo Black, Inter" font-size="52" fill="#fff">DIA</text>
    <text x="210" y="360" text-anchor="middle" font-family="Archivo Black, Inter" font-size="230" fill="#1E293B">${n}</text>`;
}

export function consult() {
  let s = `<rect width="1920" height="1080" fill="#E3F1EC"/><rect y="600" width="1920" height="200" fill="#CFE6DE"/><rect y="596" width="1920" height="10" fill="#B7D6CB"/>
    <rect y="800" width="1920" height="280" fill="#A9C1D1"/>`;
  for (let x = 0; x < 1920; x += 120) s += `<path d="M${x} 800 V1080" stroke="#98B2C3" stroke-width="3"/>`;
  s += `<rect x="90" y="120" width="420" height="320" rx="8" fill="#BAE6FD" stroke="#fff" stroke-width="14"/><path d="M300 120 V440 M90 280 H510" stroke="#fff" stroke-width="10"/><path d="M110 420 Q220 340 330 390 Q420 430 500 380 V430 H110Z" fill="#A7F3D0"/>`;
  // pòster pulmons
  s += `<g transform="translate(680 120)"><rect width="250" height="320" rx="8" fill="#fff" stroke="#CBD5E1" stroke-width="4"/>
    <path d="M125 50 V140 M125 140 Q100 150 90 170 M125 140 Q150 150 160 170" stroke="#64748B" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M100 110 Q40 120 40 200 Q40 270 80 280 Q110 280 112 240 V150Z" fill="#F9A8B8"/><path d="M150 110 Q210 120 210 200 Q210 270 170 280 Q140 280 138 240 V150Z" fill="#F9A8B8"/>
    <rect x="40" y="292" width="170" height="12" rx="6" fill="#CBD5E1"/></g>`;
  // prestatge
  s += `<rect x="1060" y="230" width="360" height="14" rx="6" fill="#94A3B8"/><rect x="1080" y="160" width="40" height="70" rx="8" fill="#FDE68A"/><rect x="1130" y="176" width="36" height="54" rx="8" fill="#A5F3FC"/><rect x="1180" y="150" width="46" height="80" rx="8" fill="#FBCFE8"/><path d="M1290 230 v-60 h80 v60" fill="#fff" stroke="#94A3B8" stroke-width="4"/><path d="M1318 200 h24 M1330 188 v24" stroke="#EF4444" stroke-width="6"/>`;
  return s;
}

export function desk() {
  return `<rect x="1000" y="690" width="960" height="40" rx="10" fill="#B07D4F"/><rect x="1030" y="730" width="900" height="360" fill="#C08B5C"/><rect x="1060" y="760" width="380" height="140" rx="8" fill="none" stroke="#A87444" stroke-width="6"/><rect x="1230" y="822" width="40" height="10" rx="5" fill="#78350F"/>
    <rect x="1130" y="640" width="150" height="50" rx="6" fill="#fff" transform="rotate(-6 1200 665)"/><rect x="1150" y="652" width="100" height="6" rx="3" fill="#CBD5E1" transform="rotate(-6 1200 665)"/>`;
}

export function monitorSmall() {
  return `<rect x="1610" y="660" width="140" height="30" rx="8" fill="#475569"/><rect x="1664" y="600" width="32" height="70" fill="#64748B"/>
    <rect x="1500" y="380" width="360" height="236" rx="18" fill="#1E293B"/><rect x="1516" y="396" width="328" height="204" rx="8" fill="#0F172A"/>`;
}

export function chair(x, y) {
  return `<rect x="${x - 120}" y="${y - 380}" width="240" height="330" rx="40" fill="#0F766E"/><rect x="${x - 130}" y="${y - 70}" width="260" height="50" rx="20" fill="#14B8A6"/><rect x="${x - 110}" y="${y - 20}" width="14" height="140" fill="#334155"/><rect x="${x + 96}" y="${y - 20}" width="14" height="140" fill="#334155"/>`;
}

// silueta humana (per al monitor i la batalla), centrada a (0,0), alçada ~ 760
export const BODY = `M0 -380 C46 -380 70 -344 70 -300 C70 -256 46 -222 22 -214 L24 -196 C80 -190 120 -176 136 -150 C150 -126 156 -60 166 20 C172 70 176 110 160 116 C146 120 140 100 136 70 L118 -60 L112 40 L118 360 C118 384 70 386 66 362 L30 90 L0 90 L-30 90 L-66 362 C-70 386 -118 384 -118 360 L-112 40 L-118 -60 L-136 70 C-140 100 -146 120 -160 116 C-176 110 -172 70 -166 20 C-156 -60 -150 -126 -136 -150 C-120 -176 -80 -190 -24 -196 L-22 -214 C-46 -222 -70 -256 -70 -300 C-70 -344 -46 -380 0 -380Z`;

export function skinSection() {
  let s = `<rect width="1920" height="1080" fill="#F6C9A4"/>`;
  // epidermis
  s += `<path d="M0 0 H1920 V200 Q1440 240 960 200 T0 200Z" fill="#F2B48C"/>`;
  for (let x = 0; x < 1920; x += 64) s += `<path d="M${x} 210 q32 -30 64 0" stroke="#E79A72" stroke-width="5" fill="none"/>`;
  s += `<path d="M0 230 Q480 270 960 230 T1920 230 V1080 H0Z" fill="#F5C7AE"/>`;
  // fibres de la dermis
  const R = rnd(4);
  for (let i = 0; i < 40; i++) s += `<path d="M${R() * 1920} ${300 + R() * 700} q${60 + R() * 60} ${-30 + R() * 60} ${150 + R() * 100} 0" stroke="#EBAF93" stroke-width="5" fill="none" opacity=".8"/>`;
  // vas sanguini
  s += `<path d="M-40 600 C400 520 700 700 1000 640 S1600 560 1960 640 V820 C1600 740 1300 840 1000 820 S400 700 -40 780Z" fill="#B91C1C"/>
    <path d="M-40 620 C400 540 700 720 1000 660 S1600 580 1960 660" stroke="#7F1D1D" stroke-width="10" fill="none" opacity=".6"/>`;
  return s;
}

export function vesselInside() {
  let s = `<rect width="1920" height="1080" fill="#5B0E12"/><ellipse cx="960" cy="540" rx="1100" ry="560" fill="#8F1D22"/><ellipse cx="960" cy="540" rx="760" ry="380" fill="#B0272C"/><ellipse cx="960" cy="540" rx="420" ry="210" fill="#C8373A"/>`;
  return s;
}
