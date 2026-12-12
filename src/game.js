// Dead City – game module: boot, loop, waves, input, pointer lock, game state.
import * as THREE from 'three';
import { buildCity, getMap, DEFAULT_MAP } from './city.js';
import { Player } from './player.js';
import { Weapons } from './weapons.js';
import { Horde } from './zombies.js';
import { Barrels } from './barrels.js';
import { Pickups } from './pickups.js';
import { Perks } from './perks.js';
import { Effects } from './effects.js';
import { AudioSys } from './audio.js';
import { Hud } from './hud.js';
import { Weather } from './weather.js';
import { PostFX } from './post.js';
import { Grenades } from './grenades.js';
import { Radar } from './radar.js';
import { Drones } from './drones.js';
import { isTouchDevice, TouchControls } from './touch.js';
import { getDiff } from './difficulty.js';
import { platform } from './platform.js';
import { clamp, rand, pick, pointBlocked } from './utils.js';

const canvas = document.getElementById('game-canvas');
// Phone/tablet: smaller screen and GPU, so we step down in quality a little.
// The same detection also decides whether touch controls are enabled.
const touchDevice = isTouchDevice();

// If the browser cannot start WebGL, we must not leave just a black canvas unexplained.
function fatalError(text) {
  const el = document.createElement('div');
  el.className = 'overlay';
  el.innerHTML = '<div class="menuCard"><h2>ERROR</h2><p class="tagline"></p></div>';
  el.querySelector('.tagline').textContent = text;
  document.body.appendChild(el);
}

// ---------- renderer / scene ----------
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: !touchDevice, powerPreference: 'high-performance' });
} catch (err) {
  fatalError('Your browser could not start WebGL. Try another browser or enable hardware acceleration.');
  throw err;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, touchDevice ? 1 : 1.5));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.6;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x070a10);
scene.fog = new THREE.FogExp2(0x070a10, 0.011);

// Procedural environment map (IBL): night sky with a warm tint of the city
// on the horizon. It gives realistic reflections to wet asphalt, cars and weapons,
// without the scene needing an HDRI file.
function buildEnvironment(renderer) {
  const W = 512, H = 256;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const x = cv.getContext('2d');
  const sky = x.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0.0, '#080f1c');
  sky.addColorStop(0.34, '#131d2d');
  sky.addColorStop(0.48, '#26303f');
  sky.addColorStop(0.52, '#3a3630');
  sky.addColorStop(0.58, '#181613');
  sky.addColorStop(1.0, '#0a0908');
  x.fillStyle = sky;
  x.fillRect(0, 0, W, H);

  // moon – a faint cold glow above the horizon
  const moonG = x.createRadialGradient(W * 0.68, H * 0.2, 2, W * 0.68, H * 0.2, 46);
  moonG.addColorStop(0, 'rgba(210, 224, 255, 0.85)');
  moonG.addColorStop(0.22, 'rgba(150, 175, 220, 0.32)');
  moonG.addColorStop(1, 'rgba(80, 110, 160, 0)');
  x.fillStyle = moonG;
  x.fillRect(0, 0, W, H);

  // warm city light domes along the horizon
  for (let i = 0; i < 22; i++) {
    const px = rand(W), py = H * 0.5 + rand(-5, 7);
    const r = rand(12, 46);
    const g = x.createRadialGradient(px, py, 0, px, py, r);
    const warm = Math.random() < 0.7;
    g.addColorStop(0, warm ? 'rgba(255, 176, 92, 0.16)' : 'rgba(120, 160, 220, 0.12)');
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    x.fillStyle = g;
    x.fillRect(px - r, py - r, r * 2, r * 2);
  }

  const tex = new THREE.CanvasTexture(cv);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromEquirectangular(tex);
  tex.dispose();
  pmrem.dispose();
  return env.texture;
}
scene.environment = buildEnvironment(renderer);
// Just a subtle touch – the night should stay dark; reflections must not overpower the lights.
scene.environmentIntensity = 0.34;

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.08, 300);
camera.rotation.order = 'YXZ';
scene.add(camera);

// Global brightness of the night scene (1 = original, higher = brighter game).
const LIGHT_GAIN = 1.4;

