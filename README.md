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

All text lives in **[`src/content/`](src/content)**:

| To change | Edit |
|---|---|
| Name, email, links, alternance dates | [`profile.ts`](src/content/profile.ts), once for both languages |
| Resume and buildings, in English | [`en.ts`](src/content/en.ts) |
| Resume, in French | [`fr.ts`](src/content/fr.ts) |
| Dialogue, jokes, achievements, music | [`game-text.ts`](src/content/game-text.ts) |

`en.ts` and `fr.ts` have the same shape: change a fact in one, change it in the other.
`npm test` fails if an entry is missing from one of them. Search for `TODO(younes)` to find
what is still blank.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run check      # lint, tests and build: run it before every push
npm run build      # type-checks, then writes dist/
```

No runtime dependencies. Dev dependencies are Vite, TypeScript, ESLint, Vitest and two self-hosted
OFL fonts (Silkscreen, VT323). All art is drawn by code at boot and all sound is synthesised
with WebAudio, so there are no image or audio files to load.

What ships (gzipped): about 4 kB of HTML with the whole resume in it, 4 kB of CSS, 55 kB of
JavaScript and 26 kB of fonts. The game code is a lazy chunk; the resume never waits for it.

## Deployment

Not deployed yet. The site is fully static: `npm run build` writes everything to `dist/`, and
`npm run preview` serves that folder locally to check it.

## Project layout

```
index.html              static shell; the resume is baked in here at build time
fr/index.html           the French resume page (no JavaScript)
public/boot.js          picks resume or game mode before first paint
build/                  the Vite plugin that writes the resume into the pages
tests/                  checks on the content and the resume (npm test)
src/main.ts             entry point: resume or game mode, and hash routing
src/content/            all the text, and nothing else
  profile.ts            name, email, links, alternance: the same in every language
  en.ts, fr.ts          the facts in English and in French
  game-text.ts          jokes, dialogue, achievements, mini-games
src/resume/             content → resume HTML / section HTML / resume.txt
src/core/               shared basics: save file, achievements, HTML escaping, hooks
src/styles/             CSS
src/ui/                 dialogue, panels, ticket, terminal, pipeline mini-game
src/game/game.ts        the game loop: scenes, moving between maps, setup
src/game/config.ts      speeds, durations, time zones, weather odds
src/game/engine/        canvas helpers, camera, input, sound, shared world state
src/game/art/           everything that draws: people, props, buildings, Paris
src/game/maps/          one file per place (interiors in rooms/), plus shared builders
src/game/scenes/        title, flight, and the world you walk in
src/game/systems/       clock, weather, lighting, movement, cats, restore drill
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
