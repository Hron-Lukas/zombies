// Weather: rain (LineSegments) and distant lightning with scene lighting and thunder.
// Drops are recycled around the camera, so the rain volume travels with the player.
import * as THREE from 'three';
import { rand } from './utils.js';

const COUNT = 1500;
const AREA = 52;
const TOP = 30;

export class Weather {
  constructor(scene, audio, count = COUNT) {
    this.scene = scene;
    this.audio = audio;
    this.count = count;

    this.x = new Float32Array(count);
    this.y = new Float32Array(count);
    this.z = new Float32Array(count);
    this.vy = new Float32Array(count);
    this.len = new Float32Array(count);
    this.arr = new Float32Array(count * 6);

    for (let i = 0; i < count; i++) this._respawn(i, 0, 0, true);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.arr, 3));
    const mat = new THREE.LineBasicMaterial({
      color: 0xaebfd4, transparent: true, opacity: 0.33,
      depthWrite: false, fog: true,
    });
    this.mesh = new THREE.LineSegments(geo, mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 2;
    scene.add(this.mesh);

    // lightning flash
    this.flashLight = new THREE.AmbientLight(0xc9d8ff, 0);
    scene.add(this.flashLight);
    this.baseBg = scene.background && scene.background.isColor
      ? scene.background.clone() : new THREE.Color(0x0c1018);
    this.baseFog = scene.fog ? scene.fog.color.clone() : this.baseBg.clone();
    this.flashColor = new THREE.Color(0xc9d6ea);

    this.windX = 2.1;
    this.windZ = 0.7;
    this._flash = 0;
    this._boltT = rand(6, 13);
    this.bolts = 0;
    // When motion is limited, also limit the flash intensity (photosensitivity).
    this.reduced = window.matchMedia
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  _respawn(i, cx, cz, initial) {
    this.x[i] = cx + rand(-AREA, AREA);
    this.z[i] = cz + rand(-AREA, AREA);
    this.y[i] = initial ? rand(0, TOP) : TOP - rand(0, 6);
    this.vy[i] = rand(16, 27);
    this.len[i] = rand(0.7, 1.8);
  }

  setBases(bgColor, fogColor) {
    if (bgColor) this.baseBg.copy(bgColor);
    if (fogColor) this.baseFog.copy(fogColor);
  }

  update(dt, camera) {
    const cx = camera.position.x, cz = camera.position.z;
    const a = this.arr;
    for (let i = 0; i < this.count; i++) {
      this.y[i] -= this.vy[i] * dt;
      this.x[i] += this.windX * dt;
      this.z[i] += this.windZ * dt;
      if (this.y[i] < -1.5) this._respawn(i, cx, cz, false);
      if (this.x[i] - cx > AREA) this.x[i] -= AREA * 2;
      else if (this.x[i] - cx < -AREA) this.x[i] += AREA * 2;
      if (this.z[i] - cz > AREA) this.z[i] -= AREA * 2;
      else if (this.z[i] - cz < -AREA) this.z[i] += AREA * 2;

      const o = i * 6;
      const x = this.x[i], y = this.y[i], z = this.z[i], l = this.len[i];
      a[o] = x; a[o + 1] = y; a[o + 2] = z;
      a[o + 3] = x - (this.windX / this.vy[i]) * l;
      a[o + 4] = y + l;
      a[o + 5] = z - (this.windZ / this.vy[i]) * l;
    }
    this.mesh.geometry.attributes.position.needsUpdate = true;

    // lightning + thunder
    this._boltT -= dt;
    if (this._boltT <= 0) {
      this._boltT = rand(9, 24);
      this._flash = 1;
      this.bolts++;
      this.audio.thunder(rand(0, 1));
    }
    if (this._flash > 0) {
      this._flash = Math.max(0, this._flash - dt * 2.4);
      const f = this._flash * this._flash;
      const amp = this.reduced ? 0.3 : 1;
      this.flashLight.intensity = f * 2.4 * amp;
      if (this.scene.background && this.scene.background.isColor) {
        this.scene.background.lerpColors(this.baseBg, this.flashColor, f * 0.55 * amp);
      }
      if (this.scene.fog) this.scene.fog.color.lerpColors(this.baseFog, this.flashColor, f * 0.6 * amp);
    } else if (this.flashLight.intensity > 0) {
      this.flashLight.intensity = 0;
      if (this.scene.background && this.scene.background.isColor) this.scene.background.copy(this.baseBg);
      if (this.scene.fog) this.scene.fog.color.copy(this.baseFog);
    }
  }
}
