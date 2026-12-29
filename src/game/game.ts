/* The game loop: which scene is showing, moving between maps, and wiring everything together. */
import { npc, sectionNames, sectionOrder, type SectionId } from '../content';
import { hooks, type Hooks, type TimeMode, type Weather } from '../core/hooks';
import { flag, on, save, setFlag, unlock, visit } from '../core/state';
import { advance, closeDialog, dialogOpen } from '../ui/dialog';
import { irc, setWhere } from '../ui/hud';
import { modalOpen, openMenu, openSection, travel } from '../ui/panels';
import { CHARS, makeChar, type CharSprites, type Dir } from './art/characters';
import { ARRIVAL_SECONDS, FEZ_SPEED, FLIGHT_SECONDS, WALK_SPEED } from './config';
import { sfx } from './engine/audio';
import { R, clamp, type G } from './engine/gfx';
import { axis, initInput, releaseAll } from './engine/input';
import { followCam, snapCam, view } from './engine/view';
import { world, type Destination, type MapId } from './engine/world';
import { buildMaps } from './maps';
import { LANDING, ROOM_ENTRY, SPAWN, roomOf } from './maps/places';
import { drawFlight } from './scenes/flight';
import { drawTitle, updateTitle } from './scenes/title';
import { drawBanner, drawWalk } from './scenes/walk';
import { initCats, killCat, listCats, scaleCats } from './systems/cats';
import { clockText, tickClock } from './systems/clock';
import { drawDrill, drillRunning, startDrill, updateDrill } from './systems/drill';
import { resizeLight } from './systems/lighting';
import { blocked, findTarget, type Target } from './systems/movement';
import { pickWeather, resetWeather, updateWeather } from './systems/weather';

let cv: HTMLCanvasElement, g: G;
let mode: 'title' | 'arriving' | 'play' | 'flying' = 'title';
let paused = false;
/** Progress of the title → station ride, and of the flight: 0 to 1. */
let titleK = 0;
let flight: { k: number; to: Destination } = { k: 0, to: 'ville' };
let fade = { a: 0, dir: 0, then: undefined as (() => void) | undefined };
let banner = { text: '', t: 9 };
let target: Target | null = null;
let sprPlayer: CharSprites;
let stepT = 0, walked = 0, hudTick = 0;

/** Set by main.ts: keeps the address bar in step with the room you are in. */
export const callbacks = { section: (_id: SectionId | null) => {} };

/* ------------------------------ map changes ------------------------------ */

function enter(id: MapId, x: number, y: number, dir: Dir = 'down'): void {
  const m = world.maps[id];
  const from = world.map;
  world.map = m;
  Object.assign(world.player, { x, y, dir, moving: false });
  snapCam();
  banner = { text: m.name.toUpperCase(), t: 0 };
  target = null;
  document.getElementById('btn-read')!.hidden = !m.section;
  if (m.section) {
    const first = !save.visited.includes(m.section);
    visit(m.section);
    if (first) irc(`* ticket punched: ${sectionNames[m.section].place} (${save.visited.length}/${sectionOrder.length})`);
    callbacks.section(m.section);
  } else if (from?.section && m.outdoor) callbacks.section(null);
  resetWeather();
}

function goto(id: MapId, x: number, y: number, dir: Dir = 'down'): void {
  if (fade.dir) return;
  sfx('door');
  releaseAll();
  if (world.reduce) return enter(id, x, y, dir);
  fade = { a: 0, dir: 1, then: () => enter(id, x, y, dir) };
}

/** Boards the plane. With reduced motion there is no flight scene, only the landing. */
function fly(to: Destination): void {
  if (fade.dir) return;
  releaseAll();
  sfx('jet');
  if (world.reduce) return land(to);
  fade = { a: 0, dir: 1, then: () => { flight = { k: 0, to }; mode = 'flying'; setWhere('In flight'); } };
}
function land(to: Destination): void {
  mode = 'play';
  enter(to, LANDING[to].x, LANDING[to].y, to === 'ville' ? 'up' : 'left');
  irc(to === 'ville' ? '* visitor has landed in Paris' : '* visitor is back in Benguerir');
  if (to === 'ville') unlock('flight');
}

const busy = (): boolean => dialogOpen() || modalOpen() || fade.dir !== 0 || drillRunning() || mode !== 'play';

