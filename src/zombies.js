// Zombie horde: 6 InstancedMesh (torso, head, 2 arms, 2 legs) => the whole horde
// costs ~6 draw calls. FSM: rise -> chase -> attack -> dying -> dead.
// Steering: seek + separation + collision avoidance + a detour guard against getting stuck.
// Animation: each type has a different silhouette (thin runner, broad brawler, boss),
// the torso leans according to state, the head tracks the player and the attack has a readable wind-up
// and follow-through. Everything is procedural, no clips.
import * as THREE from 'three';
import { clamp, dampAngle, lerp, rand, pick, easeOutCubic, collideCircleXZ } from './utils.js';
import { spatialParams } from './audio.js';

export const ZTYPES = {
  walker: { hp: 100, speed: [2.0, 2.8], dmg: 12, reach: 1.55, attackCd: 1.2, scale: 1.0, skin: ['#5f7058', '#6d7a5e', '#57665a', '#67795f'] },
  runner: { hp: 60, speed: [4.2, 5.0], dmg: 9, reach: 1.5, attackCd: 0.9, scale: 0.94, skin: ['#7a5a4a', '#8a6152', '#6f4f42'] },
  brute: { hp: 300, speed: [1.7, 2.0], dmg: 26, reach: 2.15, attackCd: 1.7, scale: 1.4, skin: ['#4a4a42', '#55554a'] },
  boss: { hp: 950, speed: [1.55, 1.8], dmg: 34, reach: 2.5, attackCd: 2.0, scale: 1.8, skin: ['#8a7d68'] },
};

// Body part proportions + base forward lean. The runner is thin and crouched,
// the brawler and butcher are bulky instead, so they are recognizable even in rain and dark.
const BODY = {
  walker: { torso: [1.0, 1.0, 1.0], head: [1.0, 1.0, 1.0], arm: [1.0, 1.0, 1.0], leg: [1.0, 1.0, 1.0], lean: 0.14 },
  runner: { torso: [0.88, 0.94, 0.9], head: [0.92, 0.94, 0.92], arm: [0.86, 1.0, 0.86], leg: [0.94, 1.02, 0.94], lean: 0.38 },
  brute: { torso: [1.34, 1.1, 1.18], head: [1.14, 1.08, 1.14], arm: [1.34, 1.02, 1.34], leg: [1.3, 1.0, 1.3], lean: 0.22 },
  boss: { torso: [1.22, 1.16, 1.12], head: [1.08, 1.08, 1.08], arm: [1.24, 1.1, 1.24], leg: [1.22, 1.04, 1.22], lean: 0.18 },
};

const CAP = 96;
const RISE_TIME = 0.9;
const WINDUP = 0.42;
const FALL_TIME = 0.55;
const FOLLOW = 0.22;

const G = {
  torso: new THREE.BoxGeometry(0.62, 0.78, 0.36),
  head: new THREE.BoxGeometry(0.34, 0.36, 0.34),
  arm: new THREE.BoxGeometry(0.18, 0.72, 0.18),
  leg: new THREE.BoxGeometry(0.22, 0.84, 0.22),
};

