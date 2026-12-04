# Vídeo 10 · La batalla de les cèl·lules: qui fa millor feina?

- Àudio: veu original (audio/referencia.mp4 → assets/voz.wav, −14 LUFS) + efectes de so suaus (assets/sfx, Mixkit) amb `node scripts/mix.mjs` → assets/mix.wav. Sense música. Durada 121,1 s.
- Format de discussió (sense imatges reals): totes les cèl·lules estan en fila dins del teixit; qui parla fa un pas endavant amb el seu nom a sota, les altres la miren i s'enfaden (celles, braços creuats, 💢). El que explica surt en un núvol de pensament.
- `scripts/cells.mjs`: personatges-cèl·lula 2D (neutròfil, macròfag, monòcit, dendrítica, NK, B, plasmòcit, T CD4, T CD8, cèl·lula infectada).
- `scripts/build.mjs`: escenari, núvols de pensament i línia de temps GSAP → `index.html`.

```bash
node scripts/mix.mjs
node scripts/build.mjs
npx --yes hyperframes@0.9.16 render --workers auto -o renders/v10.mp4
```
