// Vídeo 13 · Barreja la veu (assets/voz.wav) amb els efectes de so (assets/sfx, Mixkit) → assets/mix.wav
import { execFileSync } from "child_process";
const DUR = 135.38;
// [fitxer, temps, volum, opcions {len, fin, fout}]
const C = [
  ["2221", 0.8, 0.3], ["2357", 6.8, 0.22], ["2155", 7.6, 0.2], ["2357", 8.9, 0.22], ["2359", 10.0, 0.22],
  ["1468", 11.4, 0.25], ["2357", 15.4, 0.25], ["2357", 16.7, 0.25], ["2357", 18.2, 0.25],
  ["1461", 20.5, 0.25], ["1465", 28.6, 0.22], ["2361", 29.2, 0.2], ["2361", 29.8, 0.2],
  ["1468", 33.0, 0.25], ["2357", 33.8, 0.25], ["2357", 39.2, 0.25], ["2999", 40.2, 0.22],
  ["1461", 41.4, 0.25], ["2359", 46.9, 0.25], ["2151", 47.5, 0.25], ["2149", 48.0, 0.2],
  ["1468", 51.4, 0.25], ["2155", 57.5, 0.22], ["2361", 58.2, 0.2],
  ["1465", 61.1, 0.25], ["2357", 66.8, 0.25], ["2357", 67.8, 0.25], ["2357", 68.8, 0.25],
  ["1468", 69.6, 0.25], ["2361", 71.6, 0.2], ...[73.0, 73.45, 73.9].map((t) => ["221", t, 0.2]),
  ["1461", 75.9, 0.25], ["2359", 79.7, 0.25], ["2357", 83.6, 0.22], ["2357", 84.1, 0.2],
  ["1468", 86.1, 0.25], ["2999", 90.6, 0.22], ...[95.6, 96.1, 96.6].map((t) => ["2925", t, 0.2]), ["2359", 100.2, 0.22],
  ["1465", 102.1, 0.25], ["2357", 104.0, 0.22], ["2359", 115.0, 0.22], ["2359", 115.6, 0.2], ["2359", 116.2, 0.2],
  ["1461", 122.9, 0.25], ["2361", 124.9, 0.22], ["2357", 126.8, 0.22], ["1465", 129.4, 0.22],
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