// ---------- lights ----------
const hemi = new THREE.HemisphereLight(0x4f6583, 0x1f1b16, 0.95);
scene.add(hemi);
const moon = new THREE.DirectionalLight(0xb8c8e8, 2.05);
moon.position.set(18, 26, 12);
moon.castShadow = true;
moon.shadow.mapSize.set(touchDevice ? 512 : 2048, touchDevice ? 512 : 2048);
moon.shadow.camera.near = 1;
moon.shadow.camera.far = 95;
moon.shadow.camera.left = -34;
moon.shadow.camera.right = 34;
moon.shadow.camera.top = 34;
moon.shadow.camera.bottom = -34;
moon.shadow.bias = -0.0006;
moon.shadow.normalBias = 0.03;
scene.add(moon);
scene.add(moon.target);

// Cold rim light from the opposite side – building and zombie silhouettes separate from the dark.
const fill = new THREE.DirectionalLight(0x3c5a86, 0.6);
fill.position.set(-22, 14, -18);
scene.add(fill);

// Map atmosphere: fog, sky, moon and rim light. Individual maps thus differ
// not only in layout but also in the color and density of the night.
function applyAtmosphere(def) {
  const a = def.ambience;
  scene.background.set(a.background);
  scene.fog.color.set(a.fog);
  scene.fog.density = a.fogDensity;
  scene.environmentIntensity = a.envIntensity * Math.min(LIGHT_GAIN, 1.8);
  hemi.color.set(a.hemiSky);
  hemi.groundColor.set(a.hemiGround);
  // Brighter night: a uniform gain for all map lights. It keeps the mutual ratios
  // and the character of each map, only lifting the scene exposure so the game is playable without the flashlight.
  hemi.intensity = a.hemi * LIGHT_GAIN;
  moon.color.set(a.moonColor);
  moon.intensity = a.moon * LIGHT_GAIN;
  fill.color.set(a.fillColor);
  fill.intensity = a.fill * LIGHT_GAIN;
  if (weather && weather.setBases) weather.setBases(scene.background, scene.fog.color);
}

// Cinematic post-processing (HDR scene -> ACES + grading + vignette + grain).
const postfx = new PostFX(renderer, scene, camera, {
  samples: touchDevice ? 0 : 2,
  grain: touchDevice ? 0 : undefined,
});

// ---------- systems ----------
const audio = new AudioSys();
// The platform (CrazyGames) can mute the whole game from its own UI; that mute
// takes priority over the in-game setting.
audio.setExternalMute(platform.muteAudio);
platform.onMuteChange = (muted) => audio.setExternalMute(muted);
// The saved map choice applies right at startup so the city is not built twice.
const initialMap = getMap(platform.getItem('mm_map') || DEFAULT_MAP);
const city = buildCity(scene, renderer, initialMap);
const effects = new Effects(scene);
const weather = new Weather(scene, audio, touchDevice ? 700 : undefined);
applyAtmosphere(initialMap);
const hud = new Hud();
const player = new Player(city, audio);
const horde = new Horde(scene, city, player, effects, audio);
horde.camera = camera;
const barrels = new Barrels(scene, city, horde, player, effects, audio, hud, camera);
const drones = new Drones({ scene, city, horde, player, effects, audio, hud, barrels, camera });
const weapons = new Weapons({ camera, scene, horde, city, effects, audio, hud, player, barrels, drones });
const grenades = new Grenades({ scene, city, horde, player, effects, audio, hud, barrels, camera });
const pickups = new Pickups(scene, player, weapons, audio, hud, grenades);
const radar = new Radar({ horde, player, barrels, pickups, drones });
const perks = new Perks({ player, weapons });

// Touch controls do not attach at all on desktop (display: none + no
// listeners). They only forward actions to the existing systems, so the weapon,
// grenade and flashlight logic stays single.
const touch = new TouchControls({
  onPause: () => pauseGame(),
  onReload: () => { weapons.wantReload = true; },
  onGrenade: () => grenades.throwGrenade(),
  onFlashlight: () => {
    const on = weapons.toggleFlashlight();
    hud.banner(on ? 'FLASHLIGHT ON' : 'FLASHLIGHT OFF', '', 900);
    return on;
  },
  onJump: () => { jumpQueued = true; },
  onSwitch: () => { weapons.wantSwitch = (weapons.cur + 1) % 3; },
  getFlashlight: () => weapons.flashlightOn,
});

