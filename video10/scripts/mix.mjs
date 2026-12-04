// Vídeo 10 · Barreja la veu (assets/voz.wav) amb els efectes de so (assets/sfx, Mixkit) → assets/mix.wav
import { execFileSync } from "child_process";
const DUR = 121.1;
// [fitxer, temps, volum, opcions {len, fin, fout}]
const C = [
  ["871", 0.2, 0.3], ...[0, 1, 2, 3, 4, 5, 6].map((i) => ["2357", 0.7 + i * 0.32, 0.22]), ["2350", 2.0, 0.3],
  ["1468", 6.5, 0.35], ["2361", 7.4, 0.2], ["1321", 11.0, 0.12, { len: 3, fout: 1 }], ...[14.75, 15.8, 16.85, 17.9].map((t) => ["2359", t, 0.25]),
  ["1461", 20.4, 0.35], ["2361", 21.2, 0.2], ["2358", 26.2, 0.25], ["2359", 28.4, 0.2], ["2999", 29.4, 0.25], ["2357", 30.6, 0.25],
  ["1321", 34.5, 0.14, { len: 5, fout: 1.2 }], ["2357", 37.5, 0.3], ["871", 38.3, 0.3],
  ["1474", 40.4, 0.3], ["2361", 41.6, 0.2], ["2359", 46.3, 0.25], ["1468", 48.6, 0.22], ["2999", 51.3, 0.22],
  ["167", 58.0, 0.35], ["2361", 59.0, 0.2], ["2901", 63.4, 0.25], ["1474", 65.7, 0.22], ["2155", 66.7, 0.4], ["1474", 68.2, 0.22], ["2149", 69.0, 0.4],
  ["1468", 70.8, 0.3], ["2361", 71.6, 0.2], ["2352", 75.0, 0.3], ["2350", 76.3, 0.3], ...[78.0, 78.4, 78.8].map((t) => ["2925", t, 0.22]), ...[80.8, 81.2, 81.6].map((t) => ["2357", t, 0.25]),
  ["1465", 84.9, 0.3], ["2361", 85.6, 0.2], ["2357", 88.6, 0.3], ...[0, 1, 2, 3, 4, 5].map((i) => ["2361", 90.05 + i * 0.4, 0.18]),
  ["166", 98.45, 0.35], ["2361", 98.8, 0.2], ["221", 102.5, 0.3], ["1474", 103.7, 0.22], ["2151", 104.3, 0.45],
  ["1468", 105.6, 0.3], ["2999", 110.2, 0.22], ["1465", 115.7, 0.3], ["871", 119.6, 0.35],
];
const args = ["-y", "-v", "error", "-i", "assets/voz.wav"];
const f = [];
C.forEach(([id, t, v, o = {}], i) => {
  args.push("-i", `assets/sfx/${id}.mp3`);
  let ch = `[${i + 1}:a]aresample=48000,aformat=channel_layouts=stereo`;
  if (o.len) ch += `,atrim=0:${o.len}`;
  if (o.fin) ch += `,afade=t=in:d=${o.fin}`;
  if (o.fout) ch += `,afade=t=out:st=${o.len - o.fout}:d=${o.fout}`;
  ch += `,volume=${v},adelay=${Math.round(t * 1000)}:all=1[s${i}]`;
  f.push(ch);
});
f.push(`${C.map((_, i) => `[s${i}]`).join("")}amix=inputs=${C.length}:normalize=0:duration=longest[fx]`);
f.push(`[0:a]aresample=48000[v];[v][fx]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95,atrim=0:${DUR}[out]`);
args.push("-filter_complex", f.join(";"), "-map", "[out]", "-ar", "48000", "-ac", "2", "assets/mix.wav");
execFileSync("ffmpeg", args, { stdio: "inherit" });
console.log("assets/mix.wav ok,", C.length, "efectes");
