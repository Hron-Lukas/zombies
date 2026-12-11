// Mrtvé město – hlavní modul: boot, smyčka, vlny, input, pointer lock, stav hry.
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
import { clamp, rand, pick, pointBlocked } from './utils.js';

const canvas = document.getElementById('game-canvas');
// Telefon/tablet: menší obrazovka i GPU, takže mírně ustoupíme v kvalitě.
// Stejná detekce rozhoduje i o zapnutí dotykového ovládání.
const touchDevice = isTouchDevice();

// Když prohlížeč WebGL nespustí, nesmí zůstat jen černé plátno bez vysvětlení.
function fatalError(text) {
  const el = document.createElement('div');
  el.className = 'overlay';
  el.innerHTML = '<div class="menuCard"><h2>CHYBA</h2><p class="tagline"></p></div>';
  el.querySelector('.tagline').textContent = text;
  document.body.appendChild(el);
}

// ---------- renderer / scéna ----------
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: !touchDevice, powerPreference: 'high-performance' });
} catch (err) {
  fatalError('Prohlížeč nedokázal spustit WebGL. Zkus jiný prohlížeč nebo zapni hardwarovou akceleraci.');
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

// Procedurální environment mapa (IBL): noční obloha s teplým nádechem města
// na horizontu. Dává realistické odlesky mokrému asfaltu, autům i zbraním,
// aniž by scéna potřebovala HDRI soubor.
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

  // měsíc – slabý chladný záblesk nad horizontem
  const moonG = x.createRadialGradient(W * 0.68, H * 0.2, 2, W * 0.68, H * 0.2, 46);
  moonG.addColorStop(0, 'rgba(210, 224, 255, 0.85)');
  moonG.addColorStop(0.22, 'rgba(150, 175, 220, 0.32)');
  moonG.addColorStop(1, 'rgba(80, 110, 160, 0)');
  x.fillStyle = moonG;
  x.fillRect(0, 0, W, H);

  // teplé světelné kopule města podél horizontu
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
// Jen jemný nádech – noc má zůstat tmavá, odlesky nesmí přebít světla.
scene.environmentIntensity = 0.34;

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.08, 300);
camera.rotation.order = 'YXZ';
scene.add(camera);

// Globální jas noční scény (1 = původní, vyšší = světlejší hra).
const LIGHT_GAIN = 1.4;

// ---------- světla ----------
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

// Chladné protisvětlo z opačné strany – obrysy budov a zombíků se odlepí od tmy.
const fill = new THREE.DirectionalLight(0x3c5a86, 0.6);
fill.position.set(-22, 14, -18);
scene.add(fill);

// Atmosféra mapy: mlha, obloha, měsíc a protisvětlo. Jednotlivé mapy se tak
// liší nejen půdorysem, ale i barvou a hustotou noci.
function applyAtmosphere(def) {
  const a = def.ambience;
  scene.background.set(a.background);
  scene.fog.color.set(a.fog);
  scene.fog.density = a.fogDensity;
  scene.environmentIntensity = a.envIntensity * Math.min(LIGHT_GAIN, 1.8);
  hemi.color.set(a.hemiSky);
  hemi.groundColor.set(a.hemiGround);
  // Jasnější noc: jednotný zisk pro všechna světla mapy. Drží vzájemné poměry
  // i charakter map, jen zvedne expozici scény, aby se dalo hrát bez svítilny.
  hemi.intensity = a.hemi * LIGHT_GAIN;
  moon.color.set(a.moonColor);
  moon.intensity = a.moon * LIGHT_GAIN;
  fill.color.set(a.fillColor);
  fill.intensity = a.fill * LIGHT_GAIN;
  if (weather && weather.setBases) weather.setBases(scene.background, scene.fog.color);
}

// Filmový post-processing (HDR scéna -> ACES + grading + viněta + zrno).
const postfx = new PostFX(renderer, scene, camera, {
  samples: touchDevice ? 0 : 2,
  grain: touchDevice ? 0 : undefined,
});

// ---------- systémy ----------
const audio = new AudioSys();
// Uložená volba mapy platí hned při startu, aby se město nestavělo dvakrát.
const initialMap = getMap(localStorage.getItem('mm_map') || DEFAULT_MAP);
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

// Dotykové ovládání se na počítači vůbec nepřipojí (display: none + žádné
// listenery). Akce jen předává stávajícím systémům, takže logika zbraní,
// granátů i svítilny zůstává jediná.
const touch = new TouchControls({
  onPause: () => pauseGame(),
  onReload: () => { weapons.wantReload = true; },
  onGrenade: () => grenades.throwGrenade(),
  onFlashlight: () => {
    const on = weapons.toggleFlashlight();
    hud.banner(on ? 'SVÍTILNA ZAPNUTA' : 'SVÍTILNA VYPNUTA', '', 900);
    return on;
  },
  onJump: () => { jumpQueued = true; },
  onSwitch: () => { weapons.wantSwitch = (weapons.cur + 1) % 3; },
  getFlashlight: () => weapons.flashlightOn,
});