// ---------- game state ----------
let gameState = 'menu'; // menu | playing | paused | dead
const stats = { kills: 0, headshots: 0 };

const wave = {
  num: 0, phase: 'idle', budget: 0, cap: 0, spawnT: 0, interT: 0, boss: null,
  start() { this.phase = 'intermission'; this.interT = 2.2; },
  reset() {
    this.num = 0; this.phase = 'idle'; this.budget = 0; this.boss = null;
    hud.hideBoss();
  },
  update(dt) {
    if (this.phase === 'intermission') {
      this.interT -= dt;
      if (this.interT <= 0) {
        this.num++;
        const D = getDiff(hud.diffId);
        const bossWave = this.num % 5 === 0;
        this.budget = Math.max(4, Math.round((8 + this.num * 4) * D.budget));
        if (bossWave) this.budget = Math.max(5, this.budget - 10);
        this.cap = Math.min(Math.round((12 + this.num * 3) * D.cap), 55);
        this.spawnT = 0.4;
        this.phase = 'spawning';
        // difficulty multiplies the progressive wave scaling; normal stays the baseline
        horde.hpScale = Math.min(1 + (this.num - 1) * 0.06, 1.8) * D.hp;
        horde.dmgScale = Math.min(1 + this.num * 0.02, 1.5) * D.dmg;
        horde.speedScale = Math.min(1 + this.num * 0.02, 1.25) * D.speed;
        hud.setWave(this.num);
        const subs = [
          'You can hear them coming…',
          'They can smell your blood.',
          'The streets are full of grinning faces.',
          'It never ends.',
          'The city is dead. You are not.',
        ];
        const droneCount = D.drones
          ? Math.min(D.drones + Math.floor((this.num - 1) / 3), 3) : 0;
        hud.banner('WAVE ' + this.num,
          (bossWave ? 'THE BUTCHER BREAKS THROUGH THE RUBBLE' : subs[Math.min(this.num - 1, subs.length - 1)])
          + (droneCount ? ' Watch out for drones!' : ''));
        audio.waveHorn();
        for (let i = 0; i < droneCount; i++) drones.spawn(this.num);
        if (bossWave) {
          const pos = findSpawnPos() || {
            x: clamp(player.pos.x + 32, -city.half, city.half),
            z: clamp(player.pos.z + 32, -city.half, city.half),
          };
          this.boss = horde.spawn('boss', pos.x, pos.z);
          if (this.boss) {
            hud.showBoss('BUTCHER', this.boss.hp, this.boss.maxHp);
            audio.bossRoar();
          }
        }
      }
    } else if (this.phase === 'spawning') {
      this.spawnT -= dt;
      if (this.spawnT <= 0 && this.budget > 0 && horde.alive < this.cap) {
        const pos = findSpawnPos();
        if (pos) {
          horde.spawn(rollType(this.num), pos.x, pos.z);
          this.budget--;
        }
        this.spawnT = rand(0.45, 1.15) * Math.max(0.5, 1.1 - this.num * 0.05);
      }
      if (this.budget <= 0) this.phase = 'active';
    } else if (this.phase === 'active') {
      // Drones keep the wave open until they go down – otherwise the banner
      // "WAVE CLEARED" could appear in the middle of an air raid.
      if (horde.alive === 0 && drones.count === 0) {
        this.phase = 'intermission';
        this.interT = 7;
        hud.banner('WAVE CLEARED', 'Reload. The next one is coming.');
        player.heal(15 * getDiff(hud.diffId).heal);
        grenades.add(1);
        audio.waveClear();
        if (this.onCleared) this.onCleared();
      }
    }
  },
};

// Between waves the game pauses and offers three perks. We release the cursor
// so a card can be picked with the mouse; the world stands still until the player chooses.
wave.onCleared = () => {
  if (gameState !== 'playing') return;
  gameState = 'perk';
  platform.gameplayStop();
  mouseL = mouseR = false;
  touch.reset();
  hud.clearThreat();
  audio.setThreat(0, false);
  if (document.exitPointerLock) document.exitPointerLock();
  const choices = perks.offer(3);
  if (!choices.length) {
    gameState = 'playing';
    platform.gameplayStart();
    return;
  }
  hud.showPerks(choices, (id) => {
    perks.take(id);
    hud.hidePerks();
    if (gameState !== 'perk') return;
    // The choice was already a breather – do not stretch the next wave with a needlessly long wait.
    wave.interT = Math.min(wave.interT, 3);
    gameState = 'playing';
    platform.gameplayStart();
    requestLock();
  }, wave.num);
};

