# Vídeo 8 · Dins del teu cos: una batalla invisible (xarampió)

- Àudio: veu original de la usuària (audio/referencia.mp4 → assets/voz.wav, −14 LUFS). Sense música. Durada 150,44 s (igual que l'àudio).
- Guió aprovat: `GUIO.md`. Diàlegs en bafarades, només als silencis de l'àudio.
- `scripts/people.mjs`: personatges 2D (Pau, amic, mare, metge) amb boca, parpelles, braços i taques animables.
- `scripts/art.mjs`: escenaris (institut, habitació, bany, consulta) i elements biològics (virus, gotícules, cèl·lules, glòbuls).
- `scripts/build.mjs`: escenes + línia de temps GSAP → `index.html`.

```bash
node scripts/build.mjs
npx --yes hyperframes@0.9.16 render --workers auto -o renders/v8.mp4
```

Correccions de Whisper (només per sincronitzar): inada→inhala, sacracina sal→secreció nasal, còplic→Koplik, intenta alimentar→intentava eliminar.
