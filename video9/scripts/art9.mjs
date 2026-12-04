// Elements nous del vídeo 9: barreres, moc, IgA, microbiota, òrgans limfoides
import { rnd, virus, rbc, wbc } from "./art.mjs";

export const DEFS9 = `<defs>
  <linearGradient id="gWallP" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#F6C9A4"/><stop offset="1" stop-color="#E3A47C"/></linearGradient>
  <linearGradient id="gWallC" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7DD3FC"/><stop offset="1" stop-color="#0EA5E9"/></linearGradient>
  <linearGradient id="gWallM" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#86EFAC"/><stop offset="1" stop-color="#22C55E"/></linearGradient>
  <linearGradient id="gMucus" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9F99D" stop-opacity=".75"/><stop offset="1" stop-color="#A3E635" stop-opacity=".55"/></linearGradient>
  <radialGradient id="gStem" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FBCFE8"/><stop offset="1" stop-color="#C026D3"/></radialGradient>
  <radialGradient id="gB" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#DBEAFE"/><stop offset="1" stop-color="#3B82F6"/></radialGradient>
  <radialGradient id="gT" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#DCFCE7"/><stop offset="1" stop-color="#16A34A"/></radialGradient>
  <radialGradient id="gAlarm" cx=".5" cy=".5" r=".7"><stop offset=".55" stop-color="#EF4444" stop-opacity="0"/><stop offset="1" stop-color="#EF4444" stop-opacity=".75"/></radialGradient>
  <radialGradient id="gOrg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FDE047" stop-opacity=".9"/><stop offset="1" stop-color="#FDE047" stop-opacity="0"/></radialGradient>
</defs>`;

export function shield(r = 160) {
  return `<path d="M0 ${-r} L${r * 0.85} ${-r * 0.62} Q${r * 0.85} ${r * 0.5} 0 ${r} Q${-r * 0.85} ${r * 0.5} ${-r * 0.85} ${-r * 0.62}Z" fill="#3B82F6" stroke="#1E3A8A" stroke-width="${r * 0.08}"/>
    <path d="M0 ${-r * 0.78} L${r * 0.66} ${-r * 0.48} Q${r * 0.66} ${r * 0.38} 0 ${r * 0.78}Z" fill="#60A5FA"/>
    <path d="M${-r * 0.12} ${-r * 0.45} h${r * 0.24} v${r * 0.3} h${r * 0.3} v${r * 0.24} h${-r * 0.3} v${r * 0.3} h${-r * 0.24} v${-r * 0.3} h${-r * 0.3} v${-r * 0.24} h${r * 0.3}Z" fill="#fff"/>`;
}

export function wall(x, fill, h = 1080) {
  let s = `<rect x="${x}" y="0" width="90" height="${h}" fill="${fill}" stroke="#0F172A" stroke-opacity=".25" stroke-width="4"/>`;
  for (let y = 0; y < h; y += 60) s += `<path d="M${x} ${y} h90" stroke="#0F172A" stroke-opacity=".18" stroke-width="3"/><path d="M${x + ((y / 60) % 2 ? 30 : 60)} ${y} v60" stroke="#0F172A" stroke-opacity=".18" stroke-width="3"/>`;
  return s;
}