function rollType(num) {
  const r = Math.random();
  const bruteC = num >= 4 ? Math.min(0.04 + num * 0.015, 0.16) : 0;
  const runnerC = num >= 2 ? Math.min(0.1 + num * 0.04, 0.45) : 0;
  if (r < bruteC) return 'brute';
  if (r < bruteC + runnerC) return 'runner';
  return 'walker';
}

function findSpawnPos() {
  const P = player.pos;
  const half = city.half;
  for (let k = 0; k < 18; k++) {
    const vert = Math.random() < 0.5;
    const s = pick(city.streets);
    const t = rand(-half + 7, half - 7);
    const lane = pick([-3.5, 0, 3.5]);
    const x = vert ? s + lane : t;
    const z = vert ? t : s + lane;
    const d = Math.hypot(x - P.x, z - P.z);
    if (d < 22 || d > 48) continue;
    if (pointBlocked(x, z, city.colliders, 0.9)) continue;
    return { x, z };
  }
  // fallback: a circle around the player
  const a = rand(Math.PI * 2);
  return { x: clamp(P.x + Math.cos(a) * 30, -half, half), z: clamp(P.z + Math.sin(a) * 30, -half, half) };
}

// Adaptive music: the closer the nearest living zombie, the more bass drone.
// The boss adds a second layer. It is computed only 5 times per second, not every frame.
let threatT = 0;
function updateThreat() {
  let near = 60;
  let boss = false;
  const list = horde.zombies;
  const close = [];
  for (let i = 0; i < list.length; i++) {
    const z = list[i];
    if (!z || z.state === 'dead' || z.state === 'dying') continue;
    if (z.type === 'boss') boss = true;
    const dx = z.pos.x - player.pos.x, dz = z.pos.z - player.pos.z;
    const d = Math.hypot(dx, dz);
    if (d < near) near = d;
    if (d < 27 && z.state !== 'rise') close.push({ d, dx, dz });
  }
  audio.setThreat(clamp(1 - (near - 2) / 30, 0, 1), boss);

  if (gameState !== 'playing') { hud.clearThreat(); return; }
  // Markers only for zombies outside the view – to the sides they are coming from.
  const fx = -Math.sin(player.yaw), fz = -Math.cos(player.yaw);
  const rx = Math.cos(player.yaw), rz = -Math.sin(player.yaw);
  const marks = [];
  for (const t of close) {
    const fwd = t.dx * fx + t.dz * fz;
    const right = t.dx * rx + t.dz * rz;
    const bearing = Math.atan2(right, fwd);
    if (Math.abs(bearing) < 0.62) continue;
    marks.push({ side: bearing > 0 ? 'r' : 'l', d: t.d });
  }
  marks.sort((a, b) => a.d - b.d);
  marks.length = Math.min(marks.length, 4);
  const seen = { l: 0, r: 0 };
  const out = [];
  for (const m of marks) {
    const n = seen[m.side]++;
    const offset = n === 0 ? 0 : (n % 2 ? 1 : -1) * Math.ceil(n / 2) * 7;
    const closeness = clamp(1 - m.d / 27, 0, 1);
    out.push({
      side: m.side,
      offset,
      opacity: 0.28 + closeness * 0.72,
      scale: 0.78 + closeness * 0.5,
    });
  }
  hud.setThreatMarks(out);
}

