// Grenades: a thrown projectile with an arc, bouncing off the ground and walls, and a timed
// explosion. It solves the situation where the horde pushes the player into a corner – clearing clusters,
// chaining barrels and forcing the player to keep their distance (their own grenade hurts).
import * as THREE from 'three';
import { rand, collideCircleXZ } from './utils.js';

const GRAVITY = 22;
const FUSE = 1.9;
const RADIUS = 6.4;
const DAMAGE = 150;
const MAX = 4;
const START = 2;
const POOL = 4;
const SPEED = 15.5;
const THROW_CD = 0.4;

const bodyGeo = new THREE.SphereGeometry(0.12, 10, 8);
const bandGeo = new THREE.TorusGeometry(0.12, 0.024, 6, 14);

function makeMesh() {
  const group = new THREE.Group();
  const body = new THREE.Mesh(bodyGeo, new THREE.MeshStandardMaterial({
    color: 0x3d4a2b, roughness: 0.78, metalness: 0.18,
  }));
  const band = new THREE.Mesh(bandGeo, new THREE.MeshStandardMaterial({
    color: 0xa89a6c, roughness: 0.55, metalness: 0.45,
  }));
  band.rotation.x = Math.PI / 2;
  group.add(body, band);
  group.visible = false;
  group.traverse((o) => { if (o.isMesh) o.castShadow = false; });
  return { group, body };
}

export class Grenades {
  constructor({ scene, city, horde, player, effects, audio, hud, barrels, camera }) {
    this.city = city;
    this.horde = horde;
    this.player = player;
    this.effects = effects;
    this.audio = audio;
    this.hud = hud;
    this.barrels = barrels;
    this.camera = camera;
    this.count = START;
    this.max = MAX;
    this.cooldown = 0;
    this._dir = new THREE.Vector3();
    this._hv = new THREE.Vector3();
    this._expPos = new THREE.Vector3();
    this.slots = [];
    for (let i = 0; i < POOL; i++) {
      const m = makeMesh();
      scene.add(m.group);
      this.slots.push({
        group: m.group, body: m.body, active: false, fuse: 0, trailT: 0,
        pos: new THREE.Vector3(), vel: new THREE.Vector3(),
      });
    }
    this.hud.setGrenades(this.count, this.max);
  }

  throwGrenade() {
    if (this.cooldown > 0) return false;
    if (this.count <= 0) { this.audio.dryFire(); return false; }
    const slot = this.slots.find((s) => !s.active);
    if (!slot) return false;
    this.count--;
    this.cooldown = THROW_CD;
    this.hud.setGrenades(this.count, this.max);

    this.camera.getWorldDirection(this._dir);
    this.camera.getWorldPosition(slot.pos);
    slot.pos.addScaledVector(this._dir, 0.45);
    slot.pos.y -= 0.1;
    slot.vel.copy(this._dir).multiplyScalar(SPEED);
    slot.vel.y += 3.4;
    slot.vel.x += this.player.vel.x * 0.35;
    slot.vel.z += this.player.vel.z * 0.35;

    slot.fuse = FUSE;
    slot.trailT = 0;
    slot.active = true;
    slot.group.position.copy(slot.pos);
    slot.group.rotation.set(rand(6.28), rand(6.28), rand(6.28));
    slot.group.visible = true;
    this.audio.grenadeThrow();
    this.effects.addTrauma(0.06);
    return true;
  }

  add(n = 1) {
    if (this.count >= this.max) return false;
    this.count = Math.min(this.max, this.count + n);
    this.hud.setGrenades(this.count, this.max);
    return true;
  }

  reset() {
    this.count = START;
    this.cooldown = 0;
    for (const s of this.slots) {
      s.active = false;
      s.group.visible = false;
      s.body.material.emissive.setHex(0x000000);
    }
    this.hud.setGrenades(this.count, this.max);
  }

