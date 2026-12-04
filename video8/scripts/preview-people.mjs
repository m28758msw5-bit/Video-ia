import { cast } from "./people.mjs";
import fs from "fs";
const g = (n, x, extra) => `<g transform="translate(${x} 330) scale(.85)">${cast(n, extra)}</g>`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080"><rect width="1920" height="1080" fill="#EAF2F6"/>
${g("pau", 260)}${g("amic", 700)}${g("mare", 1160)}${g("metge", 1620)}</svg>`;
fs.writeFileSync(process.argv[2], svg);