// ---------- callbacks ----------
horde.onDeath = (z, headshot) => {
  stats.kills++;
  if (headshot) stats.headshots++;
  hud.setKills(stats.kills);
  // drop
  const r = Math.random();
  const dm = getDiff(hud.diffId).drops;
  if (r < 0.08 * dm) pickups.spawn('health', z.pos.x, z.pos.z);
  else if (r < 0.17 * dm) pickups.spawn('rifleAmmo', z.pos.x, z.pos.z);
  else if (r < 0.21 * dm) pickups.spawn('shells', z.pos.x, z.pos.z);
  else if (r < 0.245 * dm) pickups.spawn('grenade', z.pos.x, z.pos.z);
  if (z.type === 'boss') {
    wave.boss = null;
    hud.hideBoss();
    hud.banner('BUTCHER DEFEATED', 'The city falls silent for a moment.');
    player.heal(35);
    pickups.spawn('health', z.pos.x + 1.2, z.pos.z);
    pickups.spawn('shells', z.pos.x - 1.2, z.pos.z);
    audio.bossDeath();
  }
};

player.onDamage = (amount, fromPos) => {
  hud.setHP(player.hp, player.maxHp);
  if (fromPos) {
    const dx = fromPos.x - player.pos.x, dz = fromPos.z - player.pos.z;
    const fx = -Math.sin(player.yaw), fz = -Math.cos(player.yaw);
    const rx = Math.cos(player.yaw), rz = -Math.sin(player.yaw);
    const fwdC = fx * dx + fz * dz;
    const rightC = rx * dx + rz * dz;
    hud.damageDirection(Math.atan2(rightC, fwdC) * 180 / Math.PI);
  }
  hud.damageFlash(clamp(amount / 35, 0.2, 1));
  effects.addTrauma(0.42);
  audio.playerHurt();
};
player.onDeath = () => {
  hud.hideBoss();
  hud.clearThreat();
  audio.setThreat(0, false);
  gameState = 'dead';
  platform.gameplayStop();
  mouseL = mouseR = false;
  touch.reset();
  document.exitPointerLock && document.exitPointerLock();
  audio.playerDeath();
  effects.addTrauma(1);
  setTimeout(() => {
    const acc = weapons.shotsFired > 0 ? weapons.shotsHit / weapons.shotsFired : 0;
    hud.showGameOver({ waves: wave.num, kills: stats.kills, headshots: stats.headshots, accuracy: acc });
  }, 1300);
};
player.onHeal = (hp, max) => hud.setHP(hp, max);
hud.setHP(player.hp, player.maxHp);

hud.onHeartbeat = () => audio.heartbeat();
hud.onSettings = (s) => {
  effects.shakeStrength = s.shake;
  audio.setVolume(s.vol);
};
effects.shakeStrength = hud.settings.shake;

hud.onStart = () => startGame();
hud.onResume = () => resumeGame();
hud.onRestart = () => restartGame();
hud.onMenu = () => backToMenu();
hud.setMap(initialMap.id);
// Picking a map in the menu rebuilds the city right away – a preview is visible under the overlay.
hud.onMapChange = (id) => {
  if (gameState !== 'menu') return;
  switchMap(getMap(id));
};

// ---------- input ----------
const keys = new Set();
let mouseL = false, mouseR = false;
let jumpQueued = false;
let locked = false;

window.addEventListener('keydown', (e) => {
  if (e.repeat) return;
  keys.add(e.code);
  if (gameState === 'perk') {
    if (e.code === 'Digit1' || e.code === 'Digit2' || e.code === 'Digit3') {
      hud.pickPerk(Number(e.code.slice(5)) - 1);
      e.preventDefault();
    }
    return;
  }
  if (gameState !== 'playing') return;
  // Pointer lock exit normally pauses the game; this also covers browsers that
  // refuse the lock (for example a restrictive iframe) or a lost lock event.
  if (e.code === 'Escape') { pauseGame(); return; }
  if (e.code === 'KeyR') weapons.wantReload = true;
  if (e.code === 'KeyG') grenades.throwGrenade();
  if (e.code === 'KeyF') {
    const on = weapons.toggleFlashlight();
    hud.banner(on ? 'FLASHLIGHT ON' : 'FLASHLIGHT OFF', '', 900);
  }
  if (e.code === 'Digit1') weapons.wantSwitch = 0;
  if (e.code === 'Digit2') weapons.wantSwitch = 1;
  if (e.code === 'Digit3') weapons.wantSwitch = 2;
  if (e.code === 'Space') { jumpQueued = true; e.preventDefault(); }
  if (e.code === 'KeyM') {
    const m = audio.toggleMute();
    hud.banner(m ? 'SOUND OFF' : 'SOUND ON', '', 900);
  }
});
window.addEventListener('keyup', (e) => keys.delete(e.code));