export function bacterium(r = 30, good = true, seed = 1) {
  const R = rnd(seed);
  const col = good ? "#4ADE80" : "#F87171", dk = good ? "#15803D" : "#991B1B";
  let s = `<rect x="${-r * 1.4}" y="${-r * 0.75}" width="${r * 2.8}" height="${r * 1.5}" rx="${r * 0.75}" fill="${col}" stroke="${dk}" stroke-width="${r * 0.12}"/>`;
  if (!good) for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.28; s += `<path d="M${Math.cos(a) * r * 1.3} ${Math.sin(a) * r * 0.7} l${Math.cos(a) * r * 0.5} ${Math.sin(a) * r * 0.5}" stroke="${dk}" stroke-width="${r * 0.12}" stroke-linecap="round"/>`; }
  if (good) s += `<circle cx="${-r * 0.4}" cy="${-r * 0.1}" r="${r * 0.14}" fill="#14532D"/><circle cx="${r * 0.4}" cy="${-r * 0.1}" r="${r * 0.14}" fill="#14532D"/><path d="M${-r * 0.35} ${r * 0.2} q${r * 0.35} ${r * 0.3} ${r * 0.7} 0" stroke="#14532D" stroke-width="${r * 0.1}" fill="none" stroke-linecap="round"/>`;
  else s += `<path d="M${-r * 0.6} ${-r * 0.35} l${r * 0.35} ${r * 0.15} M${r * 0.6} ${-r * 0.35} l${-r * 0.35} ${r * 0.15}" stroke="#450A0A" stroke-width="${r * 0.12}" stroke-linecap="round"/><circle cx="${-r * 0.4}" cy="${-r * 0.02}" r="${r * 0.12}" fill="#450A0A"/><circle cx="${r * 0.4}" cy="${-r * 0.02}" r="${r * 0.12}" fill="#450A0A"/><path d="M${-r * 0.3} ${r * 0.35} q${r * 0.3} ${-r * 0.2} ${r * 0.6} 0" stroke="#450A0A" stroke-width="${r * 0.1}" fill="none"/>`;
  return s;
}

export function microbe(r, seed) {
  // microbi genèric (cocus amb pèls)
  const R = rnd(seed);
  let s = "";
  for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.28 + R(); s += `<path d="M${Math.cos(a) * r} ${Math.sin(a) * r} q${Math.cos(a + 0.6) * r * 0.3} ${Math.sin(a + 0.6) * r * 0.3} ${Math.cos(a) * r * 0.55} ${Math.sin(a) * r * 0.55}" stroke="#B45309" stroke-width="${r * 0.1}" fill="none" stroke-linecap="round"/>`; }
  return s + `<circle r="${r}" fill="#FBBF24" stroke="#B45309" stroke-width="${r * 0.12}"/><circle cx="${-r * 0.3}" cy="${-r * 0.1}" r="${r * 0.13}" fill="#78350F"/><circle cx="${r * 0.3}" cy="${-r * 0.1}" r="${r * 0.13}" fill="#78350F"/><path d="M${-r * 0.4} ${r * 0.4} q${r * 0.4} ${-r * 0.25} ${r * 0.8} 0" stroke="#78350F" stroke-width="${r * 0.1}" fill="none"/>`;
}

export function igA(s = 1) {
  // IgA dimèrica: dues Y unides per la base
  const y = (rot) => `<g transform="rotate(${rot})"><path d="M0 0 V-34 M0 -34 L-20 -62 M0 -34 L20 -62" stroke="#F59E0B" stroke-width="10" stroke-linecap="round" fill="none"/><circle cx="-22" cy="-66" r="7" fill="#FDE047"/><circle cx="22" cy="-66" r="7" fill="#FDE047"/></g>`;
  return `<g transform="scale(${s})">${y(-90)}${y(90)}<circle r="9" fill="#B45309"/></g>`;
}

export function cell(kind, r = 40) {
  if (kind === "B" || kind === "T") return `<circle r="${r}" fill="url(#g${kind})" stroke="${kind === "B" ? "#1D4ED8" : "#15803D"}" stroke-width="${r * 0.1}"/><circle r="${r * 0.62}" fill="${kind === "B" ? "#1E40AF" : "#166534"}" opacity=".35"/><text y="${r * 0.36}" text-anchor="middle" font-family="Archivo Black, Inter" font-size="${r}" fill="#fff">${kind}</text>`;
  if (kind === "stem") return `<circle r="${r}" fill="url(#gStem)" stroke="#A21CAF" stroke-width="${r * 0.08}"/><circle cx="${r * 0.1}" r="${r * 0.45}" fill="#86198F" opacity=".7"/><circle cx="${-r * 0.35}" cy="${-r * 0.35}" r="${r * 0.15}" fill="#fff" opacity=".6"/>`;
  if (kind === "plt") return `<ellipse rx="${r * 0.6}" ry="${r * 0.35}" fill="#FDE68A" stroke="#D97706" stroke-width="4"/>`;
  if (kind === "rbc") return rbc(r);
  return wbc(r, 7);
}

