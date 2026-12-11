// Procedural abandoned city: ground (texture), buildings with windows, cars, barriers, lamps.
// Static geometry is merged into a few meshes => few draw calls.
// The map is described as data (MAPS); buildCity can rebuild the world at runtime
// (city.rebuild), so picking a map in the menu does not change the identity of the city object
// and all systems (player, horde, weapons) keep valid references.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { rand, randInt, pick } from './utils.js';

const WORLD = 240;      // ground size
const HALF = 100;       // playable area boundary (street centers at ±100)
const TEX_TILE = 12;    // one window texture repeat = 12 m

// ---------- map definitions ----------
// Each map changes only the generator parameters and atmosphere – the gameplay systems
// (horde, weapons, barrels) are the same, so nothing new has to be learned.

export const MAPS = [
  {
    id: 'centrum',
    name: 'DEAD CENTER',
    desc: 'Tall buildings and harsh shadows. Little cover.',
    meta: 'DENSE BLOCKS',
    swatch: '#8fa0bd',
    grid: 5,
    rubbleChance: 0.12,
    heightMul: 1,
    layouts: ['tower', 'slabs', 'lshape', 'small', 'tower'],
    cars: 22,
    barriers: 10,
    debris: 90,
    barrels: 30,
    facades: ['#3d3e42', '#463a2e', '#33363c', '#443c30', '#3a3b3d'],
    facadeLit: 0.13,
    ground: {
      asphalt: '#141518',
      sidewalk: 'rgba(64,64,68,0.9)',
      line: 'rgba(190,170,90,0.4)',
      crosswalk: 'rgba(220,215,200,0.16)',
    },
    ambience: {
      background: 0x070a10, fog: 0x070a10, fogDensity: 0.011, envIntensity: 0.34,
      hemiSky: 0x4f6583, hemiGround: 0x1f1b16, hemi: 0.95,
      moonColor: 0xb8c8e8, moon: 2.05,
      fillColor: 0x3c5a86, fill: 0.6,
    },
    lamp: { color: 0xffc984, intensity: 40, distance: 26, max: 7, chance: 0.55, head: '#3a3428' },
  },
  {
    id: 'predmesti',
    name: 'BURNT SUBURBS',
    desc: 'Low houses, wide streets and piles of rubble.',
    meta: 'WIDE STREETS',
    swatch: '#c2804a',
    grid: 4,
    rubbleChance: 0.3,
    heightMul: 0.58,
    layouts: ['small', 'slabs', 'lshape', 'small'],
    cars: 28,
    barriers: 8,
    debris: 120,
    barrels: 26,
    facades: ['#4a3a2e', '#553c2c', '#3f3229', '#5a4433', '#45392f'],
    facadeLit: 0.18,
    ground: {
      asphalt: '#191512',
      sidewalk: 'rgba(69,64,58,0.9)',
      line: 'rgba(190,150,80,0.35)',
      crosswalk: 'rgba(220,200,180,0.14)',
    },
    ambience: {
      background: 0x0d0906, fog: 0x140d07, fogDensity: 0.017, envIntensity: 0.28,
      hemiSky: 0x6b5240, hemiGround: 0x241a12, hemi: 0.9,
      moonColor: 0xd9a877, moon: 1.6,
      fillColor: 0x6b4a3a, fill: 0.5,
    },
    lamp: { color: 0xffa14e, intensity: 34, distance: 22, max: 6, chance: 0.5, head: '#443528' },
  },
  {
    id: 'sever',
    name: 'INDUSTRIAL NORTH',
    desc: 'Tight alleys, concrete and extra barrels.',
    meta: 'TIGHT ALLEYS',
    swatch: '#5f8f83',
    grid: 6,
    rubbleChance: 0.07,
    heightMul: 0.8,
    layouts: ['slabs', 'small', 'tower', 'slabs', 'small'],
    cars: 14,
    barriers: 16,
    debris: 70,
    barrels: 40,
    facades: ['#343b39', '#3d423c', '#2f3836', '#46423a', '#343a36'],
    facadeLit: 0.08,
    ground: {
      asphalt: '#101413',
      sidewalk: 'rgba(56,63,60,0.9)',
      line: 'rgba(170,190,140,0.3)',
      crosswalk: 'rgba(200,220,200,0.13)',
    },
    ambience: {
      background: 0x050a0a, fog: 0x07100f, fogDensity: 0.014, envIntensity: 0.3,
      hemiSky: 0x3f5a58, hemiGround: 0x161b17, hemi: 0.85,
      moonColor: 0x9fd8d0, moon: 1.9,
      fillColor: 0x2c5c5c, fill: 0.55,
    },
    lamp: { color: 0xbfe8d8, intensity: 30, distance: 20, max: 8, chance: 0.45, head: '#2c3a35' },
  },
];

