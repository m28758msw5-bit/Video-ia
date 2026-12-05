// Vídeo 14 · Barreja la veu (assets/voz.wav) amb els efectes de so (assets/sfx, Mixkit) → assets/mix.wav
import { execFileSync } from "child_process";
const DUR = 84.67;
// [fitxer, temps, volum, opcions {len, fin, fout}]
const C = [
  ["1468", 0.15, 0.25], ["2357", 0.5, 0.25], ["2361", 2.0, 0.2],
  ["1461", 3.6, 0.22], ["2361", 4.5, 0.18], ["2361", 5.2, 0.16], ["2999", 7.8, 0.2], ["2357", 8.5, 0.22], ["1465", 9.4, 0.2],
  ["1468", 11.9, 0.22], ["1461", 12.6, 0.2], ["2357", 14.5, 0.22], ["2361", 16.6, 0.18], ["2361", 17.0, 0.16],
  ["1465", 21.0, 0.22], ["2357", 21.4, 0.22], ["1468", 26.6, 0.2], ["2999", 29.3, 0.22], ["2999", 35.0, 0.22], ["2357", 37.1, 0.25],
  ["1461", 39.5, 0.22], ["2357", 39.9, 0.22], ["2359", 44.7, 0.22], ["1465", 45.6, 0.18],
  ["1468", 46.9, 0.22], ["2357", 49.4, 0.22],
  ["1461", 53.1, 0.22], ["2359", 58.7, 0.2], ["2359", 59.0, 0.18], ["2357", 59.8, 0.22],
  ["1465", 61.0, 0.22], ...[65.4, 65.9, 66.4, 66.9].map((t) => ["2361", t, 0.15]), ...[68.5, 69.2, 69.8, 70.5, 71.1, 71.8, 72.4].map((t) => ["2925", t, 0.15]),
  ["1468", 73.4, 0.22], ["2357", 73.8, 0.22], ["2999", 81.3, 0.25], ["2359", 82.9, 0.2],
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