/** Moves the title, arrival and flight scenes along. */
function updateScenes(dt: number): void {
  if (mode === 'flying') {
    flight.k = Math.min(1, flight.k + dt / FLIGHT_SECONDS);
    if (flight.k >= 1 && !fade.dir) fade = { a: 0, dir: 1, then: () => land(flight.to) };
    return;
  }
  if (mode === 'arriving') {
    titleK = Math.min(1, titleK + dt / ARRIVAL_SECONDS);
    if (titleK >= 1 && !fade.dir) fade = { a: 0, dir: 1, then: () => { beginPlay(); afterArrival(); } };
  }
  updateTitle(dt, titleK);
}

/** Fades to black, runs `fade.then` in the dark, and fades back in. */
function updateFade(dt: number): void {
  if (!fade.dir) return;
  fade.a += fade.dir * dt * 5;
  if (fade.dir > 0 && fade.a >= 1) {
    fade.a = 1;
    fade.dir = -1;
    const f = fade.then;
    fade.then = undefined;
    f?.();
  } else if (fade.dir < 0 && fade.a <= 0) fade = { a: 0, dir: 0, then: undefined };
}

/** Moves the player, and opens any door they walk into. */
function walk(dt: number): void {
  const p = world.player, m = world.map;
  let vx = axis.x, vy = axis.y;
  if (vx && vy) { vx *= Math.SQRT1_2; vy *= Math.SQRT1_2; }
  p.moving = !!(vx || vy);
  if (p.moving) {
    p.dir = Math.abs(vx) > Math.abs(vy) ? (vx < 0 ? 'left' : 'right') : vy < 0 ? 'up' : 'down';
    const sp = flag('fez') ? FEZ_SPEED : WALK_SPEED;
    const nx = p.x + vx * sp * dt;
    if (!blocked(nx, p.y)) p.x = nx;
    const ny = p.y + vy * sp * dt;
    if (!blocked(p.x, ny)) p.y = ny;
    p.anim += dt;
    walked += dt;
    stepT -= dt;
    if (stepT <= 0) { stepT = 0.27; sfx('step'); }
    if (walked > 2.5) document.getElementById('hint')!.hidden = true;
    for (const h of m.hots) if (h.auto && (!h.dir || h.dir === p.dir) && p.x >= h.x && p.x <= h.x + h.w && p.y >= h.y && p.y <= h.y + h.h) { h.auto(); break; }
  }
}

function update(dt: number): void {
  world.t += dt;
  tickClock(dt);
  if (mode !== 'play') updateScenes(dt);
  updateFade(dt);
  if (mode !== 'play') return;
  if (drillRunning()) return updateDrill(dt);
  banner.t += dt;
  const p = world.player, m = world.map;
  if (!busy()) {
    walk(dt);
    target = findTarget();
  } else {
    p.moving = false;
    if (modalOpen()) target = null;
  }
  if (!modalOpen()) {
    for (const e of m.ents) e.update?.(dt);
    if (m.ents.some((e) => e.dead)) m.ents = m.ents.filter((e) => !e.dead);
    if (m.id !== 'campus') for (const e of world.maps.campus.ents) e.update?.(dt);
  }
  if (m.outdoor && world.night > 0.7) unlock('night');
  followCam(dt);
  world.shake = Math.max(0, world.shake - dt * 6);
  updateWeather(dt);
  hudTick -= dt;
  if (hudTick <= 0) {
    hudTick = 1;
    setWhere(`${m.name} · ${clockText()}${world.timeMode === 'auto' ? '' : ' (sundial)'}`);
  }
}
export const setPaused = (v: boolean): void => { paused = v; if (v) releaseAll(); };
export function readHere(): void { if (mode === 'play' && world.map.section && !busy()) openSection(world.map.section); }
export function menu(): void { if (mode === 'play' && !busy()) openMenu(); }

function draw(): void {
  if (mode === 'flying') drawFlight(g, view.w, view.h, world.t, flight.k, flight.to === 'campus');
  else if (mode !== 'play') drawTitle(g, view.w, view.h, world.t, titleK);
  else {
    drawWalk(g, sprPlayer, busy() ? null : target);
    drawDrill(g);
    if (!drillRunning()) drawBanner(g, banner.text, banner.t);
  }
  if (fade.a > 0) R(g, `rgba(10,8,20,${clamp(fade.a, 0, 1)})`, 0, 0, view.w, view.h);
}

/* ---------------------------------- setup --------------------------------- */