export function boneInset() {
  let s = `<rect x="-360" y="-360" width="720" height="720" fill="#B91C1C"/>`;
  const R = rnd(8);
  for (let i = 0; i < 24; i++) s += `<path d="M${-340 + R() * 680} ${-200 + R() * 400} q${-40 + R() * 80} ${-40 + R() * 80} ${-80 + R() * 160} ${-20 + R() * 40}" stroke="#FDE68A" stroke-width="${8 + R() * 6}" fill="none" stroke-linecap="round" opacity=".85"/>`;
  for (let i = 0; i < 30; i++) s += `<circle cx="${-340 + R() * 680}" cy="${-200 + R() * 400}" r="${6 + R() * 10}" fill="#EF4444" opacity=".7"/>`;
  s += `<rect x="-360" y="-360" width="720" height="130" fill="#F5E6C8"/><rect x="-360" y="230" width="720" height="130" fill="#F5E6C8"/>
    <path d="M-360 -230 H360 M-360 230 H360" stroke="#D6C29A" stroke-width="10"/>`;
  return s;
}

export function thymusInset() {
  return `<rect x="-360" y="-360" width="720" height="720" fill="#FDF2F8"/>
    <path d="M-170 -230 C-280 -210 -300 40 -230 180 C-180 260 -70 250 -50 160 C-40 60 -40 -120 -80 -200 C-100 -240 -140 -240 -170 -230Z" fill="#F9A8D4" stroke="#DB2777" stroke-width="8"/>
    <path d="M-20 -220 C60 -240 90 -60 70 100 C60 220 -20 260 -40 170 C-50 60 -60 -150 -20 -220Z" fill="#F9A8D4" stroke="#DB2777" stroke-width="8"/>
    <path d="M-200 -120 q40 20 80 0 M-230 20 q50 20 110 0 M-10 -120 q30 20 60 0 M-20 40 q40 20 80 0" stroke="#EC4899" stroke-width="6" fill="none" opacity=".6"/>
    <path d="M150 -360 V360" stroke="#334155" stroke-width="8" stroke-dasharray="26 18"/>
    <rect x="220" y="-360" width="140" height="720" fill="#DC2626"/><rect x="230" y="-360" width="16" height="720" fill="#991B1B" opacity=".5"/>`;
}

export function nodeInset() {
  return `<rect x="-360" y="-360" width="720" height="720" fill="#ECFDF5"/>
    <path d="M-330 -200 C-250 -180 -200 -150 -170 -110 M-330 0 H-200 M-330 200 C-250 180 -200 150 -170 110 M180 0 H360" stroke="#86EFAC" stroke-width="34" fill="none" stroke-linecap="round"/>
    <path d="M-200 -40 C-240 -200 -40 -260 80 -220 C230 -170 260 -40 200 20 C260 100 200 230 60 230 C-80 240 -240 160 -200 40 C-180 10 -180 -10 -200 -40Z" fill="#BBF7D0" stroke="#16A34A" stroke-width="10"/>
    <g fill="#4ADE80" opacity=".55"><circle cx="-60" cy="-90" r="50"/><circle cx="70" cy="-100" r="46"/><circle cx="-90" cy="90" r="46"/><circle cx="60" cy="110" r="52"/></g>`;
}

