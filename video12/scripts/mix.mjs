// Vídeo 12 · Barreja la veu (assets/voz.wav) amb els efectes de so (assets/sfx, Mixkit) → assets/mix.wav
import { execFileSync } from "child_process";
const DUR = 57.38;
// [fitxer, temps, volum, opcions {len, fin, fout}]
const C = [
  ["2221", 0.8, 0.35], ["2361", 3.0, 0.25], ["1468", 5.1, 0.3], ["1084", 5.9, 0.1, { len: 3.6, fout: 0.8 }],
  ["1465", 10.2, 0.3], ["2999", 10.6, 0.25], ["1474", 11.0, 0.25], ["2357", 13.1, 0.25], ...[14.2, 14.45, 14.7].map((t) => ["2925", t, 0.22]), ["2350", 14.9, 0.3],
  ["1468", 18.5, 0.3], ["2352", 19.0, 0.3], ["1461", 22.2, 0.3], ["1474", 23.1, 0.22], ["2357", 24.8, 0.25], ...[25.3, 25.6, 25.9].map((t) => ["2361", t, 0.2]),
  ["1468", 27.4, 0.3], ["2357", 27.6, 0.25], ["2901", 28.85, 0.3],
  ["1465", 30.2, 0.25], ["221", 34.0, 0.25], ["221", 34.45, 0.25], ["2999", 37.5, 0.25],
  ["1461", 39.6, 0.25], ["2357", 41.3, 0.3], ["2151", 41.9, 0.35], ["2359", 46.5, 0.3], ["1321", 47.5, 0.12, { len: 2, fout: 0.6 }],
  ["2149", 52.6, 0.35], ["1474", 53.0, 0.25], ["2155", 54.5, 0.4], ["221", 54.8, 0.3], ["221", 55.6, 0.25], ["221", 56.4, 0.2],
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
