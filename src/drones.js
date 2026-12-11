// Suicide flying drones for the Apocalypse difficulty.
// A small quadcopter flies low over the street, avoids buildings, hovers near the player
// for a moment with a warning beep, then dives and explodes. It can be
// shot down, chains barrels and its explosion also hurts the horde.
// Rendering uses three InstancedMesh (hull, rotors, eye), so the whole flight
// costs no more than 3 draw calls.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { clamp, damp, dampAngle, rand, pick, collideCircleXZ, pointBlocked } from './utils.js';

const MAX = 8;
const CRUISE = 2.95;        // flight height above the street
const SPAWN_ALT = 8.4;      // the drone arrives from altitude and descends
const ARM_RANGE = 7.4;      // distance at which the warning starts
const ARM_TIME = 0.55;      // window to shoot it down / dodge
const DIVE_SPEED = 16.5;
const BLAST_RADIUS = 4.6;

const HULL_COLORS = ['#3f464e', '#343b42', '#49515a', '#30363c', '#525a63'];

function buildHullGeo() {
  const parts = [];
  const add = (w, h, d, x = 0, y = 0, z = 0) => {
    const g = new THREE.BoxGeometry(w, h, d);
    g.translate(x, y, z);
    parts.push(g);
  };
  add(0.36, 0.16, 0.46, 0, 0, 0);              // trup
  add(0.94, 0.05, 0.1, 0, 0.02, 0);            // rameno X
  add(0.1, 0.05, 0.94, 0, 0.02, 0);            // rameno Z
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) add(0.13, 0.1, 0.13, sx * 0.42, 0.05, sz * 0.42);
  }
  add(0.21, 0.11, 0.16, 0, -0.07, -0.25);      // front sensor
  add(0.06, 0.15, 0.06, 0, 0.13, 0.02);        // antenna
  return mergeGeometries(parts, false);
}

function buildRotorGeo() {
  const parts = [];
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const g = new THREE.CylinderGeometry(0.21, 0.21, 0.012, 10);
      g.translate(sx * 0.42, 0.115, sz * 0.42);
      parts.push(g);
    }
  }
  return mergeGeometries(parts, false);
}

function buildEyeGeo() {
  const g = new THREE.SphereGeometry(0.075, 8, 6);
  g.translate(0, -0.06, -0.34);
  return g;
}

const HULL_GEO = buildHullGeo();
const ROTOR_GEO = buildRotorGeo();
const EYE_GEO = buildEyeGeo();