export function spleenInset() {
  return `<rect x="-360" y="-360" width="720" height="720" fill="#FDF2F8"/>
    <path d="M-360 -30 H-200 M200 30 H360" stroke="#DC2626" stroke-width="60" stroke-linecap="round"/>
    <path d="M-230 -60 C-220 -230 60 -280 200 -150 C290 -60 270 120 170 200 C60 280 -120 250 -200 130 C-150 60 -260 40 -230 -60Z" fill="#9F1239" stroke="#4C0519" stroke-width="10"/>
    <g fill="#FDA4AF" opacity=".5"><circle cx="-80" cy="-80" r="26"/><circle cx="60" cy="-120" r="22"/><circle cx="110" cy="40" r="28"/><circle cx="-60" cy="110" r="24"/><circle cx="20" cy="10" r="20"/></g>`;
}

export function maltInset() {
  return `<rect x="-360" y="-360" width="720" height="720" fill="#7F1D1D"/>
    <path d="M-360 -360 H360 V-210 Q0 -120 -360 -210Z" fill="#F6C9A4"/><path d="M-360 360 H360 V230 Q0 140 -360 230Z" fill="#F6C9A4"/>
    <g fill="#FBF7EE" stroke="#E2D9C3" stroke-width="4">${[-240, -160, -80, 0, 80, 160].map((x) => `<rect x="${x}" y="-210" width="76" height="70" rx="14"/><rect x="${x}" y="150" width="76" height="70" rx="14"/>`).join("")}</g>
    <path d="M-150 -120 Q0 -170 150 -120 Q160 60 0 120 Q-160 60 -150 -120Z" fill="#450A0A"/>
    <path d="M-20 -150 Q0 -100 20 -150 Q30 -100 0 -70 Q-30 -100 -20 -150Z" fill="#F87171"/>
    <ellipse id="tonL" cx="-120" cy="-10" rx="44" ry="70" fill="#FB7185" stroke="#BE123C" stroke-width="6"/>
    <ellipse id="tonR" cx="120" cy="-10" rx="44" ry="70" fill="#FB7185" stroke="#BE123C" stroke-width="6"/>
    <path d="M-110 70 Q0 30 110 70 Q60 140 0 140 Q-60 140 -110 70Z" fill="#F472B6"/>`;
}

// òrgans sobre la silueta (coordenades de BODY)
export const ORG = {
  marrow: `<path d="M48 120 L58 330 Q66 342 78 330 L82 120 Q66 108 48 120Z" fill="#FCA5A5" stroke="#B91C1C" stroke-width="4"/><path d="M-48 120 L-58 330 Q-66 342 -78 330 L-82 120 Q-66 108 -48 120Z" fill="#FCA5A5" stroke="#B91C1C" stroke-width="4"/>`,
  thymus: `<path d="M-4 -176 C-30 -176 -34 -120 -14 -112 C-6 -110 -4 -140 -4 -176Z M4 -176 C30 -176 34 -120 14 -112 C6 -110 4 -140 4 -176Z" fill="#F9A8D4" stroke="#DB2777" stroke-width="3"/>`,
  nodes: [[-30, -225], [30, -225], [-104, -150], [104, -150], [-48, 70], [48, 70], [-20, -10], [20, -10]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="8" fill="#4ADE80" stroke="#15803D" stroke-width="3"/>`).join(""),
  spleen: `<path d="M44 -78 C70 -96 98 -80 92 -56 C86 -36 60 -34 48 -44 C40 -52 36 -70 44 -78Z" fill="#BE123C" stroke="#4C0519" stroke-width="3"/>`,
  malt: `<ellipse cx="-11" cy="-238" rx="6" ry="8" fill="#FB7185" stroke="#BE123C" stroke-width="2"/><ellipse cx="11" cy="-238" rx="6" ry="8" fill="#FB7185" stroke="#BE123C" stroke-width="2"/>`,
};
export const LYMPH = `M0 -225 L-30 -225 L-104 -150 M0 -225 L30 -225 L104 -150 M0 -225 V-10 L-20 -10 L-48 70 L-70 330 M0 -10 L20 -10 L48 70 L70 330 M-104 -150 L-150 60 M104 -150 L150 60`;
