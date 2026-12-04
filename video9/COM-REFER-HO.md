# Vídeo 9 · Les defenses del cos d'en Pau (barreres i sistema immunitari)

- Àudio: veu original (audio/referencia.mp4 → assets/voz.wav, −14 LUFS) + efectes de so de Mixkit (assets/sfx) barrejats amb `node scripts/mix.mjs` → assets/mix.wav. Sense música. Durada 155,62 s (igual que l'àudio).
- Guió aprovat: `GUIO.md`. Sense títols d'actes; sense bafarades (l'àudio no té silencis).
- `scripts/people.mjs` i `scripts/art.mjs`: els mateixos personatges i elements del vídeo 8.
- `scripts/art9.mjs`: muralles, moc, IgA, microbiota, cèl·lules B/T i òrgans limfoides.
- `scripts/build.mjs`: escenes + línia de temps GSAP → `index.html`.

```bash
node scripts/mix.mjs
node scripts/build.mjs
npx --yes hyperframes@0.9.16 render --workers auto -o renders/v9.mp4
```

Correccions de Whisper: xilis→cilis, esplaçar→desplaçar, gravitat oral→cavitat oral, IGA's→IgA, coloritzin→colonitzin, passin a l'hospital→passin a la circulació, ronglis→ganglis, malt→MALT.