canvas.addEventListener('mousedown', (e) => {
  if (gameState !== 'playing') return;
  if (!locked) { requestLock(); return; }
  if (e.button === 0) mouseL = true;
  if (e.button === 2) mouseR = true;
  if (e.button === 1) { grenades.throwGrenade(); e.preventDefault(); }
});
window.addEventListener('mouseup', (e) => {
  if (e.button === 0) mouseL = false;
  if (e.button === 2) mouseR = false;
});
canvas.addEventListener('contextmenu', (e) => e.preventDefault());

window.addEventListener('mousemove', (e) => {
  if (!locked || gameState !== 'playing' || player.dead) return;
  applyLook(e.movementX, e.movementY, 1);
});

// The same sensitivity and ADS scaling for the mouse and finger drag.
function applyLook(dx, dy, mul = 1) {
  const base = 0.0021 * hud.settings.sens * mul;
  // sensitivity scaling while ADS (tan of the FOV ratio)
  const hip = 75 * (Math.PI / 180);
  const ads = weapons.def.adsFov * (Math.PI / 180);
  const scale = lerpNum(1, Math.tan(ads / 2) / Math.tan(hip / 2), weapons.adsAmount);
  const s = base * scale;
  player.yaw -= dx * s;
  player.pitch = clamp(player.pitch - dy * s, -1.55, 1.55);
  weapons.addSway(dx, dy);
}

window.addEventListener('wheel', (e) => {
  if (gameState !== 'playing') return;
  const dir = e.deltaY > 0 ? 1 : -1;
  weapons.wantSwitch = (weapons.cur + dir + 3) % 3;
});

function lerpNum(a, b, t) { return a + (b - a) * t; }

function requestLock() {
  // Touch controls do not lock the cursor – the lock would only trigger a pause.
  if (touch.enabled) return;
  try {
    const p = canvas.requestPointerLock();
    if (p && p.catch) p.catch(() => {});
  } catch (err) { /* older browsers */ }
}

document.addEventListener('pointerlockchange', () => {
  locked = document.pointerLockElement === canvas;
  if (!touch.enabled && !locked && gameState === 'playing') pauseGame();
});

// A backgrounded tab (mobile app switch, hidden browser) pauses the run, so the
// player does not come back to a dead character and the SDK gets gameplayStop.
document.addEventListener('visibilitychange', () => {
  if (document.hidden && gameState === 'playing') pauseGame();
});

// Rebuilds the city, barrels and shoot targets. Called only on an actual map change,
// so restarting the same map is instant.
function switchMap(def) {
  if (city.map.id === def.id) return;
  city.rebuild(def);
  applyAtmosphere(def);
  barrels.rebuild();
  weapons.refreshTargets();
  player.reset(city.spawn);
}

// Shared cleanup of an in-progress game – used by both start and returning to the menu.
function resetRun() {
  player.reset(city.spawn);
  horde.clear();
  pickups.clear();
  weapons.reset();
  barrels.reset();
  grenades.reset();
  drones.reset();
  stats.kills = 0;
  stats.headshots = 0;
  hud.setKills(0);
  hud.setHP(player.hp, player.maxHp);
}

function startGame() {
  audio.init();
  audio.setVolume(hud.settings.vol);
  audio.uiStart();
  audio.setThreat(0, false);
  switchMap(getMap(hud.mapId));
  resetRun();
  perks.reset();
  hud.hidePerks();
  hud.clearThreat();
  wave.reset();
  wave.start();
  gameState = 'playing';
  hud.showGame();
  platform.gameplayStart();
  touch.reset();
  // Fullscreen only on a real touch device; a failure is fine.
  touch.enterFullscreen();
  requestLock();
}

// Return to the menu (from pause and game over) – the map choice thus remains available
// later on too, without reloading the page.
function backToMenu() {
  if (gameState === 'menu') return;
  gameState = 'menu';
  platform.gameplayStop();
  mouseL = mouseR = false;
  touch.reset();
  if (document.exitPointerLock) document.exitPointerLock();
  hud.clearThreat();
  hud.hideBoss();
  hud.hidePerks();
  audio.setThreat(0, false);
  resetRun();
  wave.reset();
  hud.showMenu();
}