export const DEFAULT_MAP = 'centrum';

export function getMap(id) {
  return MAPS.find((m) => m.id === id) || MAPS[0];
}

// ---------- grid layout ----------

function makeLayout(def) {
  const grid = def.grid;
  const cell = (HALF * 2) / grid;
  const block = cell * 0.65;
  const centers = [];
  for (let i = 0; i < grid; i++) {
    for (let j = 0; j < grid; j++) {
      centers.push([(i - (grid - 1) / 2) * cell, (j - (grid - 1) / 2) * cell]);
    }
  }
  const streets = [];
  for (let k = 0; k <= grid; k++) streets.push(-HALF + k * cell);
  // Start at an intersection a little off center – always clean asphalt.
  const si = Math.max(1, Math.min(grid - 1, Math.round(grid * 0.6)));
  const spawn = { x: streets[si], z: streets[si], yaw: def.spawnYaw ?? Math.PI * 0.75 };
  return { grid, cell, block, centers, streets, spawn };
}

  // ---------- textures ----------

// Facade: 4x4 windows per tile (12 m => a window every 3 m). Returns { map, emissive }.
function makeFacade(palette, litChance = 0.13) {
  const S = 512, cell = 128;
  const cv = document.createElement('canvas');
  cv.width = cv.height = S;
  const cx = cv.getContext('2d');
  const ev = document.createElement('canvas');
  ev.width = ev.height = S;
  const ex = ev.getContext('2d');
  ex.fillStyle = '#000';
  ex.fillRect(0, 0, S, S);

  cx.fillStyle = palette;
  cx.fillRect(0, 0, S, S);
  // wall noise
  for (let i = 0; i < 1400; i++) {
    cx.fillStyle = 'rgba(0,0,0,' + rand(0.03, 0.14).toFixed(2) + ')';
    cx.fillRect(rand(S), rand(S), rand(1, 4), rand(1, 4));
  }
  // horizontal floor lines
  cx.fillStyle = 'rgba(0,0,0,0.22)';
  for (let r = 0; r < 4; r++) cx.fillRect(0, r * cell + cell - 3, S, 3);

  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const x = c * cell + 28, y = r * cell + 22, w = cell - 56, h = cell - 50;
      // frame
      cx.fillStyle = '#0b0c0e';
      cx.fillRect(x - 4, y - 4, w + 8, h + 8);
      const lit = Math.random() < litChance;
      const board = !lit && Math.random() < 0.12;
      if (lit) {
        const g = cx.createLinearGradient(x, y, x, y + h);
        g.addColorStop(0, '#ffc978');
        g.addColorStop(1, '#8a4a16');
        cx.fillStyle = g;
        cx.fillRect(x, y, w, h);
        ex.fillStyle = '#ffb85c';
        ex.fillRect(x, y, w, h);
        ex.fillStyle = 'rgba(255,220,150,0.9)';
        ex.fillRect(x, y, w, h * 0.45);
      } else {
        cx.fillStyle = '#0a0d12';
        cx.fillRect(x, y, w, h);
        cx.fillStyle = 'rgba(70,90,110,0.25)';
        cx.fillRect(x, y, w * 0.35, h);
      }
      if (board) {
        cx.fillStyle = '#4a3826';
        cx.save();
        cx.translate(x + w / 2, y + h / 2);
        cx.rotate(0.06 * (Math.random() - 0.5));
        cx.fillRect(-w / 2 - 6, -h / 4, w + 12, 10);
        cx.rotate(-0.35);
        cx.fillRect(-w / 2 - 6, -h / 4 + 14, w + 12, 10);
        cx.restore();
      }
      // cornice
      cx.fillStyle = 'rgba(0,0,0,0.3)';
      cx.fillRect(x - 6, y + h + 4, w + 12, 4);
    }
  }
  const map = new THREE.CanvasTexture(cv);
  const em = new THREE.CanvasTexture(ev);
  for (const t of [map, em]) {
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 4;
  }
  return { map, em };
}