export class Drones {
  constructor({ scene, city, horde, player, effects, audio, hud, barrels, camera }) {
    this.scene = scene;
    this.city = city;
    this.horde = horde;
    this.player = player;
    this.effects = effects;
    this.audio = audio;
    this.hud = hud;
    this.barrels = barrels;
    this.camera = camera;

    this.onKill = null;
    this.onSpawn = null;
    this.count = 0;
    this.pool = [];
    this.free = [];
    this._wallBuf = [];
    this._dummy = new THREE.Object3D();
    this._zero = new THREE.Matrix4().makeScale(0, 0, 0);
    this._col = new THREE.Color();
    this._hv = new THREE.Vector3();
    this._eyeV = new THREE.Vector3();

    const hullMat = new THREE.MeshStandardMaterial({
      color: 0xffffff, roughness: 0.5, metalness: 0.68, envMapIntensity: 1.15,
    });
    const rotorMat = new THREE.MeshBasicMaterial({
      color: 0x9fb6c6, transparent: true, opacity: 0.2, depthWrite: false,
      blending: THREE.AdditiveBlending, toneMapped: false,
    });
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });

    this.hull = new THREE.InstancedMesh(HULL_GEO, hullMat, MAX);
    this.rotor = new THREE.InstancedMesh(ROTOR_GEO, rotorMat, MAX);
    this.eye = new THREE.InstancedMesh(EYE_GEO, eyeMat, MAX);
    this.mesh = this.hull;
    this.hull.userData.drone = true;

    for (const m of [this.hull, this.rotor, this.eye]) {
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      m.frustumCulled = false;
      m.castShadow = false;
      m.receiveShadow = false;
      // A static large bounding sphere – InstancedMesh raycast then does not compute
      // the bounding sphere from matrices that change every frame.
      m.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 400);
      // With no active flight, we do not draw the three meshes at all.
      m.visible = false;
      scene.add(m);
    }

    for (let i = 0; i < MAX; i++) {
      this.pool.push({
        idx: i, active: false, state: 'hunt',
        pos: new THREE.Vector3(), vel: new THREE.Vector3(),
        yaw: 0, tilt: 0, roll: 0, phase: rand(Math.PI * 2),
        life: 0, armT: 0, diveT: 0, beepT: 0, flash: 0,
        hp: 1, maxHp: 1, speed: 1, dmg: 1, blastDmg: 100,
        base: new THREE.Color(),
      });
      this.free.push(i);
      this.hull.setMatrixAt(i, this._zero);
      this.rotor.setMatrixAt(i, this._zero);
      this.eye.setMatrixAt(i, this._zero);
      this.hull.setColorAt(i, this._col.set(HULL_COLORS[0]));
      this.eye.setColorAt(i, this._col.setHex(0xff2a18));
    }
    this._flush();
  }

  _flush() {
    this.hull.instanceMatrix.needsUpdate = true;
    this.rotor.instanceMatrix.needsUpdate = true;
    this.eye.instanceMatrix.needsUpdate = true;
    if (this.hull.instanceColor) this.hull.instanceColor.needsUpdate = true;
    if (this.eye.instanceColor) this.eye.instanceColor.needsUpdate = true;
  }

  // Called by main on every wave at Apocalypse difficulty.
  spawn(waveNum = 1) {
    if (!this.free.length) return null;
    const spot = this._spawnPoint();
    if (!spot) return null;
    const idx = this.free.pop();
    const d = this.pool[idx];
    d.active = true;
    d.state = 'enter';
    d.pos.set(spot.x, SPAWN_ALT, spot.z);
    d.vel.set(0, 0, 0);
    d.yaw = rand(Math.PI * 2);
    d.tilt = 0;
    d.roll = 0;
    d.phase = rand(Math.PI * 2);
    d.life = 0;
    d.armT = 0;
    d.diveT = 0;
    d.beepT = 0;
    d.flash = 0;
    d.hp = d.maxHp = Math.min(38 + waveNum * 2, 72);
    d.speed = Math.min(6.7 + waveNum * 0.16, 9.4);
    d.dmg = Math.min(22 + waveNum * 0.9, 36);
    d.blastDmg = Math.min(104 + waveNum * 6, 160);
    d.base.set(pick(HULL_COLORS));
    this.hull.setColorAt(idx, d.base);
    this.eye.setColorAt(idx, this._col.setHex(0xff2a18));
    this._flush();
    this.count++;
    this.hull.visible = this.rotor.visible = this.eye.visible = true;
    if (this.audio.droneSpawn) this.audio.droneSpawn(d.pos, this.camera);
    if (this.onSpawn) this.onSpawn(d);
    return d;
  }

  _spawnPoint() {
    const P = this.player.pos;
    const half = this.city.half - 3;
    for (let k = 0; k < 16; k++) {
      const a = rand(Math.PI * 2);
      const r = rand(26, 36);
      const x = clamp(P.x + Math.cos(a) * r, -half, half);
      const z = clamp(P.z + Math.sin(a) * r, -half, half);
      const dx = x - P.x, dz = z - P.z;
      if (dx * dx + dz * dz < 20 * 20) continue;
      if (pointBlocked(x, z, this.city.colliders, 1.8)) continue;
      return { x, z };
    }
    return null;
  }

  // Weapon hit – returns 'kill' / 'hit', same as horde.damage.
  hit(index, amount, point, dir) {
    const d = this.pool[index];
    if (!d || !d.active) return null;
    d.hp -= amount;
    d.flash = 0.09;
    if (d.hp <= 0) {
      this._detonate(d, true);
      return 'kill';
    }
    return 'hit';
  }

  // Area damage without its own explosion – used by grenades and barrels.
  blast(pos, radius, zombieDmg, playerDmg = 0, source = null, chainBarrels = false) {
    const list = this.horde.zombies;
    for (let k = 0; k < list.length; k++) {
      const z = list[k];
      if (!z || z.state === 'dead' || z.state === 'dying') continue;
      const dx = z.pos.x - pos.x, dz = z.pos.z - pos.z;
      const dist = Math.hypot(dx, dz);
      if (dist > radius) continue;
      const f = 1 - dist / radius;
      const inv = dist > 0.001 ? 1 / dist : 0;
      const dmg = zombieDmg * (0.35 + 0.65 * f);
      const res = this.horde.damage(z, dmg, false, z.pos.clone(), { x: dx * inv, y: 0.2, z: dz * inv });
      if (this.hud.hitNumber) {
        this._hv.set(z.pos.x, 1.15 * z.scale, z.pos.z);
        this.hud.hitNumber(this._hv, dmg, { kill: res === 'kill' });
      }
    }

    for (const o of this.pool) {
      if (!o.active || o === source) continue;
      const dx = o.pos.x - pos.x, dz = o.pos.z - pos.z;
      if (Math.hypot(dx, dz) > radius) continue;
      this._damageDrone(o, zombieDmg * 1.15);
    }

    if (playerDmg > 0 && !this.player.dead) {
      const pd = Math.hypot(this.player.pos.x - pos.x, this.player.pos.z - pos.z);
      const reach = radius * 0.92;
      if (pd < reach) {
        const f = 1 - pd / reach;
        this.player.damage(playerDmg * (0.35 + 0.65 * f), pos);
      }
    }

    if (chainBarrels && this.barrels) {
      const bl = this.barrels.list;
      for (let k = 0; k < bl.length; k++) {
        const b = bl[k];
        if (b.alive && Math.hypot(b.x - pos.x, b.z - pos.z) < radius * 0.9) {
          this.barrels.explode(k);
        }
      }
    }
  }

  _damageDrone(d, amount) {
    if (!d.active) return;
    d.hp -= amount;
    d.flash = 0.09;
    if (d.hp <= 0) this._detonate(d, true);
  }

  _detonate(d, award) {
    if (!d.active) return;
    d.active = false;
    this.count--;
    this.free.push(d.idx);
    this.hull.setMatrixAt(d.idx, this._zero);
    this.rotor.setMatrixAt(d.idx, this._zero);
    this.eye.setMatrixAt(d.idx, this._zero);
    this._flush();
    if (this.count === 0) {
      this.hull.visible = this.rotor.visible = this.eye.visible = false;
    }

    this.effects.explosion(d.pos, 0.78);
    this.effects.hitStop(0.05, 0.2);
    if (this.audio.explosion) this.audio.explosion(d.pos, this.camera);
    if (award && this.onKill) this.onKill(d);
    this.blast(d.pos, BLAST_RADIUS, d.blastDmg, d.dmg, d, true);
  }

  // Cars and concrete barriers are low – the drone passes over them at flight level.
  // Building collision cells are always significantly wider than 7.5 m.
  _lowProp(b) {
    return b.maxX - b.minX < 7.5 && b.maxZ - b.minZ < 7.5;
  }

  _blockedAt(x, z, y, r) {
    const list = this.city.colliders;
    for (let i = 0; i < list.length; i++) {
      const b = list[i];
      if (y > 1.7 && this._lowProp(b)) continue;
      if (x > b.minX - r && x < b.maxX + r && z > b.minZ - r && z < b.maxZ + r) return true;
    }
    return false;
  }

  _chooseDir(d) {
    const P = this.player.pos;
    const dx = P.x - d.pos.x, dz = P.z - d.pos.z;
    const base = Math.atan2(dx, dz);
    for (const off of [0, 0.42, -0.42, 0.85, -0.85, 1.3, -1.3, 1.9, -1.9, 2.5, -2.5]) {
      const a = base + off;
      const ax = Math.sin(a), az = Math.cos(a);
      if (!this._blockedAt(d.pos.x + ax * 2.9, d.pos.z + az * 2.9, d.pos.y, 0.5)) {
        return { x: ax, z: az };
      }
    }
    const len = Math.hypot(dx, dz) || 1;
    return { x: dx / len, z: dz / len };
  }

  _clearLine(d, P) {
    for (let k = 1; k <= 4; k++) {
      const t = k / 5;
      const x = d.pos.x + (P.x - d.pos.x) * t;
      const z = d.pos.z + (P.z - d.pos.z) * t;
      if (this._blockedAt(x, z, d.pos.y, 0.1)) return false;
    }
    return true;
  }

  _pushOut(d) {
    const buf = this._wallBuf;
    buf.length = 0;
    const list = this.city.colliders;
    for (let i = 0; i < list.length; i++) {
      const b = list[i];
      if (d.pos.y > 1.7 && this._lowProp(b)) continue;
      buf.push(b);
    }
    collideCircleXZ(d.pos, 0.4, buf);
  }

  _updateMatrices() {
    const dummy = this._dummy;
    for (const d of this.pool) {
      if (!d.active) continue;
      dummy.position.copy(d.pos);
      dummy.rotation.set(d.tilt, d.yaw, d.roll);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      this.hull.setMatrixAt(d.idx, dummy.matrix);
      this.rotor.setMatrixAt(d.idx, dummy.matrix);
      this.eye.setMatrixAt(d.idx, dummy.matrix);

      // weapon hit = a white hull flash
      this.hull.setColorAt(d.idx, d.flash > 0 ? this._col.setHex(0xdff1ff) : d.base);
      // warning eye: slow pulsing in flight, fast before the attack
      let lit;
      if (d.state === 'dive') lit = true;
      else if (d.state === 'arm') lit = Math.sin(d.life * 44) > 0;
      else lit = Math.sin(d.life * 5 + d.phase) > 0.25;
      this.eye.setColorAt(d.idx, this._col.setHex(lit ? 0xff3a1e : 0x2a0604));
    }
    this._flush();
  }

  update(dt) {
    if (!this.count) return;
    const P = this.player.pos;

    for (const d of this.pool) {
      if (!d.active) continue;
      d.life += dt;
      if (d.flash > 0) d.flash = Math.max(0, d.flash - dt);

      const dx = P.x - d.pos.x, dz = P.z - d.pos.z;
      const distXZ = Math.hypot(dx, dz) || 0.001;

      if (d.state === 'enter') {
        const dir = this._chooseDir(d);
        const sp = d.speed * 0.55;
        d.vel.x = damp(d.vel.x, dir.x * sp, 2.6, dt);
        d.vel.z = damp(d.vel.z, dir.z * sp, 2.6, dt);
        d.pos.x += d.vel.x * dt;
        d.pos.z += d.vel.z * dt;
        d.pos.y = damp(d.pos.y, CRUISE + Math.sin(d.life * 2.4 + d.phase) * 0.14, 1.8, dt);
        if (d.pos.y < CRUISE + 0.55) d.state = 'hunt';
      } else if (d.state === 'hunt') {
        const dir = this._chooseDir(d);
        d.vel.x = damp(d.vel.x, dir.x * d.speed, 3.4, dt);
        d.vel.z = damp(d.vel.z, dir.z * d.speed, 3.4, dt);
        d.pos.x += d.vel.x * dt;
        d.pos.z += d.vel.z * dt;
        d.pos.y = damp(d.pos.y, CRUISE + Math.sin(d.life * 2.8 + d.phase) * 0.16, 3, dt);
        if (distXZ < ARM_RANGE && this._clearLine(d, P)) {
          d.state = 'arm';
          d.armT = ARM_TIME;
          d.beepT = 0;
          this.audio.droneAlertAt(d.pos, this.camera, false);
        }
      } else if (d.state === 'arm') {
        d.vel.x = damp(d.vel.x, 0, 9, dt);
        d.vel.z = damp(d.vel.z, 0, 9, dt);
        d.pos.x += d.vel.x * dt;
        d.pos.z += d.vel.z * dt;
        d.pos.y = damp(d.pos.y, CRUISE + 0.5, 3.5, dt);
        d.armT -= dt;
        d.beepT -= dt;
        if (d.beepT <= 0) {
          d.beepT = 0.17;
          this.audio.droneAlertAt(d.pos, this.camera, true);
        }
        if (d.armT <= 0) {
          d.state = 'dive';
          d.diveT = 1.05;
        }
      } else if (d.state === 'dive') {
        this.player.getEyePos(this._eyeV);
        const cx = this._eyeV.x - d.pos.x;
        const cy = this._eyeV.y - d.pos.y;
        const cz = this._eyeV.z - d.pos.z;
        const len = Math.hypot(cx, cy, cz) || 1;
        d.vel.x = damp(d.vel.x, (cx / len) * DIVE_SPEED, 2.8, dt);
        d.vel.y = damp(d.vel.y, (cy / len) * DIVE_SPEED, 2.8, dt);
        d.vel.z = damp(d.vel.z, (cz / len) * DIVE_SPEED, 2.8, dt);
        d.pos.addScaledVector(d.vel, dt);
        d.diveT -= dt;
        const hitDist = Math.hypot(
          this._eyeV.x - d.pos.x, this._eyeV.y - d.pos.y, this._eyeV.z - d.pos.z);
        if (hitDist < 1.35 || d.diveT <= 0 || d.pos.y < 0.45) {
          this._detonate(d, false);
          continue;
        }
      }

      this._pushOut(d);
      if (d.pos.y < 0.4) d.pos.y = 0.4;

      const sp = Math.hypot(d.vel.x, d.vel.z);
      let targetYaw;
      if (d.state === 'arm' || d.state === 'dive') {
        targetYaw = Math.atan2(-(P.x - d.pos.x), -(P.z - d.pos.z));
      } else {
        targetYaw = sp > 0.2 ? Math.atan2(-d.vel.x, -d.vel.z) : d.yaw;
      }
      d.yaw = dampAngle(d.yaw, targetYaw, 8, dt);
      d.tilt = damp(d.tilt, -sp * 0.016, 4, dt);

      if (d.life > 26) this._detonate(d, false);
    }

    this._updateMatrices();
  }

  reset() {
    for (const d of this.pool) {
      if (!d.active) continue;
      d.active = false;
      this.hull.setMatrixAt(d.idx, this._zero);
      this.rotor.setMatrixAt(d.idx, this._zero);
      this.eye.setMatrixAt(d.idx, this._zero);
    }
    this.count = 0;
    this.free.length = 0;
    for (let i = MAX - 1; i >= 0; i--) this.free.push(i);
    this.hull.visible = this.rotor.visible = this.eye.visible = false;
    this._flush();
  }
}