// ---------- stav hry ----------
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
        // obtížnost násobí postupné škálování vln, normal zůstává baseline
        horde.hpScale = Math.min(1 + (this.num - 1) * 0.06, 1.8) * D.hp;
        horde.dmgScale = Math.min(1 + this.num * 0.02, 1.5) * D.dmg;
        horde.speedScale = Math.min(1 + this.num * 0.02, 1.25) * D.speed;
        hud.setWave(this.num);
        const subs = [
          'Slyšíš je, jak se blíží…',
          'Cítí tvoji krev.',
          'Z ulic se ozývá šklevení.',
          'Nikdy nekončí.',
          'Město je mrtvé. Ty nejsi.',
        ];
        const droneCount = D.drones
          ? Math.min(D.drones + Math.floor((this.num - 1) / 3), 3) : 0;
        hud.banner('VLNA ' + this.num,
          (bossWave ? 'ŘEZNÍK SE PROBOJUJE TROSKAMI' : subs[Math.min(this.num - 1, subs.length - 1)])
          + (droneCount ? ' Pozor na drony!' : ''));
        audio.waveHorn();
        for (let i = 0; i < droneCount; i++) drones.spawn(this.num);
        if (bossWave) {
          const pos = findSpawnPos() || {
            x: clamp(player.pos.x + 32, -city.half, city.half),
            z: clamp(player.pos.z + 32, -city.half, city.half),
          };
          this.boss = horde.spawn('boss', pos.x, pos.z);
          if (this.boss) {
            hud.showBoss('ŘEZNÍK', this.boss.hp, this.boss.maxHp);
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
      // Drony drží vlnu otevřenou, dokud nespadnou – jinak by banner
      // „VLNA VYČIŠTĚNA“ mohl přijít uprostřed náletu.
      if (horde.alive === 0 && drones.count === 0) {
        this.phase = 'intermission';
        this.interT = 7;
        hud.banner('VLNA VYČIŠTĚNA', 'Nabij se. Další přichází.');
        player.heal(15 * getDiff(hud.diffId).heal);
        grenades.add(1);
        audio.waveClear();
        if (this.onCleared) this.onCleared();
      }
    }
  },
};