function resize(): void {
  const w = innerWidth, h = innerHeight;
  const scale = clamp(Math.floor(Math.min(w / (w > h ? 300 : 170), h / 170)), 1, 8);
  view.w = Math.ceil(w / scale);
  view.h = Math.ceil(h / scale);
  cv.width = view.w;
  cv.height = view.h;
  cv.style.width = view.w * scale + 'px';
  cv.style.height = view.h * scale + 'px';
  g.imageSmoothingEnabled = false;
  resizeLight();
  if (world.map) { snapCam(); resetWeather(); }
}

function beginPlay(): void {
  mode = 'play';
  document.documentElement.classList.add('playing');
}

function action(): void {
  if (mode === 'flying') { flight.k = 1; return; }
  if (mode !== 'play' || modalOpen() || drillRunning()) return;
  if (dialogOpen()) return advance();
  if (target && !fade.dir) target.act();
}

/** Boots the engine and shows the title scene. */
export async function initGame(): Promise<void> {
  cv = document.getElementById('game') as HTMLCanvasElement;
  g = cv.getContext('2d')!;
  world.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  world.touch = matchMedia('(pointer: coarse)').matches;
  try {
    await Promise.race([Promise.all([document.fonts.load('8px Silkscreen'), document.fonts.load('16px VT323')]), new Promise((r) => setTimeout(r, 1200))]);
  } catch { /* fall back to monospace */ }
  world.weather = pickWeather();
  buildMaps();
  initCats();
  sprPlayer = makeChar(flag('fez') ? CHARS.visitorFez : CHARS.visitor);
  world.goto = goto;
  world.fly = fly;
  world.map = world.maps.campus;
  Object.assign(world.player, { x: SPAWN.x, y: SPAWN.y, dir: 'up' });
  tickClock(0);
  resize();
  addEventListener('resize', resize);

  const wired: Hooks = {
    setTime(time: TimeMode) { world.timeMode = time; },
    setWeather(w: Weather) { world.weather = w; resetWeather(); },
    clock: clockText,
    cats: listCats,
    scaleCats(n: number) { const got = scaleCats(n); irc(`* deployment/cat scaled to ${got}`); return got; },
    killCat,
    restoreDrill: startDrill,
    irc,
    sfx,
  };
  Object.assign(hooks, wired);
  travel.go = (id) => {
    const to = roomOf(id);
    if (mode !== 'play') startAt(id);
    else if (world.map.id === to) openSection(id);
    else goto(to, ROOM_ENTRY.x, ROOM_ENTRY.y, 'up');
  };
  on('visit', () => {
    if (save.visited.length === sectionOrder.length) irc('<Segfault> full ticket. not bad, human.');
  });
  initInput({
    action,
    back: () => { if (dialogOpen()) closeDialog(true); },
    readAll: readHere,
    menu,
    konami: () => {
      if (mode !== 'play') return;
      const now = !flag('fez');
      setFlag('fez', now);
      sprPlayer = makeChar(now ? CHARS.visitorFez : CHARS.visitor);
      unlock('konami');
      sfx('item');
      irc(now ? '* visitor is now wearing a fez and walking suspiciously fast' : '* visitor took the fez off');
    },
    blocked: () => paused || modalOpen(),
  });
  cv.addEventListener('pointerdown', () => { if (mode === 'flying') action(); else if (dialogOpen()) advance(); });

  if (import.meta.env.DEV) (window as unknown as Record<string, unknown>).__campus = { world, hooks, enter, step: (dt: number) => { update(dt); draw(); } };

  let last = performance.now();
  const frame = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!paused) {
      update(dt);
      draw();
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

/** Title → the train pulls in → campus. */
export function arrive(): void {
  if (mode !== 'title') return;
  sfx('whistle');
  if (world.reduce) {
    titleK = 1;
    beginPlay();
    afterArrival();
    return;
  }
  mode = 'arriving';
}
function afterArrival(): void {
  enter('campus', SPAWN.x, SPAWN.y, 'up');
  unlock('arrived');
  irc('* visitor has joined #campus');
  document.getElementById('hint')!.hidden = false;
  setTimeout(() => {
    if (world.map.id === 'campus' && !dialogOpen() && !modalOpen()) world.maps.campus.ents.find((e) => e.label === npc.stationMaster.name)?.act?.();
  }, 700);
}

/** Deep link: skip the train and start inside a building with its panel open. */
export function startAt(id: SectionId): void {
  titleK = 1;
  fade = { a: 0, dir: 0, then: undefined };
  beginPlay();
  enter(roomOf(id), ROOM_ENTRY.x, ROOM_ENTRY.y, 'up');
  openSection(id);
}

export const inGame = (): boolean => mode === 'play' || mode === 'flying';