// Ground: asphalt, sidewalks, lines, crossings, stains, cracks.
function makeGroundTexture(def, layout) {
  const S = 2048;
  const cv = document.createElement('canvas');
  cv.width = cv.height = S;
  const x = cv.getContext('2d');
  const w2p = (v) => ((v + WORLD / 2) / WORLD) * S;
  const m2p = (m) => (m / WORLD) * S;
  const g = def.ground;

  x.fillStyle = g.asphalt;
  x.fillRect(0, 0, S, S);
  // asphalt noise
  for (let i = 0; i < 26000; i++) {
    x.fillStyle = Math.random() < 0.5 ? 'rgba(255,255,255,0.022)' : 'rgba(0,0,0,0.05)';
    x.fillRect(rand(S), rand(S), rand(1, 3), rand(1, 3));
  }
  // sidewalks around the blocks
  for (const [bx, bz] of layout.centers) {
    const px = w2p(bx - layout.block / 2), py = w2p(bz - layout.block / 2), s = m2p(layout.block);
    x.fillStyle = g.sidewalk;
    x.fillRect(px, py, s, s);
    x.fillStyle = 'rgba(0,0,0,0.18)';
    x.fillRect(px, py, s, 3); x.fillRect(px, py, 3, s);
    // joints
    x.strokeStyle = 'rgba(0,0,0,0.25)';
    x.lineWidth = 1;
    for (let k = 1; k < 6; k++) {
      x.beginPath(); x.moveTo(px + (s / 6) * k, py); x.lineTo(px + (s / 6) * k, py + s); x.stroke();
      x.beginPath(); x.moveTo(px, py + (s / 6) * k); x.lineTo(px + s, py + (s / 6) * k); x.stroke();
    }
  }
  // dashed street center lines
  for (const s of layout.streets) {
    const c = w2p(s);
    x.fillStyle = g.line;
    for (let v = -HALF; v < HALF; v += 7) {
      x.fillRect(c - m2p(0.18), w2p(v), m2p(0.36), m2p(3.4));
      x.fillRect(w2p(v), c - m2p(0.18), m2p(3.4), m2p(0.36));
    }
  }
  // crossings at intersections
  for (const sx of layout.streets) for (const sz of layout.streets) {
    if (Math.random() < 0.45) continue;
    const cxp = w2p(sx), czp = w2p(sz);
    x.fillStyle = g.crosswalk;
    for (let k = -3; k <= 3; k++) {
      x.fillRect(cxp + m2p(k * 1.1), czp - m2p(9), m2p(0.55), m2p(3.4));
      x.fillRect(cxp + m2p(k * 1.1), czp + m2p(5.6), m2p(0.55), m2p(3.4));
      x.fillRect(cxp - m2p(9), czp + m2p(k * 1.1), m2p(3.4), m2p(0.55));
      x.fillRect(cxp + m2p(5.6), czp + m2p(k * 1.1), m2p(3.4), m2p(0.55));
    }
  }
  // oil stains and cracks
  for (let i = 0; i < 130; i++) {
    const px = rand(S), py = rand(S), r = rand(8, 46);
    x.fillStyle = 'rgba(0,0,0,' + rand(0.08, 0.2).toFixed(2) + ')';
    x.beginPath(); x.ellipse(px, py, r, r * rand(0.5, 1), rand(6.28), 0, 6.28); x.fill();
  }
  x.strokeStyle = 'rgba(0,0,0,0.28)';
  for (let i = 0; i < 60; i++) {
    x.lineWidth = rand(1, 2);
    let px = rand(S), py = rand(S);
    x.beginPath(); x.moveTo(px, py);
    for (let k = 0; k < 6; k++) { px += rand(-60, 60); py += rand(-60, 60); x.lineTo(px, py); }
    x.stroke();
  }
  // edge darkening (toward the play boundary)
  const vg = x.createRadialGradient(S / 2, S / 2, S * 0.32, S / 2, S / 2, S * 0.52);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.55)');
  x.fillStyle = vg;
  x.fillRect(0, 0, S, S);

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// ---------- geometry assembly helpers ----------

function scaleBoxUVs(geo, w, h, d, tile) {
  const uv = geo.attributes.uv;
  // wall order: +x,-x,+y,-y,+z,-z, 4 vertices each
  const scales = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) {
    const [su, sv] = scales[f];
    for (let v = 0; v < 4; v++) {
      const i = f * 4 + v;
      uv.setXY(i, uv.getX(i) * (su / tile), uv.getY(i) * (sv / tile));
    }
  }
}

