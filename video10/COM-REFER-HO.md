# Vídeo 10 · La batalla de les cèl·lules: qui fa millor feina?

- Àudio: veu original (audio/referencia.mp4 → assets/voz.wav, −14 LUFS) + efectes de so suaus (assets/sfx, Mixkit) amb `node scripts/mix.mjs` → assets/mix.wav. Sense música. Durada 121,1 s.
- Guió aprovat: `GUIO.md`. Cada cèl·lula surt al centre quan parla, amb el seu nom a dalt i una imatge real o il·lustració (assets/img, crèdits a `CREDITS.md`).
- `scripts/cells.mjs`: personatges-cèl·lula 2D (neutròfil, macròfag, monòcit, dendrítica, NK, B, plasmòcit, T CD4, T CD8, cèl·lula infectada).
- `scripts/build.mjs`: escenari, pantalla d'accions, fotos i línia de temps GSAP → `index.html`.

```bash
node scripts/mix.mjs
node scripts/build.mjs
npx --yes hyperframes@0.9.16 render --workers auto -o renders/v10.mp4
```
