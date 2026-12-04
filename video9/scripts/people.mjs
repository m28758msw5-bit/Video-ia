// Personatges 2D (estil il·lustració plana). Origen (0,0) = base del coll.
// Cada personatge té ids prefixats: <id>-head, -eyes, -irisL/R, -lidL/R, -mouthC (tancada),
// -mouthO (oberta), -browL/R, -armL/R (espatlla), -foreL/R (colze), -spots, -sick, -body.

export const SKIN = {
  pau: ["#F6C9A4", "#E3A47C"],
  amic: ["#9C6644", "#7A4E33"],
  mare: ["#F2C3A0", "#DB9E78"],
  metge: ["#E8B48E", "#C98E68"],
};

const INK = "#2B1B17";

function rnd(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function hairBack(o) {
  const c = o.hair;
  switch (o.hairStyle) {
    case "long":
      return `<path d="M-92 -150 Q-104 -250 0 -262 Q104 -250 92 -150 L104 -10 Q110 40 70 52 L-70 52 Q-110 40 -104 -10Z" fill="${c}"/>`;
    case "curly": {
      let s = "";
      const pts = [[-70, -200], [-40, -232], [0, -242], [40, -232], [70, -200], [86, -165], [-86, -165], [-20, -240], [20, -240], [88, -130], [-88, -130]];
      for (const [x, y] of pts) s += `<circle cx="${x}" cy="${y}" r="34" fill="${c}"/>`;
      return s;
    }
    case "short":
      return `<path d="M-86 -130 Q-96 -236 0 -246 Q96 -236 86 -130 Q70 -170 0 -176 Q-70 -170 -86 -130Z" fill="${c}"/>`;
    default:
      return `<path d="M-88 -128 Q-100 -238 -10 -250 Q92 -252 90 -140 L82 -110 Q72 -170 0 -180 Q-70 -174 -82 -110Z" fill="${c}"/>`;
  }
}

function hairFront(o) {
  const c = o.hair, d = o.hairD || "#00000033";
  switch (o.hairStyle) {
    case "messy":
      return `<path d="M-84 -150 Q-80 -232 0 -238 Q84 -236 86 -150 Q70 -178 52 -168 Q46 -194 18 -178 Q4 -200 -16 -176 Q-40 -196 -50 -168 Q-70 -180 -84 -150Z" fill="${c}"/>
      <path d="M-40 -222 Q-6 -246 34 -228 Q60 -216 70 -196" stroke="${d}" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M-58 -232 L-34 -262 L-20 -234 L4 -268 L18 -236 L46 -258 L46 -226Z" fill="${c}"/>`;
    case "long":
      return `<path d="M-86 -140 Q-90 -236 0 -244 Q92 -236 86 -140 Q66 -200 10 -196 Q-10 -168 -60 -164 Q-76 -156 -86 -140Z" fill="${c}"/>
      <path d="M-20 -236 Q30 -232 60 -196" stroke="${d}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    case "curly": {
      let s = "";
      const pts = [[-62, -186], [-30, -204], [4, -210], [38, -204], [66, -184], [-80, -156], [80, -156]];
      for (const [x, y] of pts) s += `<circle cx="${x}" cy="${y}" r="26" fill="${c}"/>`;
      return s;
    }
    case "short":
      return `<path d="M-84 -146 Q-82 -226 0 -232 Q82 -226 84 -146 Q76 -186 30 -190 Q-20 -196 -56 -176 Q-76 -166 -84 -146Z" fill="${c}"/>
      <path d="M-30 -214 Q10 -226 50 -206" stroke="${d}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    default:
      return "";
  }
}

function head(o) {
  const id = o.id, [sk, skD] = o.skin;
  const iris = o.iris || "#5B3A29";
  const eye = (x, side) => `
    <g id="${id}-eye${side}">
      <ellipse cx="${x}" cy="-128" rx="17" ry="19" fill="#fff"/>
      <ellipse id="${id}-red${side}" cx="${x}" cy="-128" rx="17" ry="19" fill="#F08080" opacity="0"/>
      <g class="${id}-iris"><circle cx="${x}" cy="-126" r="11" fill="${iris}"/><circle cx="${x}" cy="-126" r="5.5" fill="${INK}"/><circle cx="${x + 4}" cy="-131" r="3.4" fill="#fff"/></g>
      <g id="${id}-lid${side}" transform="translate(${x} -128)"><g class="lidS" transform="scale(1 0.001)"><ellipse cx="0" cy="0" rx="19" ry="21" fill="${sk}"/><path d="M-17 2 Q0 10 17 2" stroke="${skD}" stroke-width="3" fill="none"/></g></g>
    </g>`;
  const brows = o.brow || o.hair;
  return `
  <g id="${id}-head">
    ${o.hat === "beanie" ? "" : hairBack(o)}
    <rect x="-24" y="-60" width="48" height="66" rx="20" fill="${skD}"/>
    <ellipse cx="-80" cy="-118" rx="14" ry="20" fill="${sk}"/><ellipse cx="80" cy="-118" rx="14" ry="20" fill="${sk}"/>
    <path d="M-80 -112 q6 -8 2 -14 M80 -112 q-6 -8 -2 -14" stroke="${skD}" stroke-width="3" fill="none"/>
    ${o.earrings ? `<circle cx="-82" cy="-92" r="6" fill="#FACC15"/><circle cx="82" cy="-92" r="6" fill="#FACC15"/>` : ""}
    <path d="M-80 -150 Q-82 -214 0 -218 Q82 -214 80 -150 Q80 -84 50 -56 Q26 -36 0 -36 Q-26 -36 -50 -56 Q-80 -84 -80 -150Z" fill="${sk}"/>
    <path d="M-62 -62 Q-30 -36 0 -36 Q30 -36 62 -62 Q40 -46 0 -44 Q-40 -46 -62 -62Z" fill="${skD}" opacity=".35"/>
    <g id="${id}-sick" opacity="0"><path d="M-80 -150 Q-82 -214 0 -218 Q82 -214 80 -150 Q80 -84 50 -56 Q26 -36 0 -36 Q-26 -36 -50 -56 Q-80 -84 -80 -150Z" fill="#E8F0D8" opacity=".38"/>
      <ellipse cx="-40" cy="-160" rx="30" ry="9" fill="#9CB8A0" opacity=".25"/></g>
    <ellipse id="${id}-blushL" cx="-50" cy="-92" rx="17" ry="10" fill="#F28B82" opacity="${o.blush ?? 0.35}"/>
    <ellipse id="${id}-blushR" cx="50" cy="-92" rx="17" ry="10" fill="#F28B82" opacity="${o.blush ?? 0.35}"/>
    ${o.beard ? `<path d="M-74 -110 Q-72 -50 -40 -38 Q0 -24 40 -38 Q72 -50 74 -110 Q64 -74 40 -70 Q0 -64 -40 -70 Q-64 -74 -74 -110Z" fill="${o.hair}"/>
       <path d="M-30 -72 Q0 -84 30 -72 Q14 -66 0 -68 Q-14 -66 -30 -72Z" fill="${o.hair}"/>` : ""}
    ${eye(-32, "L")}${eye(32, "R")}
    <path id="${id}-browL" d="M-50 -158 Q-34 -168 -16 -160" stroke="${brows}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path id="${id}-browR" d="M16 -160 Q34 -168 50 -158" stroke="${brows}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M-4 -112 Q-10 -96 -2 -92 Q6 -90 10 -94" stroke="${skD}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse id="${id}-nose" cx="0" cy="-98" rx="12" ry="9" fill="#E5534B" opacity="${o.redNose ? 0.8 : 0}"/>
    <g id="${id}-mouthC"><path d="M-22 -70 Q0 -56 22 -70" stroke="#9B3B3B" stroke-width="6" fill="none" stroke-linecap="round"/></g>
    <g id="${id}-mouthS" opacity="0"><path d="M-20 -64 Q0 -74 20 -64" stroke="#9B3B3B" stroke-width="6" fill="none" stroke-linecap="round"/></g>
    <g transform="translate(0 -66)"><g id="${id}-mouthO" transform="scale(1 0.001)">
      <path d="M-24 -6 Q0 -10 24 -6 Q22 22 0 24 Q-22 22 -24 -6Z" fill="#6B1F2A"/>
      <path d="M-14 14 Q0 6 14 14 Q8 22 0 22 Q-8 22 -14 14Z" fill="#E7808C"/>
      <rect x="-16" y="-8" width="32" height="7" rx="3" fill="#fff"/>
    </g></g>
    ${o.glasses ? `<g fill="none" stroke="#1F2937" stroke-width="5"><circle cx="-32" cy="-128" r="26"/><circle cx="32" cy="-128" r="26"/><path d="M-6 -130 Q0 -136 6 -130 M-58 -132 L-80 -138 M58 -132 L80 -138"/></g>
      <path d="M-46 -142 L-34 -150 M18 -142 L30 -150" stroke="#fff" stroke-width="4" opacity=".7"/>` : ""}
    ${hairFront(o)}
    ${o.hat === "beanie" ? `<path d="M-90 -150 Q-92 -250 0 -254 Q92 -250 90 -150Z" fill="${o.hatC}"/><rect x="-94" y="-170" width="188" height="34" rx="16" fill="${o.hatD}"/>
      <circle cx="0" cy="-258" r="22" fill="${o.hatD}"/>
      <path d="M-60 -170 V-230 M-30 -170 V-246 M0 -170 V-250 M30 -170 V-246 M60 -170 V-230" stroke="${o.hatD}" stroke-width="4" opacity=".6"/>` : ""}
    <g id="${id}-sweat" opacity="0"><path d="M70 -190 Q78 -176 70 -170 Q62 -176 70 -190Z" fill="#7DD3FC"/><path d="M-66 -180 Q-60 -168 -66 -163 Q-72 -168 -66 -180Z" fill="#7DD3FC"/></g>
    <g id="${id}-faceSpots" opacity="1">${spots(o.seed || 3, 20, -66, 66, -165, -46, 7)}</g>
  </g>`;
}

export function spots(seed, n, x0, x1, y0, y1, r = 8, cls = "") {
  const R = rnd(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = x0 + R() * (x1 - x0), y = y0 + R() * (y1 - y0), rr = r * (0.6 + R() * 0.7);
    s += `<g class="spot ${cls}" opacity="0" data-y="${y.toFixed(0)}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(rr * 1.6).toFixed(1)}" fill="#E5534B" opacity=".35"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rr.toFixed(1)}" fill="#D93B3B" opacity=".85"/></g>`;
  }
  return s;
}

function arm(o, side) {
  const id = o.id, sx = side === "L" ? -1 : 1;
  const [sk] = o.skin;
  const rot = (o.armRot && o.armRot[side]) ?? sx * -10;
  const frot = (o.foreRot && o.foreRot[side]) ?? sx * 6;
  const slv = o.sleeve || o.top, slvD = o.sleeveD || o.topD;
  const shortS = o.shortSleeve;
  return `
  <g transform="translate(${sx * 92} 30)"><g id="${id}-arm${side}" transform="rotate(${rot})">
    <rect x="-23" y="-14" width="46" height="150" rx="23" fill="${shortS ? sk : slv}" stroke="${o.topD}" stroke-opacity=".35" stroke-width="3"/>
    ${shortS ? `<rect x="-25" y="-16" width="50" height="70" rx="22" fill="${slv}"/>` : ""}
    <g class="${id}-armSpots" opacity="1">${spots((o.seed || 3) + (side === "L" ? 11 : 17), 8, -16, 16, 30, 130, 6)}</g>
    <g transform="translate(0 128)"><g id="${id}-fore${side}" transform="rotate(${frot})">
      <rect x="-21" y="-10" width="42" height="136" rx="21" fill="${o.coat && !shortS ? o.coat : shortS ? sk : slvD}"/>
      ${!shortS && !o.coat ? `<rect x="-22" y="96" width="44" height="18" rx="8" fill="${o.cuff || slvD}"/>` : ""}
      <g class="${id}-armSpots" opacity="1">${spots((o.seed || 3) + (side === "L" ? 23 : 29), 6, -14, 14, 0, 100, 6)}</g>
      <g id="${id}-hand${side}"><circle cx="0" cy="130" r="25" fill="${sk}"/><path d="M${sx * -10} 112 q${sx * -20} 6 ${sx * -22} 24" stroke="${sk}" stroke-width="16" stroke-linecap="round" fill="none"/></g>
    </g></g>
  </g></g>`;
}

function torso(o) {
  const id = o.id;
  let s = `<path d="M-108 50 Q-110 4 -62 -4 L62 -4 Q110 4 108 50 L100 300 Q0 316 -100 300Z" fill="${o.top}"/>`;
  if (o.kind === "hoodie") s += `<path d="M-50 -4 Q0 40 50 -4" stroke="${o.topD}" stroke-width="10" fill="none"/>
      <path d="M-18 24 V110 M18 24 V104" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="-18" cy="112" r="6" fill="#fff"/><circle cx="18" cy="106" r="6" fill="#fff"/>
      <path d="M-60 210 H60 Q64 250 50 270 H-50 Q-64 250 -60 210Z" fill="${o.topD}" opacity=".6"/>`;
  if (o.kind === "tshirt") s += `<path d="M-34 -4 Q0 26 34 -4" stroke="${o.topD}" stroke-width="8" fill="none"/>${o.logo || ""}`;
  if (o.kind === "jacket") s += `<path d="M0 10 V300" stroke="${o.topD}" stroke-width="6"/><path d="M-40 -4 L0 50 L40 -4" fill="${o.topD}"/>
      <rect x="-80" y="180" width="44" height="8" rx="4" fill="${o.topD}"/><rect x="36" y="180" width="44" height="8" rx="4" fill="${o.topD}"/>`;
  if (o.kind === "sweater") s += `<path d="M-40 -4 Q0 36 40 -4" stroke="${o.topD}" stroke-width="10" fill="none"/>
      <path d="M-100 280 Q0 296 100 280" stroke="${o.topD}" stroke-width="14" fill="none"/>
      <path d="M-70 90 l14 -14 l14 14 l14 -14 l14 14 l14 -14 l14 14 l14 -14 l14 14 l14 -14 l14 14" stroke="${o.topD}" stroke-width="5" fill="none" opacity=".7"/>`;
  if (o.kind === "coat") s = `<path d="M-108 50 Q-110 4 -62 -4 L62 -4 Q110 4 108 50 L100 300 Q0 316 -100 300Z" fill="${o.top}"/>
      <path d="M-36 -4 L0 40 L36 -4Z" fill="#FFFFFF"/><path d="M-12 30 L0 60 L12 30 L0 22Z" fill="${o.tie || "#2563EB"}"/><path d="M-6 56 L-14 150 L0 166 L14 150 L6 56Z" fill="${o.tie || "#2563EB"}"/>
      <path d="M-112 50 Q-112 2 -62 -6 L-36 -6 L-14 130 L-30 320 L-112 310Z" fill="${o.coat}" stroke="#CBD5E1" stroke-width="4"/>
      <path d="M112 50 Q112 2 62 -6 L36 -6 L14 130 L30 320 L112 310Z" fill="${o.coat}" stroke="#CBD5E1" stroke-width="4"/>
      <path d="M-36 -6 L-60 60 L-30 70 M36 -6 L60 60 L30 70" stroke="#CBD5E1" stroke-width="4" fill="none"/>
      <rect x="44" y="110" width="44" height="50" rx="6" fill="none" stroke="#CBD5E1" stroke-width="4"/><rect x="54" y="98" width="7" height="34" rx="3" fill="#2563EB"/><rect x="66" y="100" width="7" height="30" rx="3" fill="#DC2626"/>
      <path d="M-40 -2 Q-70 80 -30 150 Q0 186 30 150 Q70 80 40 -2" stroke="#334155" stroke-width="7" fill="none"/>
      <circle cx="0" cy="168" r="17" fill="#94A3B8" stroke="#334155" stroke-width="6"/>`;
  if (o.scarf) s += `<path d="M-70 -14 Q0 30 70 -14 L74 18 Q0 60 -74 18Z" fill="${o.scarf}"/><path d="M30 20 L54 120 L22 124 L10 30Z" fill="${o.scarf}"/>
      <path d="M-50 0 l0 30 M-25 10 l0 32 M0 14 l0 32 M25 10 l0 32 M50 0 l0 30" stroke="#00000022" stroke-width="6"/>`;
  s += `<g id="${id}-bodySpots" opacity="1">${spots((o.seed || 3) + 5, 22, -90, 90, 20, 290, 8)}</g>`;
  return s;
}

function legs(o) {
  const p = o.pants || "#334155", pD = o.pantsD || "#1E293B", sh = o.shoes || "#F8FAFC", shD = o.shoesD || "#CBD5E1";
  if (o.pose === "sit") return `
    <path d="M-96 290 H96 L102 370 Q0 384 -102 370Z" fill="${p}"/>
    <rect x="-90" y="360" width="64" height="200" rx="26" fill="${p}"/><rect x="26" y="360" width="64" height="200" rx="26" fill="${p}"/>
    <path d="M-104 548 Q-104 528 -76 528 H-30 Q-16 530 -16 552 V570 H-104Z" fill="${sh}"/><path d="M104 548 Q104 528 76 528 H30 Q16 530 16 552 V570 H104Z" fill="${sh}"/>
    <rect x="-108" y="562" width="96" height="14" rx="7" fill="${shD}"/><rect x="12" y="562" width="96" height="14" rx="7" fill="${shD}"/>`;
  return `
    <path d="M-98 290 H98 L92 620 H10 L0 380 L-10 620 H-92Z" fill="${p}"/>
    <path d="M0 330 V380" stroke="${pD}" stroke-width="5"/>
    <path d="M-104 640 Q-104 610 -72 610 H-12 Q-4 612 -4 630 V648 H-104Z" fill="${sh}"/><path d="M104 640 Q104 610 72 610 H12 Q4 612 4 630 V648 H104Z" fill="${sh}"/>
    <rect x="-110" y="640" width="108" height="14" rx="7" fill="${shD}"/><rect x="2" y="640" width="108" height="14" rx="7" fill="${shD}"/>`;
}

export function person(o) {
  const legsS = o.pose === "bust" ? "" : legs(o);
  const longHairOver = o.hairStyle === "long" ? `<path d="M-104 -60 Q-118 40 -92 60 Q-80 20 -84 -60Z M104 -60 Q118 40 92 60 Q80 20 84 -60Z" fill="${o.hair}"/>` : "";
  return `<g id="${o.id}" ${o.attrs || ""}>
    <ellipse cx="0" cy="${o.pose === "sit" ? 576 : 654}" rx="150" ry="18" fill="#000" opacity="${o.pose === "bust" ? 0 : 0.12}"/>
    <g id="${o.id}-body">
      ${legsS}
      <g id="${o.id}-torso">${torso(o)}</g>
      ${arm(o, "L")}${arm(o, "R")}
      <g transform="translate(0 6)"><g id="${o.id}-headP">${head(o)}${longHairOver}</g></g>
    </g>
  </g>`;
}

export const CAST = {
  pau: { id: "pau", skin: SKIN.pau, hair: "#5A3A22", hairD: "#3E2716", hairStyle: "messy", iris: "#3F7D4E", top: "#F97316", topD: "#C2560C", kind: "hoodie", pants: "#2F4A7A", pantsD: "#203457", shoes: "#F8FAFC", shoesD: "#94A3B8", seed: 7 },
  amic: { id: "amic", skin: SKIN.amic, hair: "#1F140E", hairStyle: "curly", iris: "#3B2416", top: "#16A34A", topD: "#0F7A37", kind: "jacket", scarf: "#DC2626", hat: "beanie", hatC: "#2563EB", hatD: "#1D4ED8", pants: "#3F3F46", pantsD: "#27272A", shoes: "#FDE68A", shoesD: "#D97706", redNose: true, seed: 21 },
  mare: { id: "mare", skin: SKIN.mare, hair: "#8B3A1E", hairD: "#6B2A14", hairStyle: "long", iris: "#2F6A8A", top: "#A855F7", topD: "#7E22CE", kind: "sweater", pants: "#1E3A5F", shoes: "#7C2D12", shoesD: "#431407", earrings: true, blush: 0.4, seed: 31 },
  metge: { id: "metge", skin: SKIN.metge, hair: "#9CA3AF", brow: "#6B7280", hairStyle: "short", iris: "#4B5563", top: "#93C5FD", topD: "#60A5FA", kind: "coat", coat: "#FFFFFF", sleeve: "#FFFFFF", sleeveD: "#F1F5F9", cuff: "#E2E8F0", glasses: true, beard: true, pants: "#334155", seed: 41 },
};

export function cast(name, extra = {}) {
  return person({ ...CAST[name], ...extra });
}