// Mezi vlnami se hra zastaví a nabídne tři vylepšení. Vytáhneme kurzor,
// aby šla karta vybrat myší; svět zůstane stát, dokud hráč nevolí.
wave.onCleared = () => {
  if (gameState !== 'playing') return;
  gameState = 'perk';
  mouseL = mouseR = false;
  touch.reset();
  hud.clearThreat();
  audio.setThreat(0, false);
  if (document.exitPointerLock) document.exitPointerLock();
  const choices = perks.offer(3);
  if (!choices.length) {
    gameState = 'playing';
    return;
  }
  hud.showPerks(choices, (id) => {
    perks.take(id);
    hud.hidePerks();
    if (gameState !== 'perk') return;
    // Volba už byla oddech – další vlnu nenaťahuj zbytečně dlouhým čekáním.
    wave.interT = Math.min(wave.interT, 3);
    gameState = 'playing';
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
  // fallback: kruh kolem hráče
  const a = rand(Math.PI * 2);
  return { x: clamp(P.x + Math.cos(a) * 30, -half, half), z: clamp(P.z + Math.sin(a) * 30, -half, half) };
}

// Adaptivní hudba: čím blíž je nejbližší živý zombík, tím víc basového dronu.
// Boss přidá druhou vrstvu. Počítá se jen 5x za sekundu, ne každý snímek.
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
  // Značky jen pro zombíky mimo výhled – do stran, odkud přicházejí.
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

// ---------- callbacky ----------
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
    hud.banner('ŘEZNÍK PORAŽEN', 'Město na chvíli ztichlo.');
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
hud.onRestart = () => startGame();
hud.onMenu = () => backToMenu();
hud.setMap(initialMap.id);
// Výběr mapy v menu město rovnou přestaví – pod overlayem je vidět náhled.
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
  if (e.code === 'KeyR') weapons.wantReload = true;
  if (e.code === 'KeyG') grenades.throwGrenade();
  if (e.code === 'KeyF') {
    const on = weapons.toggleFlashlight();
    hud.banner(on ? 'SVÍTILNA ZAPNUTA' : 'SVÍTILNA VYPNUTA', '', 900);
  }
  if (e.code === 'Digit1') weapons.wantSwitch = 0;
  if (e.code === 'Digit2') weapons.wantSwitch = 1;
  if (e.code === 'Digit3') weapons.wantSwitch = 2;
  if (e.code === 'Space') { jumpQueued = true; e.preventDefault(); }
  if (e.code === 'KeyM') {
    const m = audio.toggleMute();
    hud.banner(m ? 'ZVUK VYPNUT' : 'ZVUK ZAPNUT', '', 900);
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

// Stejná citlivost i škálování při ADS pro myš a tažení prstem.
function applyLook(dx, dy, mul = 1) {
  const base = 0.0021 * hud.settings.sens * mul;
  // škálování citlivosti při ADS (tan poměru FOV)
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
  // Dotykové ovládání kurzor nezamyká – zámek by jen vyvolal pauzu.
  if (touch.enabled) return;
  try {
    const p = canvas.requestPointerLock();
    if (p && p.catch) p.catch(() => {});
  } catch (err) { /* starší prohlížeče */ }
}

document.addEventListener('pointerlockchange', () => {
  locked = document.pointerLockElement === canvas;
  if (!touch.enabled && !locked && gameState === 'playing') pauseGame();
});

// Přestaví město, barely i cíle střelby. Volá se jen při skutečné změně mapy,
// takže restart stejné mapy je okamžitý.
function switchMap(def) {
  if (city.map.id === def.id) return;
  city.rebuild(def);
  applyAtmosphere(def);
  barrels.rebuild();
  weapons.refreshTargets();
  player.reset(city.spawn);
}

// Společné vyčištění rozehrané hry – používá start i návrat do menu.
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
  touch.reset();
  // Celoobrazovkový režim jen na skutečném dotyku; selhání nevadí.
  touch.enterFullscreen();
  requestLock();
}

// Návrat do menu (z pauzy i z game over) – výběr mapy tak zůstává dostupný
// i později, bez načítání stránky.
function backToMenu() {
  if (gameState === 'menu') return;
  gameState = 'menu';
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
  mouseL = mouseR = false;
  touch.reset();
  hud.clearThreat();
  audio.setThreat(0, false);
  hud.showPause();
}

function resumeGame() {
  if (gameState !== 'paused') return;
  gameState = 'playing';
  hud.hidePause();
  requestLock();
}

// ---------- smyčka ----------
const timer = new THREE.Timer();
timer.connect(document);
const eyeV = new THREE.Vector3();
// Znovupoužívané vstupy – smyčka nealokuje objekty každý frame.
const input = { fwd: false, back: false, left: false, right: false, sprint: false, jumpQueued: false, axisX: null, axisY: null };
const inputW = { firing: false, ads: false, movement: 0 };

renderer.setAnimationLoop(() => {
  timer.update();
  const dt = clamp(timer.getDelta(), 0, 0.1);
  const nowReal = performance.now() / 1000;
  const scale = effects.timeScaleNow(nowReal);
  const gdt = dt * scale;

  touch.update(dt);

  effects.updateShake(dt);
  city.update(dt);

  if (gameState === 'playing') {
    // Dotykový joystick dodává analogový směr; klávesy fungují dál.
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
    // Tažení prstem se aplikuje jednou za snímek, stejně jako pohyb myši.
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

    // kamera
    player.getEyePos(eyeV);
    camera.position.copy(eyeV).add(effects.shakeOffset);
    camera.rotation.set(
      player.pitch + weapons.recoilP,
      player.yaw + weapons.recoilY,
      effects.shakeRoll
    );
    // FOV pro ADS + jemné rozšíření při sprintu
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
    // hra stojí, jen HUD dobíhá – hráč vybírá vylepšení
    hud.update(dt, nowReal, camera);
  } else if (gameState === 'menu') {
    // pomalá otočka na místě – ukázka města pod menu
    player.yaw += dt * 0.07;
    player.getEyePos(eyeV);
    camera.position.copy(eyeV);
    camera.rotation.set(-0.03, player.yaw, 0);
    if (camera.fov !== 75) { camera.fov = 75; camera.updateProjectionMatrix(); }
  } else if (gameState === 'dead') {
    // kamera pomalu klesá k zemi
    player.getEyePos(eyeV);
    camera.position.copy(eyeV).add(effects.shakeOffset);
    camera.rotation.set(player.pitch * (1 - player.deathT) - player.deathT * 0.15,
      player.yaw, player.deathT * 0.5);
    horde.update(gdt, nowReal);
    hud.update(dt, nowReal, camera);
  }

  // měsíc se posouvá s hráčem (stíny zůstávají ostré kolem hráče)
  const px = camera.position.x, pz = camera.position.z;
  moon.position.set(px + 18, 26, pz + 12);
  moon.target.position.set(px, 0, pz);

  weather.update(dt, camera);
  effects.update(dt, camera);
  postfx.render(nowReal);
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  postfx.setSize();
});

// ---------- debug / test hooky ----------
window.game = {
  renderer, scene, camera, player, horde, barrels, weapons, pickups, grenades, radar, drones, city, hud, effects, audio, weather, perks, postfx, touch, touchDevice,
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
  },
};
