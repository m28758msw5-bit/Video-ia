# Vídeo 11 · Immunitat innata i adaptativa

- Àudio: veu original (audio/referencia.mp4 → assets/voz.wav, −14 LUFS) + efectes de so suaus (Mixkit) amb `node scripts/mix.mjs` → assets/mix.wav. Sense música ni diàlegs. Durada 156,33 s.
- Guió aprovat: `GUIO.md`. Personatges-cèl·lula de `scripts/cells.mjs` (del vídeo 10, + limfòcit genèric «ly») i en Pau (`scripts/people.mjs`, vídeo 8).
- `scripts/build.mjs`: 13 escenes + línia de temps GSAP → `index.html`.

```bash
node scripts/mix.mjs
node scripts/build.mjs
npx --yes hyperframes@0.9.16 render --workers auto -o renders/v11.mp4
```