function pauseGame() {
  if (gameState !== 'playing') return;
  gameState = 'paused';
  platform.gameplayStop();
  mouseL = mouseR = false;
  touch.reset();
  hud.clearThreat();
  audio.setThreat(0, false);
  hud.showPause();
}

function resumeGame() {
  if (gameState !== 'paused') return;
  gameState = 'playing';
  platform.gameplayStart();
  hud.hidePause();
  requestLock();
}

// "Play Again" on the game over screen is the natural ad break. The overlay
// stays up (buttons disabled) until the SDK reports the ad finished or failed,
// and the audio is muted only while the ad is actually playing.
let adRestartPending = false;
function restartGame() {
  if (adRestartPending) return;
  if (gameState === 'dead' && platform.ready) {
    adRestartPending = true;
    hud.setEndBusy(true);
    const requested = platform.requestMidgameAd({
      started: () => audio.setAdMute(true),
      done: () => {
        audio.setAdMute(false);
        hud.setEndBusy(false);
        adRestartPending = false;
        startGame();
      },
    });
    if (!requested) {
      hud.setEndBusy(false);
      adRestartPending = false;
      startGame();
    }
    return;
  }
  startGame();
}

// ---------- loop ----------
const timer = new THREE.Timer();
timer.connect(document);
const eyeV = new THREE.Vector3();
// Reused inputs – the loop allocates no objects every frame.
const input = { fwd: false, back: false, left: false, right: false, sprint: false, jumpQueued: false, axisX: null, axisY: null };
const inputW = { firing: false, ads: false, movement: 0 };

// One simulation + render tick. The animation loop calls it with the real delta;
// the trailer capture calls it with a fixed delta so the recording stays smooth
// even when the GPU is slower than the target frame rate.
let simNow = performance.now() / 1000;
function tick(dt, nowReal) {
  const scale = effects.timeScaleNow(nowReal);
  const gdt = dt * scale;

  touch.update(dt);

  effects.updateShake(dt);
  city.update(dt);

  if (gameState === 'playing') {
    // The touch joystick supplies an analog direction; keys still work.
    if (touch.enabled && touch.stickActive) {
      input.axisX = touch.axisX;
      input.axisY = touch.axisY;
    } else {
      input.axisX = null;
      input.axisY = null;
    }
    input.fwd = keys.has('KeyW') || keys.has('ArrowUp');
    input.back = keys.has('KeyS') || keys.has('ArrowDown');
    input.left = keys.has('KeyA') || keys.has('ArrowLeft');
    input.right = keys.has('KeyD') || keys.has('ArrowRight');
    input.sprint = keys.has('ShiftLeft') || keys.has('ShiftRight')
      || (touch.enabled && touch.sprint);
    input.jumpQueued = jumpQueued;
    jumpQueued = false;
    // Finger drag is applied once per frame, just like mouse movement.
    if (touch.enabled && (touch.lookX || touch.lookY)) {
      if (!player.dead) applyLook(touch.lookX, touch.lookY, 1.35);
      touch.lookX = 0;
      touch.lookY = 0;
    }
    player.update(gdt, input);
    horde.update(gdt, nowReal);
    inputW.firing = mouseL || (touch.enabled && touch.firing);
    inputW.ads = mouseR || (touch.enabled && touch.ads);
    inputW.movement = clamp(Math.hypot(player.vel.x, player.vel.z) / 7, 0, 1);
    weapons.update(gdt, dt, inputW, nowReal);
    pickups.update(gdt, nowReal);
    barrels.update(gdt);
    grenades.update(gdt, nowReal);
    drones.update(gdt);
    radar.update(dt);
    wave.update(gdt);
    threatT -= dt;
    if (threatT <= 0) { threatT = 0.2; updateThreat(); }
    if (wave.boss) hud.setBossHP(wave.boss.hp, wave.boss.maxHp);

  // camera
    player.getEyePos(eyeV);
    camera.position.copy(eyeV).add(effects.shakeOffset);
    camera.rotation.set(
      player.pitch + weapons.recoilP,
      player.yaw + weapons.recoilY,
      effects.shakeRoll
    );
    // FOV for ADS + a slight widening while sprinting
    const sprintFov = 4.5 * player.sprintAmt * (1 - weapons.adsAmount);
    const targetFov = 75 + (weapons.def.adsFov - 75) * weapons.adsAmount + sprintFov;
    if (Math.abs(camera.fov - targetFov) > 0.05) {
      camera.fov = targetFov;
      camera.updateProjectionMatrix();
    }
    // crosshair spread
    const spreadDeg = (weapons.def.spreadBase + weapons.bloom) * (1 - weapons.adsAmount * 0.65)
      + inputW.movement * 1.1 * (1 - weapons.adsAmount * 0.5);
    hud.setCrosshairSpread(6 + spreadDeg * 6.5, weapons.adsAmount > 0.6);
    hud.update(dt, nowReal, camera);
  } else if (gameState === 'perk') {
    // the game is paused, only the HUD catches up – the player is choosing a perk
    hud.update(dt, nowReal, camera);
  } else if (gameState === 'menu') {
    // slow turn in place – a showcase of the city under the menu
    player.yaw += dt * 0.07;
    player.getEyePos(eyeV);
    camera.position.copy(eyeV);
    camera.rotation.set(-0.03, player.yaw, 0);
    if (camera.fov !== 75) { camera.fov = 75; camera.updateProjectionMatrix(); }
  } else if (gameState === 'dead') {
    // the camera slowly sinks to the ground
    player.getEyePos(eyeV);
    camera.position.copy(eyeV).add(effects.shakeOffset);
    camera.rotation.set(player.pitch * (1 - player.deathT) - player.deathT * 0.15,
      player.yaw, player.deathT * 0.5);
    horde.update(gdt, nowReal);
    hud.update(dt, nowReal, camera);
  }

  // the moon moves with the player (shadows stay sharp around the player)
  const px = camera.position.x, pz = camera.position.z;
  moon.position.set(px + 18, 26, pz + 12);
  moon.target.position.set(px, 0, pz);

  weather.update(dt, camera);
  effects.update(dt, camera);
  postfx.render(nowReal);
}