function coloredBox(w, h, d, x, y, z, color, rotY = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rotY) g.rotateY(rotY);
  g.translate(x, y, z);
  const n = g.attributes.position.count;
  const cols = new Float32Array(n * 3);
  const c = new THREE.Color(color);
  for (let i = 0; i < n; i++) { cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  return g;
}

// ---------- building one map ----------

function buildWorld(scene, def) {
  const layout = makeLayout(def);
  const { block, cell, streets, centers, spawn } = layout;
  const colliders = [];
  const group = new THREE.Group();
  const hitMeshes = [];
  const lampLights = [];
  const nearSpawn = (x, z, r) => Math.hypot(x - spawn.x, z - spawn.z) < r;

  // ground – wet asphalt: lower roughness + bump from the texture so the reflections
  // of the moon and lamps break on joints and crossings.
  const groundTex = makeGroundTexture(def, layout);
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(WORLD, WORLD),
    new THREE.MeshStandardMaterial({
      map: groundTex,
      bumpMap: groundTex,
      bumpScale: 0.05,
      roughness: 0.6,
      metalness: 0.08,
      envMapIntensity: 0.85,
    })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  group.add(ground);
  hitMeshes.push(ground);

  // buildings – facade materials per map, merged by material
  const facades = def.facades.map((wall) => makeFacade(wall, def.facadeLit));
  const buckets = facades.map(() => []);
  const props = [];

  for (const [bx, bz] of centers) {
    const rubbleLot = Math.random() < def.rubbleChance;
    if (rubbleLot) {
      // rubble lot: piles of debris, no building (into props, not textured buckets)
      for (let k = 0; k < randInt(4, 7); k++) {
        const sz = rand(0.6, 2.0);
        props.push(coloredBox(sz, sz * rand(0.5, 0.9), sz * rand(0.7, 1.3),
          bx + rand(-block * 0.34, block * 0.34), sz * 0.3, bz + rand(-block * 0.34, block * 0.34),
          pick(['#3c3d40', '#46423a', '#323438'])));
      }
      continue;
    }
    const layoutName = pick(def.layouts);
    const put = (cx, cz, w, d, hMin, hMax) => {
      const hRaw = rand(hMin, hMax) * def.heightMul;
      const h = Math.max(3, 3 * Math.round(hRaw / 3));
      const geo = new THREE.BoxGeometry(w, h, d);
      scaleBoxUVs(geo, w, h, d, TEX_TILE);
      geo.translate(cx, h / 2, cz);
      buckets[randInt(0, buckets.length - 1)].push(geo);
      colliders.push({ minX: cx - w / 2, maxX: cx + w / 2, minZ: cz - d / 2, maxZ: cz + d / 2 });
    };
    if (layoutName === 'tower') {
      put(bx, bz, rand(0.62, 0.85) * block, rand(0.62, 0.85) * block, 18, 33);
    } else if (layoutName === 'slabs') {
      const vert = Math.random() < 0.5;
      for (const off of [-0.25 * block, 0.25 * block]) {
        if (vert) {
          put(bx + off, bz, rand(0.35, 0.45) * block, rand(0.7, 0.89) * block, 9, 21);
        } else {
          put(bx, bz + off, rand(0.7, 0.89) * block, rand(0.35, 0.45) * block, 9, 21);
        }
      }
    } else if (layoutName === 'lshape') {
      put(bx - 0.19 * block, bz, rand(0.42, 0.5) * block, rand(0.77, 0.92) * block, 9, 18);
      put(bx + 0.27 * block, bz - 0.27 * block, rand(0.3, 0.42) * block, rand(0.38, 0.46) * block, 6, 14);
    } else {
      const n = randInt(2, 3);
      for (let k = 0; k < n; k++) {
        put(bx + rand(-0.3, 0.3) * block, bz + rand(-0.3, 0.3) * block,
          rand(0.27, 0.46) * block, rand(0.27, 0.46) * block, 6, 13);
      }
    }
  }

  for (let i = 0; i < buckets.length; i++) {
    if (!buckets[i].length) continue;
    const merged = mergeGeometries(buckets[i], false);
    buckets[i].forEach((g) => g.dispose());
    const mat = new THREE.MeshStandardMaterial({
      map: facades[i].map,
      bumpMap: facades[i].map,
      bumpScale: 0.035,
      emissiveMap: facades[i].em,
      emissive: 0xffffff,
      emissiveIntensity: 0.75,
      roughness: 0.9,
      metalness: 0,
      envMapIntensity: 0.45,
    });
    const mesh = new THREE.Mesh(merged, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    hitMeshes.push(mesh);
  }

  // street props: cars, barriers, lamps, debris – all into one vertex-colored mesh
  const carColors = ['#5a3a30', '#4a4a52', '#54503c', '#3c4a44', '#5a2f2f', '#3e4450', '#565060'];

  const addCar = (x, z, alongX) => {
    const rot = (alongX ? 0 : Math.PI / 2) + rand(-0.09, 0.09);
    const body = pick(carColors);
    props.push(coloredBox(4.4, 1.0, 1.9, x, 0.62, z, body, rot));
    props.push(coloredBox(2.3, 0.75, 1.72, x, 1.42, z, '#10141a', rot));
    props.push(coloredBox(4.5, 0.22, 2.0, x, 0.16, z, '#15161a', rot));
    for (const [wx, wz] of [[-1.4, 0.95], [1.4, 0.95], [-1.4, -0.95], [1.4, -0.95]]) {
      const c = Math.cos(rot), s = Math.sin(rot);
      props.push(coloredBox(0.62, 0.62, 0.3, x + wx * c - wz * s, 0.31, z + wx * s + wz * c, '#0c0d10', rot));
    }
    // approximate collision AABB (slight rotation ignored, box enlarged)
    const hx = alongX ? 2.6 : 1.5, hz = alongX ? 1.5 : 2.6;
    colliders.push({ minX: x - hx, maxX: x + hx, minZ: z - hz, maxZ: z + hz });
  };

  // cars along the streets
  for (let k = 0; k < def.cars; k++) {
    const s = pick(streets);
    const along = Math.random() < 0.5 ? 'h' : 'v';
    const lane = pick([-3.4, 3.4]);
    const t = rand(-HALF + 12, HALF - 12);
    const x = along === 'h' ? t : s + lane;
    const z = along === 'h' ? s + lane : t;
    if (Math.abs(x) > HALF - 4 || Math.abs(z) > HALF - 4) continue;
    if (nearSpawn(x, z, 10)) continue;
    addCar(x, z, along === 'h');
  }
  // wrecks in the rubble lots
  for (const [bx, bz] of centers) {
    if (Math.random() < 0.35) {
      const x = bx + rand(-0.23, 0.23) * block, z = bz + rand(-0.23, 0.23) * block;
      if (!nearSpawn(x, z, 10)) addCar(x, z, Math.random() < 0.5);
    }
  }

  // concrete barriers at intersections
  const barrierOff = Math.min(6, cell * 0.15);
  for (let k = 0; k < def.barriers; k++) {
    const sx = pick(streets), sz = pick(streets);
    const n = randInt(2, 4);
    const horiz = Math.random() < 0.5;
    for (let i = 0; i < n; i++) {
      const x = horiz ? sx + (i - n / 2) * 2.15 : sx + pick([-barrierOff, barrierOff]);
      const z = horiz ? sz + pick([-barrierOff, barrierOff]) : sz + (i - n / 2) * 2.15;
      if (Math.abs(x) > HALF || Math.abs(z) > HALF) continue;
      if (nearSpawn(x, z, 9)) continue;
      props.push(coloredBox(2.0, 0.85, 0.5, x, 0.42, z, '#54565a', horiz ? 0 : Math.PI / 2));
      colliders.push({
        minX: x - (horiz ? 1.05 : 0.35), maxX: x + (horiz ? 1.05 : 0.35),
        minZ: z - (horiz ? 0.35 : 1.05), maxZ: z + (horiz ? 0.35 : 1.05),
      });
    }
  }

  // street lamps
  const lampOff = Math.min(6.4, cell * 0.16);
  const lampSpots = [];
  for (const sx of streets) for (const sz of streets) {
    if (Math.random() < def.lamp.chance) continue;
    const ox = pick([-lampOff, lampOff]), oz = pick([-lampOff, lampOff]);
    const x = sx + ox, z = sz + oz;
    if (Math.abs(x) > HALF || Math.abs(z) > HALF) continue;
    props.push(coloredBox(0.16, 5.2, 0.16, x, 2.6, z, '#24262a'));
    props.push(coloredBox(1.4, 0.1, 0.12, x - Math.sign(ox) * 0.7, 5.15, z, '#24262a'));
    props.push(coloredBox(0.5, 0.16, 0.28, x - Math.sign(ox) * 1.3, 5.05, z, def.lamp.head));
    lampSpots.push([x - Math.sign(ox) * 1.3, z]);
  }

  // small debris everywhere
  for (let k = 0; k < def.debris; k++) {
    const s = rand(0.14, 0.55);
    const x = rand(-HALF + 5, HALF - 5), z = rand(-HALF + 5, HALF - 5);
    if (nearSpawn(x, z, 3)) continue;
    props.push(coloredBox(s, s * 0.7, s * rand(0.6, 1.4), x, s * 0.3, z,
      pick(['#34352f', '#3e3a32', '#2c2d30', '#453f35'])));
  }

  // map boundary – debris berms
  const B = HALF + 12;
  for (const [x, z, w, d] of [
    [0, B + 2, WORLD + 10, 4], [0, -B - 2, WORLD + 10, 4],
    [B + 2, 0, 4, WORLD + 10], [-B - 2, 0, 4, WORLD + 10],
  ]) {
    props.push(coloredBox(w, rand(2.5, 3.4), d, x, 1.4, z, '#2c2d31'));
    colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });
  }

  const propsMesh = new THREE.Mesh(
    mergeGeometries(props, false),
    new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.8, metalness: 0.2, envMapIntensity: 0.55,
    })
  );
  props.forEach((g) => g.dispose());
  propsMesh.castShadow = true;
  propsMesh.receiveShadow = true;
  group.add(propsMesh);
  hitMeshes.push(propsMesh);

  // lamp lights (limited count, flickering)
  const chosen = lampSpots.sort(() => Math.random() - 0.5).slice(0, def.lamp.max);
  for (const [x, z] of chosen) {
    const L = new THREE.PointLight(def.lamp.color, def.lamp.intensity, def.lamp.distance, 2);
    L.position.set(x, 4.95, z);
    L.userData.base = def.lamp.intensity;
    L.userData.off = 0;
    L.userData.t = rand(10);
    lampLights.push(L);
  }

  return { group, colliders, hitMeshes, lampLights, layout };
}