export class Horde {
  constructor(scene, city, player, effects, audio) {
    this.scene = scene;
    this.city = city;
    this.player = player;
    this.effects = effects;
    this.audio = audio;

    this.zombies = new Array(CAP).fill(null);
    this.free = [];
    for (let i = CAP - 1; i >= 0; i--) this.free.push(i);

    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.78, metalness: 0.02 });
    this.meshes = {};
    const defs = [
      ['torso', G.torso], ['head', G.head],
      ['armL', G.arm], ['armR', G.arm],
      ['legL', G.leg], ['legR', G.leg],
    ];
    for (const [key, geo] of defs) {
      const im = new THREE.InstancedMesh(geo, mat, CAP);
      im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      im.castShadow = true;
      im.frustumCulled = false;
      im.userData.part = key === 'head' ? 'head' : 'body';
      im.userData.horde = this;
      const c = new THREE.Color(1, 1, 1);
      for (let i = 0; i < CAP; i++) im.setColorAt(i, c);
      scene.add(im);
      // Important: raycast caches the boundingSphere on first use. If it were created
      // with zero matrices (after clear/spawn), it would never hit anything. A static
      // conservative sphere over the whole map solves it (per-instance tests still run).
      im.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 2, 0), 170);
      this.meshes[key] = im;
    }
    this.hitMeshes = Object.values(this.meshes);

    this._base = new Array(CAP).fill(null);
    this._dummy = new THREE.Object3D();
    this._rootM = new THREE.Matrix4();
    this._partM = new THREE.Matrix4();
    this._finalM = new THREE.Matrix4();
    this._col = new THREE.Color();
    this._colFlash = new THREE.Color(1.7, 0.4, 0.32);
    this._zero = new THREE.Matrix4().makeScale(0, 0, 0);
    this._alive = 0;
    this._growlGate = 0;
    // Reused arrays and a spatial grid for crowd separation – no allocations per frame.
    this._list = [];
    this._grid = new Map();
    this._cells = [];
    this._SEP_CELL = 3.6;

    this.onDeath = null;   // (z, headshot) => void
    this.hpScale = 1;
    this.dmgScale = 1;
    this.speedScale = 1;
  }

  get alive() { return this._alive; }

  clear() {
    for (let i = 0; i < CAP; i++) {
      if (this.zombies[i]) this._freeSlot(i);
    }
    this._alive = 0;
  }

  _freeSlot(i) {
    this.zombies[i] = null;
    this._base[i] = null;
    this.free.push(i);
    for (const key in this.meshes) this.meshes[key].setMatrixAt(i, this._zero);
  }

  spawn(type, x, z) {
    if (!this.free.length) return null;
    const t = ZTYPES[type];
    const idx = this.free.pop();
    const skin = pick(t.skin);
    // The butcher has a fixed, strongly bloody tint; regular zombies are random.
    const boss = type === 'boss';
    const cols = boss ? {
      head: new THREE.Color('#9a8b74'),
      torso: new THREE.Color('#5b2327'),
      armL: new THREE.Color('#7d6f5d'), armR: new THREE.Color('#7d6f5d'),
      legL: new THREE.Color('#1c1918'), legR: new THREE.Color('#1c1918'),
    } : {
      head: new THREE.Color(skin),
      torso: new THREE.Color(pick(['#3a4048', '#4a3a34', '#33383a', '#424138', '#2f3a44', '#513f3f'])),
      armL: new THREE.Color(skin), armR: new THREE.Color(skin),
      legL: new THREE.Color(pick(['#26292e', '#2e2a26', '#23262b'])),
      legR: new THREE.Color(pick(['#26292e', '#2e2a26', '#23262b'])),
    };
    this._base[idx] = cols;
    for (const key in cols) {
      this.meshes[key].setColorAt(idx, cols[key]);
    }
    for (const key in this.meshes) this.meshes[key].instanceColor.needsUpdate = true;

    this.zombies[idx] = {
      idx, type,
      hp: t.hp * this.hpScale, maxHp: t.hp * this.hpScale,
      speed: rand(t.speed[0], t.speed[1]) * this.speedScale,
      dmg: t.dmg * this.dmgScale,
      reach: t.reach, attackCd: t.attackCd, scale: t.scale,
      pos: new THREE.Vector3(x, 0, z),
      yaw: rand(Math.PI * 2),
      state: 'rise', t: 0, riseFx: false,
      phase: rand(6.28), armOff: rand(6.28),
      attackT: 0, windup: 0, staggerT: 0, followT: 0,
      dx: 0, dz: 1, dist: 1,
      flash: 0, fallT: 0, fallDir: Math.random() < 0.5 ? 1 : -1, deadT: 0, sinkY: 0,
      detourT: 0, detourDir: 1,
      stuckT: 0, lastX: x, lastZ: z,
      growlT: rand(1.5, 7),
    };
    this._alive++;
    return this.zombies[idx];
  }

  damage(z, amount, isHead, point, dir) {
    if (!z || z.state === 'dead' || z.state === 'dying') return null;
    z.hp -= amount;
    z.flash = 1;
    if (z.type !== 'brute' && z.type !== 'boss' && dir) {
      z.pos.x += dir.x * 0.1;
      z.pos.z += dir.z * 0.1;
    }
    z.staggerT = Math.max(z.staggerT, z.type === 'brute' ? 0.05 : 0.16);
    if (z.hp <= 0) {
      z.state = 'dying';
      z.fallT = 0;
      z.deadT = 0;
      this._alive--;
      this.effects.blood(point, 14, dir);
      this.effects.bloodDecal(z.pos);
      const sp = spatialParams(z.pos, this._cam);
      this.audio.zombieDeath(sp.vol * 1.6, sp.pan);
      if (this.onDeath) this.onDeath(z, isHead);
      return 'kill';
    }
    return 'hit';
  }

  set camera(c) { this._cam = c; }

  update(dt, nowReal) {
    const P = this.player.pos;
    const camera = this._cam;
    const list = this._list;
    list.length = 0;
    for (let i = 0; i < CAP; i++) {
      const z = this.zombies[i];
      if (z) list.push(z);
    }

    // Spatial grid of living zombies (corpses do not take part in separation).
    // Cells are recycled, so a frame allocates no new arrays.
    const cells = this._grid;
    const pool = this._cells;
    const CELL = this._SEP_CELL;
    for (let i = 0; i < pool.length; i++) pool[i].length = 0;
    cells.clear();
    let cellN = 0;
    for (const z of list) {
      if (z.state === 'dead' || z.state === 'dying') continue;
      const key = ((z.pos.x / CELL + 64) | 0) * 256 + (((z.pos.z / CELL + 64) | 0) & 255);
      let arr = cells.get(key);
      if (!arr) {
        arr = pool[cellN] || (pool[cellN] = []);
        cellN++;
        cells.set(key, arr);
      }
      arr.push(z);
    }

    // ---- logic ----
    for (const z of list) {
      const dx = P.x - z.pos.x, dz = P.z - z.pos.z;
      const dist = Math.hypot(dx, dz) || 0.0001;
      z.dx = dx; z.dz = dz; z.dist = dist;

      if (z.state === 'rise') {
        if (!z.riseFx) {
          z.riseFx = true;
          this.effects.dirtBurst(z.pos, 12);
          const sp = spatialParams(z.pos, camera);
          this.audio.zombieRise(sp.vol * 1.5, sp.pan);
        }
        z.t += dt / RISE_TIME;
        if (z.t >= 1) { z.t = 1; z.state = 'chase'; }
      } else if (z.state === 'chase') {
        z.yaw = dampAngle(z.yaw, Math.atan2(dx, dz), 7, dt);
        if (z.staggerT > 0) z.staggerT -= dt;
        if (z.followT > 0) z.followT -= dt;

        let mvx = dx / dist, mvz = dz / dist;
        if (z.detourT > 0) {
          z.detourT -= dt;
          const a = z.detourDir * 1.25;
          const c = Math.cos(a), s = Math.sin(a);
          const nx = mvx * c - mvz * s, nz = mvx * s + mvz * c;
          mvx = nx; mvz = nz;
        }
        const spd = z.speed * (z.staggerT > 0 ? 0.3 : 1);

        // separation from others – only from neighboring grid cells
        let sx = 0, sz = 0;
        const gx = (z.pos.x / CELL + 64) | 0;
        const gz = (z.pos.z / CELL + 64) | 0;
        for (let ax = gx - 1; ax <= gx + 1; ax++) {
          for (let az = gz - 1; az <= gz + 1; az++) {
            const arr = cells.get(ax * 256 + (az & 255));
            if (!arr) continue;
            for (let k = 0; k < arr.length; k++) {
              const o = arr[k];
              if (o === z) continue;
              const ox = z.pos.x - o.pos.x, oz = z.pos.z - o.pos.z;
              const d2 = ox * ox + oz * oz;
              const rad = 0.85 * (z.scale + o.scale);
              if (d2 < rad * rad && d2 > 1e-6) {
                const d = Math.sqrt(d2);
                const push = (rad - d) / d;
                sx += ox * push; sz += oz * push;
              }
            }
          }
        }
        let vx = mvx * spd + sx * 3.0;
        let vz = mvz * spd + sz * 3.0;
        const vl = Math.hypot(vx, vz);
        const vmax = z.speed * 1.45;
        if (vl > vmax) { vx = (vx / vl) * vmax; vz = (vz / vl) * vmax; }
        z.pos.x += vx * dt;
        z.pos.z += vz * dt;
        collideCircleXZ(z.pos, 0.4 * z.scale, this.city.colliders);
        z.pos.x = clamp(z.pos.x, -106, 106);
        z.pos.z = clamp(z.pos.z, -106, 106);
        if (dist < 0.95) {
          z.pos.x -= (dx / dist) * (0.95 - dist);
          z.pos.z -= (dz / dist) * (0.95 - dist);
        }
        // stuck detection -> an arc around the obstacle
        z.stuckT += dt;
        if (z.stuckT > 0.8) {
          const moved = Math.hypot(z.pos.x - z.lastX, z.pos.z - z.lastZ);
          if (moved < 0.3 && dist > z.reach + 1.2) {
            z.detourT = rand(0.5, 0.9);
            z.detourDir = Math.random() < 0.5 ? 1 : -1;
          }
          z.stuckT = 0;
          z.lastX = z.pos.x; z.lastZ = z.pos.z;
        }
        z.phase += dt * z.speed * 2.1 * (z.staggerT > 0 ? 0.4 : 1);
        z.attackT -= dt;
        if (dist < z.reach && z.attackT <= 0 && !this.player.dead) {
          z.state = 'attack';
          z.windup = WINDUP;
        }
      } else if (z.state === 'attack') {
        z.yaw = dampAngle(z.yaw, Math.atan2(dx, dz), 10, dt);
        z.windup -= dt;
        z.pos.x += (dx / dist) * dt * 0.7;
        z.pos.z += (dz / dist) * dt * 0.7;
        if (z.windup <= 0) {
          if (dist < z.reach + 0.5 && !this.player.dead) {
            this.player.damage(z.dmg, z.pos);
            this.audio.bite(1);
          }
          z.state = 'chase';
          z.attackT = z.attackCd;
          z.followT = FOLLOW;
        }
      } else if (z.state === 'dying') {
        z.fallT += dt / FALL_TIME;
        if (z.fallT >= 1) { z.fallT = 1; z.state = 'dead'; z.deadT = 0; }
      } else if (z.state === 'dead') {
        z.deadT += dt;
        if (z.deadT > 1.6) z.sinkY -= dt * 0.55;
      }

      if (z.flash > 0) z.flash = Math.max(0, z.flash - dt * 6);

      // growl
      z.growlT -= dt;
      if (z.growlT <= 0) {
        z.growlT = rand(4, 11);
        if (dist < 30 && nowReal - this._growlGate > 0.5) {
          this._growlGate = nowReal;
          const sp = spatialParams(z.pos, camera);
          this.audio.growl(sp.vol * 1.3, sp.pan);
        }
      }
    }

    // ---- writing matrices and colors ----
    let colorDirty = false;
    for (const z of list) {
      const s = z.scale;
      const prof = BODY[z.type] || BODY.walker;
      let yOff = 0, lean = 0, roll = 0;

      if (z.state === 'rise') {
        // Digging out of the dirt: the body rises and straightens, swaying slightly.
        const up = easeOutCubic(z.t);
        yOff = -1.9 * (1 - up);
        lean = 0.45 * (1 - up);
        roll = Math.sin(z.t * 9.0) * 0.1 * (1 - up);
      } else if (z.state === 'dying') {
        lean = easeOutCubic(z.fallT) * 1.5 * z.fallDir;
      } else if (z.state === 'dead') {
        lean = 1.5 * z.fallDir;
        yOff = z.sinkY;
      } else {
        lean = prof.lean;
        roll = Math.sin(z.phase * 0.5 + z.armOff) * 0.055;
        if (z.state === 'attack') {
          if (z.windup > 0.15) {
            // Wind-up: lean back and raise the arms (a telegraph for the player).
            const pr = clamp((WINDUP - z.windup) / (WINDUP - 0.15), 0, 1);
            lean = prof.lean - 0.34 * pr;
          } else {
            // Strike: the body bends forward.
            const pr = clamp(1 - Math.max(z.windup, 0) / 0.15, 0, 1);
            lean = prof.lean + 0.6 * pr;
          }
        } else if (z.followT > 0) {
          lean = prof.lean + 0.45 * (z.followT / FOLLOW);
        }
        // Hit: a jerk backward and a brief shudder.
        if (z.staggerT > 0) {
          lean -= z.staggerT * 1.1;
          roll += Math.sin(nowReal * 42 + z.armOff) * z.staggerT * 0.55;
        }
      }

      // The head tracks the player – only within a sane range so it is not uncanny.
      let headYaw = 0, headPitch = 0;
      if (z.state === 'chase' || z.state === 'attack') {
        let rel = Math.atan2(z.dx, z.dz) - z.yaw;
        rel = Math.atan2(Math.sin(rel), Math.cos(rel));
        headYaw = clamp(rel, -0.8, 0.8);
        const headY = 1.79 * s + yOff;
        const aim = Math.atan2(headY - (P.y + 1.66), z.dist || 1);
        headPitch = clamp(aim - lean * 0.85, -0.5, 0.4);
      }

      this._dummy.position.set(z.pos.x, yOff, z.pos.z);
      this._dummy.rotation.set(lean, z.yaw, roll, 'YXZ');
      this._dummy.scale.setScalar(s);
      this._dummy.updateMatrix();
      this._rootM.copy(this._dummy.matrix);

      const walk = Math.sin(z.phase);
      const moving = z.state === 'chase' || z.state === 'rise';
      let armA = -1.3 + Math.sin(z.phase * 0.5 + z.armOff) * 0.12;
      if (z.state === 'attack') {
        if (z.windup > 0.15) armA = lerp(armA, -2.7, clamp((WINDUP - z.windup) / 0.27, 0, 1));
        else armA = lerp(-2.7, -0.5, 1 - Math.max(z.windup, 0) / 0.15);
      } else if (z.followT > 0) {
        armA = lerp(-1.15, -0.5, z.followT / FOLLOW);
      }
      const legAmp = moving ? 0.55 * (z.type === 'runner' ? 1.25 : 1) : 0.12;
      const T = prof.torso, H = prof.head, A = prof.arm, L = prof.leg;

      this._writePart(z, 'torso', 0, 1.24, 0, 0, Math.sin(z.phase * 0.5) * 0.03, 0, 1.24,
        Math.sin(z.phase * 0.5 + 0.7) * 0.09, T[0], T[1], T[2]);
      this._writePart(z, 'head', 0, 1.79, 0.02, headPitch, 0, 0, 1.79, headYaw, H[0], H[1], H[2]);
      this._writePart(z, 'armL', -0.4, 1.14, 0, armA + Math.sin(z.phase * 0.5 + 0.4) * 0.08, 0, -0.4, 1.5, 0, A[0], A[1], A[2]);
      this._writePart(z, 'armR', 0.4, 1.14, 0, armA + Math.sin(z.phase * 0.5 + 2.1) * 0.08, 0, 0.4, 1.5, 0, A[0], A[1], A[2]);
      this._writePart(z, 'legL', -0.16, 0.42, 0, walk * legAmp, 0, -0.16, 0.86, 0, L[0], L[1], L[2]);
      this._writePart(z, 'legR', 0.16, 0.42, 0, -walk * legAmp, 0, 0.16, 0.86, 0, L[0], L[1], L[2]);

      if (z.flash > 0) {
        colorDirty = true;
        for (const key in this._base[z.idx]) {
          this._col.copy(this._base[z.idx][key]).lerp(this._colFlash, Math.min(1, z.flash));
          this.meshes[key].setColorAt(z.idx, this._col);
        }
      }
    }

    for (const key in this.meshes) {
      this.meshes[key].instanceMatrix.needsUpdate = true;
      if (colorDirty) this.meshes[key].instanceColor.needsUpdate = true;
    }

    // release buried corpses
    for (const z of list) {
      if (z.state === 'dead' && z.sinkY < -2.3) this._freeSlot(z.idx);
    }
  }

  // Body part: the center position (lx,ly,lz) rotates around the joint (pivotX,pivotY) by rotX.
  // Optionally rotY (head), a different rotZ and non-uniform scale for the type's silhouette.
  _writePart(z, key, lx, ly, lz, rotX, rotZ, pivotX = 0, pivotY = 0, rotY = 0, sx = 1, sy = 1, sz = 1) {
    // The local matrix is composed directly (T * Ry * Rx * Rz * S) – without Object3D,
    // quaternion and updateMatrix, i.e. without extra needless trigonometry.
    const ox = lx - pivotX, oy = ly - pivotY, oz = lz;
    const cx = Math.cos(rotX), snx = Math.sin(rotX);
    const cy = Math.cos(rotY), sny = Math.sin(rotY);
    const cz = Math.cos(rotZ), snz = Math.sin(rotZ);
    const e = this._partM.elements;
    e[0] = (cy * cz + sny * snx * snz) * sx;
    e[1] = cx * snz * sx;
    e[2] = (cy * snx * snz - sny * cz) * sx;
    e[3] = 0;
    e[4] = (sny * snx * cz - cy * snz) * sy;
    e[5] = cx * cz * sy;
    e[6] = (sny * snz + cy * snx * cz) * sy;
    e[7] = 0;
    e[8] = sny * cx * sz;
    e[9] = -snx * sz;
    e[10] = cy * cx * sz;
    e[11] = 0;
    e[12] = pivotX + ox;
    e[13] = pivotY + oy * cx - oz * snx;
    e[14] = oy * snx + oz * cx;
    e[15] = 1;
    this._finalM.multiplyMatrices(this._rootM, this._partM);
    this.meshes[key].setMatrixAt(z.idx, this._finalM);
  }
}