  update(dt, nowReal) {
    if (this.cooldown > 0) this.cooldown = Math.max(0, this.cooldown - dt);
    for (const s of this.slots) {
      if (!s.active) continue;
      s.fuse -= dt;
      s.trailT -= dt;
      s.vel.y -= GRAVITY * dt;
      const px = s.pos.x, pz = s.pos.z;
      s.pos.addScaledVector(s.vel, dt);

      // bounce off the ground
      if (s.pos.y < 0.12) {
        s.pos.y = 0.12;
        if (s.vel.y < 0) s.vel.y = -s.vel.y * 0.42;
        s.vel.x *= 0.68;
        s.vel.z *= 0.68;
      }
      // bounce off walls while flying low
      if (s.pos.y < 3.4) {
        collideCircleXZ(s.pos, 0.13, this.city.colliders);
        const nx = s.pos.x - px, nz = s.pos.z - pz;
        const d2 = nx * nx + nz * nz;
        if (d2 > 1e-8) {
          const inv = 1 / Math.sqrt(d2);
          const vn = s.vel.x * nx * inv + s.vel.z * nz * inv;
          if (vn < 0) {
            s.vel.x -= 1.5 * vn * nx * inv;
            s.vel.z -= 1.5 * vn * nz * inv;
          }
          s.vel.x *= 0.7;
          s.vel.z *= 0.7;
        }
      }

      s.group.position.copy(s.pos);
      s.group.rotation.x += dt * 8;
      s.group.rotation.z += dt * 5;
      // warning blink, faster toward the end
      const left = 1 - s.fuse / FUSE;
      const blink = Math.sin(nowReal * (12 + left * 34)) > 0;
      s.body.material.emissive.setHex(blink ? 0xff2a18 : 0x000000);
      if (s.trailT <= 0) {
        s.trailT = 0.09;
        this.effects.muzzleSmoke(s.pos, 1);
      }
      if (s.fuse <= 0) this._explode(s);
    }
  }

  _explode(s) {
    s.active = false;
    s.group.visible = false;
    s.body.material.emissive.setHex(0x000000);
    // effects.explosion expects a Vector3 (clone in the particle pool)
    const p = this._expPos.set(s.pos.x, Math.max(0.5, s.pos.y), s.pos.z);
    this.effects.explosion(p, 1.05);
    this.effects.hitStop(0.06, 0.22);
    if (this.audio.explosion) this.audio.explosion(p, this.camera);

    // horde damage with distance falloff and stronger knockback
    const list = this.horde.zombies;
    for (let k = 0; k < list.length; k++) {
      const z = list[k];
      if (!z || z.state === 'dead' || z.state === 'dying') continue;
      const dx = z.pos.x - p.x, dz = z.pos.z - p.z;
      const d = Math.hypot(dx, dz);
      if (d > RADIUS) continue;
      const f = 1 - d / RADIUS;
      const inv = d > 0.001 ? 1 / d : 0;
      const dmg = DAMAGE * (0.4 + 0.6 * f);
      const res = this.horde.damage(z, dmg, false, z.pos.clone(),
        { x: dx * inv, y: 0.2, z: dz * inv });
      z.pos.x += dx * inv * f * 0.45;
      z.pos.z += dz * inv * f * 0.45;
      if (this.hud.hitNumber) {
        this._hv.set(z.pos.x, 1.15 * z.scale, z.pos.z);
        this.hud.hitNumber(this._hv, dmg, { kill: res === 'kill' });
      }
    }

    // chain reaction with barrels
    if (this.barrels) {
      const bl = this.barrels.list;
      for (let k = 0; k < bl.length; k++) {
        const b = bl[k];
        if (!b.alive) continue;
        if (Math.hypot(b.x - p.x, b.z - p.z) < RADIUS * 0.95) this.barrels.explode(k);
      }
    }

    // your own grenade hurts – a risk, not a punishment
    const pd = Math.hypot(this.player.pos.x - p.x, this.player.pos.z - p.z);
    const selfR = RADIUS * 0.62;
    if (pd < selfR && !this.player.dead) {
      this.player.damage(10 + 24 * (1 - pd / selfR), p);
    }
  }
}
