// Pickups: medkits and ammo dropping from zombies. They float, rotate and disappear after a while.
// All kinds run through a single InstancedMesh with per-instance color
// (24 draw calls -> 1), so horde drops do not raise the frame cost.
import * as THREE from 'three';
import { rand } from './utils.js';

const TYPES = {
  health: { color: 0x45d47a, size: 0.34 },
  rifleAmmo: { color: 0xe6c25a, size: 0.28 },
  shells: { color: 0xe0743f, size: 0.28 },
  grenade: { color: 0x8f9a5b, size: 0.3 },
};

const CAP = 24;

export class Pickups {
  constructor(scene, player, weapons, audio, hud, grenades) {
    this.player = player;
    this.weapons = weapons;
    this.audio = audio;
    this.hud = hud;
    this.grenades = grenades;
    this.slots = new Array(CAP).fill(null);

    this.mesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, fog: true }),
      CAP
    );
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    const white = new THREE.Color(1, 1, 1);
    for (let i = 0; i < CAP; i++) this.mesh.setColorAt(i, white);
    scene.add(this.mesh);

    this._free = [];
    this._dummy = new THREE.Object3D();
    this._zero = new THREE.Matrix4().makeScale(0, 0, 0);
    this._col = new THREE.Color();
    this._dirty = false;
    for (let i = CAP - 1; i >= 0; i--) {
      this._free.push(i);
      this.mesh.setMatrixAt(i, this._zero);
    }
  }

  clear() {
    for (let i = 0; i < CAP; i++) {
      if (this.slots[i]) this._freeSlot(i);
    }
    this._free = [];
    for (let i = CAP - 1; i >= 0; i--) this._free.push(i);
  }

  _freeSlot(i) {
    this.slots[i] = null;
    this.mesh.setMatrixAt(i, this._zero);
    this._free.push(i);
    this._dirty = true;
  }

  spawn(type, x, z) {
    if (!this._free.length || !TYPES[type]) return;
    const i = this._free.pop();
    this.slots[i] = { type, x, z, life: 25, phase: rand(6.28) };
    this.mesh.setColorAt(i, this._col.set(TYPES[type].color));
    this.mesh.instanceColor.needsUpdate = true;
    this._dirty = true;
  }

  update(dt, nowReal) {
    const P = this.player.pos;
    let any = false;
    for (let i = 0; i < CAP; i++) {
      const s = this.slots[i];
      if (!s) continue;
      any = true;
      s.life -= dt;
      if (s.life <= 0) { this._freeSlot(i); continue; }
      const t = TYPES[s.type];
      const pulse = s.life < 5 ? (Math.sin(nowReal * 12) > 0 ? 1 : 0.4) : 1;
      this._dummy.position.set(s.x, 0.55 + Math.sin(nowReal * 2.2 + s.phase) * 0.12, s.z);
      this._dummy.rotation.set(0.35, nowReal * 1.6 + s.phase, 0.2, 'YXZ');
      this._dummy.scale.setScalar(t.size * pulse);
      this._dummy.updateMatrix();
      this.mesh.setMatrixAt(i, this._dummy.matrix);
      // pickup
      const dx = P.x - s.x, dz = P.z - s.z;
      if (dx * dx + dz * dz < 1.5 * 1.5 && !this.player.dead) {
        let taken = false;
        if (s.type === 'health') taken = this.player.heal(35);
        else if (s.type === 'rifleAmmo') { this.weapons.addReserve('rifle', 45); taken = true; }
        else if (s.type === 'shells') { this.weapons.addReserve('shotgun', 10); taken = true; }
        else if (s.type === 'grenade') { taken = this.grenades.add(1); }
        if (taken) {
          this.audio.pickup();
          this._freeSlot(i);
        }
      }
    }
    if (any || this._dirty) {
      this.mesh.instanceMatrix.needsUpdate = true;
      this._dirty = false;
    }
  }
}
