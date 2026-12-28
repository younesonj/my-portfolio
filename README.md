# Terminus: Benguerir

Younes Ounajjar's portfolio. It is a small top-down pixel-art game: you take the train from
Casablanca, get off at Benguerir, and walk around a campus where every building is a part of
the CV. A plane then takes you to Paris, a second map, where the story is now. It is also, one click away and with JavaScript off, a perfectly normal resume.

- **Play:** arrows, WASD or ZQSD to walk · `E` / Space to talk and use · `R` to read the
  current building as a normal page · `T` for the ticket (fast travel, achievements, radio).
- **Don't play:** the "Plain resume" button, `/#resume`, or `curl https://<site>/resume.txt`.
- **In French:** `/fr/` or `/resume.fr.txt`. The game itself is in English.
- **Share a section:** `/#about` `/#paris` `/#school` `/#work` `/#projects` `/#skills` `/#contact`.

The design, the map and the reasoning behind every judgment call are in [DESIGN.md](DESIGN.md).

## Editing the content

Every English word lives in **[`src/content.ts`](src/content.ts)**: part 1 is the facts (resume and
buildings), part 2 is game flavour (NPC lines, achievements, the pipeline game, music).
Search for `TODO(younes)` to find what is still blank.

The French resume lives in **[`src/content.fr.ts`](src/content.fr.ts)**. It has the same shape, so
when you change a fact in one file, change it in the other. The start date, duration and rhythm
of the alternance are in one place for both languages: `alternance`, at the top of `content.ts`.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run lint
npm run build      # type-checks, then writes dist/
```

No runtime dependencies. Dev dependencies are Vite, TypeScript, ESLint and two self-hosted
OFL fonts (Silkscreen, VT323). All art is drawn by code at boot and all sound is synthesised
with WebAudio, so there are no image or audio files to load.

What ships (gzipped): about 4 kB of HTML with the whole resume in it, 4 kB of CSS, 47 kB of
JavaScript and 26 kB of fonts. The game code is a lazy chunk; the resume never waits for it.

## Deployment

Not deployed yet. The site is fully static: `npm run build` writes everything to `dist/`, and
`npm run preview` serves that folder locally to check it.

## Project layout

```
index.html              static shell; the resume is baked in here at build time
public/boot.js          picks resume or game mode before first paint
fr/index.html           the French resume page (no JavaScript)
src/content.ts          all English text
src/content.fr.ts       the French resume
src/render-html.ts      content → resume HTML / section HTML / resume.txt
src/main.ts             modes and hash routing
src/state.ts            save file (localStorage) and achievements
src/game/               engine: gfx, sprites, buildings, maps, cats, title, audio, input, loop
src/ui/                 dialogue, panels, ticket, terminal, pipeline mini-game
```

## Accessibility

- The resume is real HTML in the page, not a canvas. It works with JavaScript disabled, in a
  screen reader, in print, and over `curl`.
- Everything in the game is reachable by keyboard; the ticket menu lists every building as a
  button; dialogue is DOM text in a live region; modals are native `<dialog>`.
- `prefers-reduced-motion` removes the train cut-scene, typewriter text, screen shake,
  weather particles and blinking.
- Sound is off until you turn it on.

## Credits and licences

Code, pixel art, sound and music: made for this project. Fonts: Silkscreen and VT323, SIL
Open Font License. No assets from any existing game.
