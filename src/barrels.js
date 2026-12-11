// Explosive barrels: environmental tactics. A red barrel with a warning stripe can be
// shot and explodes – damaging nearby hordes, chaining other barrels and giving the player
// a way to clear clusters before they reach them. All barrels run in one
// InstancedMesh (1 draw call) and hide after exploding, so the frame cost
// stays the same as on an empty street.
import * as THREE from 'three';
import { rand, pick, pointBlocked } from './utils.js';

const BARREL_COUNT = 30;
const BARREL_RADIUS = 6.4;
const BARREL_DAMAGE = 300;

function makeBarrelTexture() {
  const S = 256;
  const cv = document.createElement('canvas');
  cv.width = cv.height = S;
  const x = cv.getContext('2d');

  const grad = x.createLinearGradient(0, 0, 0, S);
  grad.addColorStop(0, '#7d1a13');
  grad.addColorStop(0.5, '#a52c1e');
  grad.addColorStop(1, '#6d1712');
  x.fillStyle = grad;
  x.fillRect(0, 0, S, S);

  // vertical grooves and rust
  for (let i = 0; i < 170; i++) {
    x.fillStyle = 'rgba(0,0,0,' + rand(0.04, 0.18).toFixed(2) + ')';
    x.fillRect(rand(S), rand(S), rand(1, 4), rand(5, 34));
  }
  // dark hoops
  x.fillStyle = '#1a1311';
  x.fillRect(0, 16, S, 17);
  x.fillRect(0, S - 35, S, 17);
  x.fillStyle = 'rgba(255,255,255,0.08)';
  x.fillRect(0, 21, S, 3);
  x.fillRect(0, S - 30, S, 3);

  // warning stripe – the only yellow thing in a gray city, so the barrel draws the eye
  x.save();
  x.translate(0, S * 0.5 - 19);
  x.fillStyle = '#e8b73a';
  x.fillRect(0, 0, S, 38);
  x.fillStyle = '#171512';
  for (let i = -48; i < S + 48; i += 38) {
    x.beginPath();
    x.moveTo(i, 38);
    x.lineTo(i + 20, 0);
    x.lineTo(i + 39, 0);
    x.lineTo(i + 19, 38);
    x.closePath();
    x.fill();
  }
  x.restore();

  // scratches and rust patches
  for (let i = 0; i < 70; i++) {
    x.strokeStyle = 'rgba(28, 16, 11, ' + rand(0.18, 0.5).toFixed(2) + ')';
    x.lineWidth = rand(1, 2.2);
    const px = rand(S), py = rand(S);
    x.beginPath();
    x.moveTo(px, py);
    x.lineTo(px + rand(-22, 22), py + rand(-22, 22));
    x.stroke();
  }
  for (let i = 0; i < 26; i++) {
    x.fillStyle = 'rgba(58, 34, 20, ' + rand(0.15, 0.35).toFixed(2) + ')';
    x.beginPath();
    x.ellipse(rand(S), rand(S), rand(2, 9), rand(2, 7), rand(6.28), 0, 6.28);
    x.fill();
  }

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export class Barrels {
  constructor(scene, city, horde, player, effects, audio, hud, camera) {
    this.scene = scene;
    this.city = city;
    this.horde = horde;
    this.player = player;
    this.effects = effects;
    this.audio = audio;
    this.hud = hud;
    this.camera = camera;
    this.exploded = 0;
    this._fuse = [];
    this._t = 0;
    this._dummy = new THREE.Object3D();
    this._zero = new THREE.Matrix4().makeScale(0, 0, 0);
    this._v = new THREE.Vector3();
    this._v2 = new THREE.Vector3();

    this._build();
  }

  // After a map switch the old InstancedMesh is disposed and barrels are placed
  // again along the streets and blocks of the new city.
  rebuild() {
    if (this.mesh) {
      this.scene.remove(this.mesh);
      this.mesh.geometry.dispose();
      this.material.map.dispose();
      this.material.dispose();
    }
    this.exploded = 0;
    this._fuse.length = 0;
    this._build();
  }

  _build() {
    const spots = this._pickSpots(this.city.map.barrels || BARREL_COUNT);
    const geo = new THREE.CylinderGeometry(0.44, 0.46, 1.05, 14);
    geo.translate(0, 0.525, 0);
    const mat = new THREE.MeshStandardMaterial({
      map: makeBarrelTexture(),
      roughness: 0.72, metalness: 0.24,
      emissive: 0x8c1a10, emissiveIntensity: 0.3,
    });
    this.material = mat;
    this.mesh = new THREE.InstancedMesh(geo, mat, Math.max(1, spots.length));
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
    this.mesh.userData.barrels = this;
    // A static sphere for raycast – the same reason as with the horde: instances
    // shrink to zero after exploding and the cached bounds could otherwise fail.
    this.mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 2, 0), 200);
    this.scene.add(this.mesh);

    this.list = spots.map((s, i) => {
      const collider = { minX: s.x - 0.46, maxX: s.x + 0.46, minZ: s.z - 0.46, maxZ: s.z + 0.46 };
      this.city.colliders.push(collider);
      const b = { i, x: s.x, z: s.z, alive: true, phase: rand(6.28), collider };
      this._write(i, b);
      return b;
    });
    if (!this.list.length) this.mesh.setMatrixAt(0, this._zero);
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  _pickSpots(n) {
    const spots = [];
    const city = this.city;
    const spawn = city.spawn || { x: this.player.pos.x, z: this.player.pos.z };
    const half = city.half || 100;
    const halfBlock = city.blockCenters.length ? (city.streets[1] - city.streets[0]) * 0.325 : 9;
    for (let tries = 0; tries < n * 80 && spots.length < n; tries++) {
      let x, z;
      if (Math.random() < 0.22) {
        const [bx, bz] = pick(city.blockCenters);
        x = bx + rand(-halfBlock, halfBlock);
        z = bz + rand(-halfBlock, halfBlock);
      } else {
        const s = pick(city.streets);
        const t = rand(-half + 14, half - 14);
        const lane = pick([-2.2, 0, 2.2]);
        if (Math.random() < 0.5) { x = t; z = s + lane; }
        else { x = s + lane; z = t; }
      }
      if (Math.abs(x) > half - 9 || Math.abs(z) > half - 9) continue;
      if (Math.hypot(x - spawn.x, z - spawn.z) < 10) continue;
      if (pointBlocked(x, z, this.city.colliders, 1.15)) continue;
      if (spots.some((p) => Math.hypot(p.x - x, p.z - z) < 5)) continue;
      spots.push({ x, z });
    }
    return spots;
  }

  _write(i, b) {
    this._dummy.position.set(b.x, 0, b.z);
    this._dummy.rotation.set(0, b.phase, 0);
    this._dummy.scale.setScalar(1);
    this._dummy.updateMatrix();
    this.mesh.setMatrixAt(i, this._dummy.matrix);
  }

  _hide(i) {
    this.mesh.setMatrixAt(i, this._zero);
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  // Bullet hit. Returns true if the barrel actually exploded.
  hit(i, point) {
    const b = this.list[i];
    if (!b || !b.alive) return false;
    this.explode(i);
    return true;
  }

  explode(i) {
    const b = this.list[i];
    if (!b || !b.alive) return;
    b.alive = false;
    this._hide(i);
    const ci = this.city.colliders.indexOf(b.collider);
    if (ci >= 0) this.city.colliders.splice(ci, 1);
    this.exploded++;

    const pos = this._v.set(b.x, 0.72, b.z);
    this.effects.explosion(pos, 1);
    this.effects.hitStop(0.05, 0.22);
    if (this.audio.explosion) this.audio.explosion(pos, this.camera);

    // horde damage with distance falloff
    const list = this.horde.zombies;
    for (let k = 0; k < list.length; k++) {
      const z = list[k];
      if (!z || z.state === 'dead' || z.state === 'dying') continue;
      const dx = z.pos.x - b.x, dz = z.pos.z - b.z;
      const d = Math.hypot(dx, dz);
      if (d > BARREL_RADIUS) continue;
      const f = 1 - d / BARREL_RADIUS;
      const dmg = BARREL_DAMAGE * (0.35 + 0.65 * f);
      const inv = d > 0.001 ? 1 / d : 0;
      const res = this.horde.damage(z, dmg, false, z.pos.clone(), { x: dx * inv, y: 0.15, z: dz * inv });
      // the number flies from the chest, not the boots
      this._v2.set(z.pos.x, 1.15 * z.scale, z.pos.z);
      if (this.hud.hitNumber) this.hud.hitNumber(this._v2, dmg, { kill: res === 'kill' });
    }

    // the player takes only the fringe part – your own barrel should be a risk, not a punishment
    const pdx = this.player.pos.x - b.x, pdz = this.player.pos.z - b.z;
    const pd = Math.hypot(pdx, pdz);
    if (pd < BARREL_RADIUS * 0.92 && !this.player.dead) {
      const f = 1 - pd / (BARREL_RADIUS * 0.92);
      this.player.damage(14 + 26 * f, pos);
    }

    // chain reaction: neighboring barrels catch after a short fuse
    for (let k = 0; k < this.list.length; k++) {
      if (k === i || !this.list[k].alive) continue;
      const o = this.list[k];
      if (Math.hypot(o.x - b.x, o.z - b.z) < BARREL_RADIUS * 0.86) {
        if (!this._fuse.some((f) => f.i === k)) this._fuse.push({ i: k, t: rand(0.06, 0.16) });
      }
    }
  }

  reset() {
    this._fuse.length = 0;
    this.exploded = 0;
    for (let i = 0; i < this.list.length; i++) {
      const b = this.list[i];
      if (!b.alive) {
        b.alive = true;
        this._write(i, b);
        if (this.city.colliders.indexOf(b.collider) < 0) this.city.colliders.push(b.collider);
      }
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  update(dt) {
    // burning chain fuses
    for (let k = this._fuse.length - 1; k >= 0; k--) {
      const f = this._fuse[k];
      f.t -= dt;
      if (f.t <= 0) {
        this._fuse.splice(k, 1);
        this.explode(f.i);
      }
    }
    // subtle emissive breathing so barrels are not dead barrels
    this._t += dt;
    this.material.emissiveIntensity = 0.28 + 0.055 * Math.sin(this._t * 2.3);
  }
}