function loop() {
  timer.update();
  const dt = clamp(timer.getDelta(), 0, 0.1);
  tick(dt, performance.now() / 1000);
}
renderer.setAnimationLoop(loop);

// The menu is ready: loading is over (the first gameplayStart is sent when the
// player actually starts a run). This also covers the no-SDK case.
platform.loadingStop();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  postfx.setSize();
});

// ---------- debug / test hooks ----------
window.game = {
  renderer, scene, camera, player, horde, barrels, weapons, pickups, grenades, radar, drones, city, hud, effects, audio, weather, perks, postfx, touch, touchDevice, platform,
  state: () => gameState,
  wave,
  start: startGame,
  debug: {
    spawn: (type = 'walker', dist = 10) => {
      const a = rand(Math.PI * 2);
      const x = clamp(player.pos.x + Math.cos(a) * dist, -city.half, city.half);
      const z = clamp(player.pos.z + Math.sin(a) * dist, -city.half, city.half);
      return horde.spawn(type, x, z);
    },
    spawnMany: (n = 10, type = 'walker') => {
      for (let i = 0; i < n; i++) {
        const a = rand(Math.PI * 2);
        const d = rand(12, 30);
        horde.spawn(type, clamp(player.pos.x + Math.cos(a) * d, -city.half, city.half), clamp(player.pos.z + Math.sin(a) * d, -city.half, city.half));
      }
    },
    hurt: (n = 20) => player.damage(n, player.pos),
    god: () => { player.invincible = true; player.hp = player.maxHp; },
    explode: (i = 0) => barrels.explode(i),
    drone: (n = 1) => {
      for (let i = 0; i < n; i++) drones.spawn(wave.num || 1);
      return drones.count;
    },
    // Deterministic frame stepping used by the trailer capture. Pauses the real
    // animation loop so every rendered frame can be captured at the same delta.
    capture: {
      begin() { renderer.setAnimationLoop(null); simNow = performance.now() / 1000; },
      step(dt = 1 / 30) { simNow += dt; tick(dt, simNow); },
      end() { simNow = performance.now() / 1000; timer.update(); renderer.setAnimationLoop(loop); },
    },
  },
};