// Frees the old map's geometries, materials and textures – switching maps must not
// leave a 2k ground texture and five facades in memory per switch.
function disposeObject(obj) {
  const textures = new Set();
  obj.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    const mats = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
    for (const m of mats) {
      for (const key of ['map', 'bumpMap', 'emissiveMap', 'roughnessMap']) {
        if (m[key]) textures.add(m[key]);
      }
      m.dispose();
    }
  });
  for (const t of textures) t.dispose();
}

// ---------- public API ----------

export function buildCity(scene, renderer, def = getMap(DEFAULT_MAP)) {
  const city = {
    map: def,
    group: null,
    // Arrays are never replaced – other systems hold a reference.
    colliders: [],
    hitMeshes: [],
    lampLights: [],
    streets: [],
    blockCenters: [],
    half: HALF,
    spawn: { x: 20, z: 20, yaw: Math.PI * 0.75 },

    update(dt) {
      const lamps = city.lampLights;
      for (let i = 0; i < lamps.length; i++) {
        const L = lamps[i];
        L.userData.t += dt;
        if (L.userData.off > 0) { L.userData.off -= dt; L.intensity = 0; continue; }
        if (Math.random() < 0.004) L.userData.off = rand(0.06, 0.5);
        L.intensity = L.userData.base * (0.86 + 0.14 * Math.sin(L.userData.t * 7.3 + i * 2.1));
      }
    },

    rebuild(nextDef) {
      const def2 = nextDef || city.map;
      if (def2 === city.map && city.group) return city;
      if (city.group) {
        scene.remove(city.group);
        disposeObject(city.group);
      }
      for (const L of city.lampLights) {
        scene.remove(L);
        if (L.dispose) L.dispose();
      }
      const world = buildWorld(scene, def2);
      scene.add(world.group);
      city.group = world.group;
      city.colliders.length = 0;
      city.colliders.push(...world.colliders);
      city.hitMeshes.length = 0;
      city.hitMeshes.push(...world.hitMeshes);
      city.lampLights.length = 0;
      for (const L of world.lampLights) { scene.add(L); city.lampLights.push(L); }
      city.streets = world.layout.streets;
      city.blockCenters = world.layout.centers;
      city.spawn = world.layout.spawn;
      city.map = def2;
      return city;
    },
  };
  return city.rebuild(def);
}
