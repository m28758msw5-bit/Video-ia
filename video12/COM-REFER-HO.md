# Vídeo 12 · Resposta primària i secundària, vacunes i tolerància

- Àudio: veu original (audio/referencia.mp4 → assets/voz.wav, −14 LUFS) + efectes de so suaus (Mixkit) amb `node scripts/mix.mjs` → assets/mix.wav. Sense música ni diàlegs. Durada 57,38 s.
- Guió aprovat: `GUIO.md`. Personatges de `scripts/cells.mjs` (+ cèl·lula pròpia «self») i en Pau (`scripts/people.mjs`).

```bash
node scripts/mix.mjs
node scripts/build.mjs
npx --yes hyperframes@0.9.16 render --workers auto -o renders/v12.mp4
```
