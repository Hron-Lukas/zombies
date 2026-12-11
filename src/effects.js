// Effects: particles (2 pairs – normal/additive), tracers, shell casings, blood decals,
// trauma shake and hit-stop. Everything that repeats runs through InstancedMesh.
// Shake and hit-stop never change the simulation – only the camera and time.
import * as THREE from 'three';
import { rand, clamp, pick } from './utils.js';

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _s = new THREE.Vector3();
const _p = new THREE.Vector3();
const _c = new THREE.Color();

class ParticlePool {
  constructor(scene, cap, blending) {
    this.cap = cap;
    this.mesh = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({
        blending, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      }),
      cap
    );
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 5;
    const c = new THREE.Color(1, 1, 1);
    for (let i = 0; i < cap; i++) this.mesh.setColorAt(i, c);
    this.free = [];
    for (let i = cap - 1; i >= 0; i--) {
      this.free.push(i);
      _m.makeScale(0, 0, 0);
      this.mesh.setMatrixAt(i, _m);
    }
    this.parts = new Array(cap).fill(null);
    scene.add(this.mesh);
  }

  spawn(pos, vel, { life = 0.5, size = 0.1, color = 0xffffff, gravity = 0, drag = 0, shrink = true }) {
    if (!this.free.length) return;
    const i = this.free.pop();
    this.parts[i] = { pos: pos.clone(), vel: vel.clone(), life, maxLife: life, size, gravity, drag, shrink };
    this.mesh.setColorAt(i, _c.set(color));
    this._colorsDirty = true;
  }

  update(dt, camera) {
    let any = false;
    for (let i = 0; i < this.cap; i++) {
      const p = this.parts[i];
      if (!p) continue;
      any = true;
      p.life -= dt;
      if (p.life <= 0) {
        this.parts[i] = null;
        this.free.push(i);
        _m.makeScale(0, 0, 0);
        this.mesh.setMatrixAt(i, _m);
        continue;
      }
      p.vel.y -= p.gravity * dt;
      if (p.drag) p.vel.multiplyScalar(Math.max(0, 1 - p.drag * dt));
      p.pos.addScaledVector(p.vel, dt);
      if (p.pos.y < 0.02 && p.vel.y < 0) { p.pos.y = 0.02; p.vel.y *= -0.25; p.vel.x *= 0.7; p.vel.z *= 0.7; }
      const t = p.life / p.maxLife;
      const s = p.shrink ? p.size * (0.35 + 0.65 * t) : p.size;
      _p.copy(p.pos);
      _q.copy(camera.quaternion);
      _s.set(s, s, s);
      _m.compose(_p, _q, _s);
      this.mesh.setMatrixAt(i, _m);
    }
    if (any) this.mesh.instanceMatrix.needsUpdate = true;
    if (this._colorsDirty) { this.mesh.instanceColor.needsUpdate = true; this._colorsDirty = false; }
  }
}

const TRACER_CAP = 24;
const SHELL_CAP = 40;
const DECAL_CAP = 48;

export class Effects {
  constructor(scene) {
    this.scene = scene;
    this.solid = new ParticlePool(scene, 220, THREE.NormalBlending);
    this.add = new ParticlePool(scene, 120, THREE.AdditiveBlending);

    this._dummy = new THREE.Object3D();
    this._euler = new THREE.Euler();
    this._qTmp = new THREE.Quaternion();
    this._qYaw = new THREE.Quaternion();
    this._qFlat = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
    this._axisY = new THREE.Vector3(0, 1, 0);
    this._zero = new THREE.Matrix4().makeScale(0, 0, 0);

    // ---------- tracers: one InstancedMesh instead of 20 separate meshes ----------
    const tracerGeo = new THREE.BoxGeometry(0.02, 0.02, 1);
    const tracerMat = new THREE.MeshBasicMaterial({
      color: 0xffd9a0, transparent: true, opacity: 0.65,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    this.tracerMesh = new THREE.InstancedMesh(tracerGeo, tracerMat, TRACER_CAP);
    this.tracerMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.tracerMesh.frustumCulled = false;
    this.tracerMesh.renderOrder = 6;
    this.tracerData = new Array(TRACER_CAP);
    for (let i = 0; i < TRACER_CAP; i++) {
      this.tracerData[i] = { life: 0 };
      this.tracerMesh.setMatrixAt(i, this._zero);
    }
    this._tracerNext = 0;
    this._tracerDirty = false;
    scene.add(this.tracerMesh);

    // ---------- shell casings: small brass boxes that bounce off the ground ----------
    this.shellMesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.022, 0.022, 0.055),
      new THREE.MeshStandardMaterial({ color: 0xc59a45, roughness: 0.38, metalness: 0.8 }),
      SHELL_CAP
    );
    this.shellMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.shellMesh.frustumCulled = false;
    this.shells = new Array(SHELL_CAP).fill(null);
    this._shellFree = [];
    for (let i = SHELL_CAP - 1; i >= 0; i--) {
      this._shellFree.push(i);
      this.shellMesh.setMatrixAt(i, this._zero);
    }
    this._shellDirty = false;
    this._sR = new THREE.Vector3();
    this._sU = new THREE.Vector3();
    this._sB = new THREE.Vector3();
    scene.add(this.shellMesh);

    // ---------- blood decals on the ground ----------
    this.decalMesh = new THREE.InstancedMesh(
      new THREE.CircleGeometry(0.5, 10),
      new THREE.MeshBasicMaterial({
        color: 0xffffff, transparent: true, opacity: 0.55, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      }),
      DECAL_CAP
    );
    this.decalMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.decalMesh.frustumCulled = false;
    this.decalMesh.renderOrder = 1;
    this.decalData = new Array(DECAL_CAP).fill(null);
    for (let i = 0; i < DECAL_CAP; i++) this.decalMesh.setMatrixAt(i, this._zero);
    this._decalI = 0;
    this._decalDirty = false;
    scene.add(this.decalMesh);

    // muzzle flash – sprite
    const cv = document.createElement('canvas');
    cv.width = cv.height = 64;
    const cx = cv.getContext('2d');
    const g = cx.createRadialGradient(32, 32, 2, 32, 32, 30);
    g.addColorStop(0, 'rgba(255,240,200,1)');
    g.addColorStop(0.35, 'rgba(255,170,70,0.85)');
    g.addColorStop(1, 'rgba(255,120,30,0)');
    cx.fillStyle = g;
    cx.fillRect(0, 0, 64, 64);
    this.flashTex = new THREE.CanvasTexture(cv);
    this.flashTex.colorSpace = THREE.SRGBColorSpace;

    // trauma shake
    this.trauma = 0;
    this.shakeStrength = 0.8; // adjustable 0..1
    this._t = 0;
    this.shakeOffset = new THREE.Vector3();
    this.shakeRoll = 0;

    // hit-stop
    this._hitStopId = 0;
    this._hitStopUntil = 0;
    this._hitStopScale = 1;

    // ---------- barrel explosion: flash, shockwave, fire ----------
    this.flashLight = new THREE.PointLight(0xff8a3c, 0, 30, 2);
    this.flashLight.visible = false;
    scene.add(this.flashLight);
    this._flashT = 0;
    this._flashMax = 260;
    this._shock = [];
    const ringGeo = new THREE.RingGeometry(0.82, 1.0, 40);
    for (let i = 0; i < 3; i++) {
      const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({
        color: 0xffb066, transparent: true, opacity: 0.9,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
      }));
      m.rotation.x = -Math.PI / 2;
      m.visible = false;
      m.renderOrder = 4;
      scene.add(m);
      this._shock.push({ mesh: m, life: 0, max: 0.42, size: 11 });
    }
    this._shockNext = 0;

    // reusable vectors
    this._v1 = new THREE.Vector3();
    this._v2 = new THREE.Vector3();
  }

  // ---------- shake ----------
  addTrauma(amount) {
    this.trauma = clamp(this.trauma + amount, 0, 1);
  }

  updateShake(dtReal) {
    this.trauma = Math.max(0, this.trauma - 1.35 * dtReal);
    const shake = this.trauma * this.trauma * this.shakeStrength;
    this._t += dtReal * 31;
    const t = this._t;
    this.shakeOffset.set(
      0.16 * shake * Math.sin(t * 1.7),
      0.13 * shake * Math.sin(t * 2.3 + 1.3),
      0
    );
    this.shakeRoll = 0.035 * shake * Math.sin(t * 1.1 + 0.6);
    if (this.trauma === 0) { this.shakeOffset.set(0, 0, 0); this.shakeRoll = 0; }
  }

  // ---------- hit-stop ----------
  hitStop(duration = 0.05, scale = 0.12) {
    // When a hit-stop is already running (a burst, an explosion chain), a new one does not stack –
    // otherwise automatic fire in a horde cluster would nearly stop the game.
    const now = performance.now() / 1000;
    if (now < this._hitStopUntil + 0.08) return this._hitStopId;
    this._hitStopId++;
    this._hitStopUntil = now + duration;
    this._hitStopScale = scale;
    return this._hitStopId;
  }

  // Returns the time scale for game logic (1 or slowed down during hit-stop).
  timeScaleNow(nowReal) {
    return nowReal < this._hitStopUntil ? this._hitStopScale : 1;
  }

  // ---------- explosion ----------
  // Fire, smoke, sparks, flash and a shockwave on the ground. Strength 0.6..1.4.
  explosion(pos, strength = 1) {
    this.flashLight.position.set(pos.x, pos.y + 1.1, pos.z);
    this.flashLight.intensity = this._flashMax * strength;
    this.flashLight.visible = true;
    this._flashT = 0.16;
    const s = this._shock[this._shockNext++ % this._shock.length];
    s.life = s.max;
    s.size = 11 * strength;
    s.mesh.position.set(pos.x, 0.06, pos.z);
    s.mesh.scale.setScalar(0.4);
    s.mesh.material.opacity = 0.92;
    s.mesh.visible = true;
    this.addTrauma(0.86 * strength);

    // fireball – additive particles fly from the center and fade quickly
    for (let i = 0; i < 34; i++) {
      const a = rand(Math.PI * 2), r = rand(0, 1);
      this.add.spawn(pos, this._v1.set(Math.cos(a) * r * 6.5, rand(1.5, 10), Math.sin(a) * r * 6.5), {
        life: rand(0.22, 0.62), size: rand(0.42, 1.15), gravity: -2.2, drag: 2.4,
        color: pick(['#ffd27a', '#ff9c3f', '#ff5a20', '#fff2c8']),
      });
    }
    // smoke rises and lingers longer – a readable column above the blast site
    for (let i = 0; i < 22; i++) {
      this.solid.spawn(pos, this._v1.set(rand(-2.4, 2.4), rand(1.0, 5.2), rand(-2.4, 2.4)), {
        life: rand(0.7, 1.7), size: rand(0.7, 1.7), gravity: -1.1, drag: 1.7,
        color: pick(['#2a2622', '#3a3430', '#1d1a18']),
      });
    }
    // sparks
    for (let i = 0; i < 18; i++) {
      this.add.spawn(pos, this._v1.set(rand(-8, 8), rand(2, 11), rand(-8, 8)), {
        life: rand(0.18, 0.5), size: rand(0.04, 0.1), gravity: 14, drag: 0.6,
        color: pick(['#ffd27a', '#ff9c3f', '#fff2c8']),
      });
    }
  }

  _updateExplosion(dtReal) {
    if (this._flashT > 0) {
      this._flashT -= dtReal;
      this.flashLight.intensity = Math.max(0, this._flashT / 0.16) * this._flashMax;
      if (this._flashT <= 0) {
        this.flashLight.visible = false;
        this.flashLight.intensity = 0;
      }
    }
    for (let i = 0; i < this._shock.length; i++) {
      const s = this._shock[i];
      if (s.life <= 0) continue;
      s.life -= dtReal;
      const p = 1 - Math.max(0, s.life) / s.max;
      s.mesh.scale.setScalar(0.4 + p * s.size);
      s.mesh.material.opacity = (1 - p) * 0.9;
      if (s.life <= 0) s.mesh.visible = false;
    }
  }

  // ---------- emitters ----------
  blood(point, n = 8, dir = null) {
    for (let i = 0; i < n; i++) {
      const v = this._v1.set(rand(-2.4, 2.4), rand(0.5, 3.4), rand(-2.4, 2.4));
      if (dir) v.addScaledVector(dir, rand(1.5, 4.5));
      this.solid.spawn(point, v, {
        life: rand(0.3, 0.65), size: rand(0.05, 0.14), gravity: 11, drag: 1.2,
        color: pick(['#7a1012', '#931416', '#5c0b0d', '#a81a1a']),
      });
    }
  }

  // A lasting blood pool under the corpse – it reads as "something happened here".
  bloodDecal(pos) {
    const i = this._decalI++ % DECAL_CAP;
    this.decalData[i] = {
      x: pos.x + rand(-0.5, 0.5),
      z: pos.z + rand(-0.5, 0.5),
      size: rand(0.55, 1.15),
      yaw: rand(Math.PI * 2),
      life: 18,
    };
    this.decalMesh.setColorAt(i, _c.set(pick(['#5c0e11', '#4a0b0e', '#6b1215', '#3d0a0c'])));
    this.decalMesh.instanceColor.needsUpdate = true;
  }

  dust(point, n = 6) {
    for (let i = 0; i < n; i++) {
      this.solid.spawn(point, this._v1.set(rand(-1.2, 1.2), rand(0.4, 1.8), rand(-1.2, 1.2)), {
        life: rand(0.35, 0.8), size: rand(0.08, 0.22), gravity: 1.4, drag: 2.4,
        color: pick(['#6a675f', '#7a766c', '#55534c']),
      });
    }
  }

  sparks(point, n = 4) {
    for (let i = 0; i < n; i++) {
      this.add.spawn(point, this._v1.set(rand(-3.5, 3.5), rand(0.5, 3), rand(-3.5, 3.5)), {
        life: rand(0.12, 0.3), size: rand(0.03, 0.07), gravity: 9, drag: 1,
        color: pick(['#ffd27a', '#ff9c3f', '#fff2c8']),
      });
    }
  }

  dirtBurst(point, n = 14) {
    for (let i = 0; i < n; i++) {
      this.solid.spawn(point, this._v1.set(rand(-2.6, 2.6), rand(1.5, 4.2), rand(-2.6, 2.6)), {
        life: rand(0.4, 0.9), size: rand(0.08, 0.2), gravity: 10, drag: 1.4,
        color: pick(['#4a3b2a', '#3a2f22', '#564534']),
      });
    }
  }

  muzzleSmoke(point, n = 3) {
    for (let i = 0; i < n; i++) {
      this.solid.spawn(point, this._v1.set(rand(-0.4, 0.4), rand(0.4, 1.1), rand(-0.4, 0.4)), {
        life: rand(0.3, 0.6), size: rand(0.1, 0.2), gravity: -0.6, drag: 2,
        color: '#8a8a88',
      });
    }
  }

  // --- tracers ---
  tracer(from, to) {
    const i = this._tracerNext++ % TRACER_CAP;
    const d = this.tracerData[i];
    d.life = 0.07;
    this._dummy.position.copy(from).add(to).multiplyScalar(0.5);
    this._dummy.lookAt(to);
    this._dummy.scale.set(1, 1, Math.max(from.distanceTo(to), 0.1));
    this._dummy.updateMatrix();
    this.tracerMesh.setMatrixAt(i, this._dummy.matrix);
    this._tracerDirty = true;
  }

  // --- shell casings ---
  ejectShell(pos, quat) {
    if (!this._shellFree.length) return;
    const i = this._shellFree.pop();
    this._sR.set(1, 0, 0).applyQuaternion(quat);
    this._sU.set(0, 1, 0).applyQuaternion(quat);
    this._sB.set(0, 0, 1).applyQuaternion(quat);
    const vel = new THREE.Vector3()
      .addScaledVector(this._sR, rand(1.6, 3.2))
      .addScaledVector(this._sU, rand(1.6, 2.9))
      .addScaledVector(this._sB, rand(0.2, 1.0));
    this.shells[i] = {
      pos: pos.clone(),
      vel,
      rot: new THREE.Euler(rand(6.28), rand(6.28), rand(6.28)),
      spin: new THREE.Vector3(rand(-16, 16), rand(-16, 16), rand(-16, 16)),
      life: rand(1.2, 2.0),
      rest: false,
    };
  }

  makeFlashSprite() {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({
        map: this.flashTex, transparent: true, blending: THREE.AdditiveBlending,
        depthWrite: false, side: THREE.DoubleSide,
      })
    );
    m.renderOrder = 6;
    m.visible = false;
    return m;
  }

  update(dt, camera) {
    this.solid.update(dt, camera);
    this.add.update(dt, camera);
    this._updateTracers(dt);
    this._updateShells(dt);
    this._updateDecals(dt);
    this._updateExplosion(dt);
  }

  _updateTracers(dt) {
    for (let i = 0; i < TRACER_CAP; i++) {
      const d = this.tracerData[i];
      if (d.life > 0) {
        d.life -= dt;
        if (d.life <= 0) {
          this.tracerMesh.setMatrixAt(i, this._zero);
          this._tracerDirty = true;
        }
      }
    }
    if (this._tracerDirty) {
      this.tracerMesh.instanceMatrix.needsUpdate = true;
      this._tracerDirty = false;
    }
  }

  _updateShells(dt) {
    let any = false;
    for (let i = 0; i < SHELL_CAP; i++) {
      const sh = this.shells[i];
      if (!sh) continue;
      any = true;
      sh.life -= dt;
      if (sh.life <= 0) {
        this.shells[i] = null;
        this._shellFree.push(i);
        this.shellMesh.setMatrixAt(i, this._zero);
        this._shellDirty = true;
        continue;
      }
      if (!sh.rest) {
        sh.vel.y -= 13 * dt;
        sh.pos.addScaledVector(sh.vel, dt);
        sh.rot.x += sh.spin.x * dt;
        sh.rot.y += sh.spin.y * dt;
        sh.rot.z += sh.spin.z * dt;
        if (sh.pos.y < 0.025) {
          sh.pos.y = 0.025;
          if (sh.vel.y < -1.1) {
            sh.vel.y *= -0.32;
            sh.vel.x *= 0.55;
            sh.vel.z *= 0.55;
            sh.spin.multiplyScalar(0.5);
          } else {
            sh.rest = true;
            sh.vel.set(0, 0, 0);
          }
        }
      }
      this._dummy.position.copy(sh.pos);
      this._dummy.rotation.copy(sh.rot);
      this._dummy.scale.setScalar(1);
      this._dummy.updateMatrix();
      this.shellMesh.setMatrixAt(i, this._dummy.matrix);
    }
    if (any || this._shellDirty) {
      this.shellMesh.instanceMatrix.needsUpdate = true;
      this._shellDirty = false;
    }
  }

  _updateDecals(dt) {
    let any = false;
    for (let i = 0; i < DECAL_CAP; i++) {
      const d = this.decalData[i];
      if (!d) continue;
      any = true;
      d.life -= dt;
      if (d.life <= 0) {
        this.decalData[i] = null;
        this.decalMesh.setMatrixAt(i, this._zero);
        this._decalDirty = true;
        continue;
      }
      const fade = Math.min(1, d.life / 4);
      const sc = d.size * (0.25 + 0.75 * fade);
      this._dummy.position.set(d.x, 0.018 + i * 0.00012, d.z);
      this._qYaw.setFromAxisAngle(this._axisY, d.yaw);
      this._qTmp.multiplyQuaternions(this._qYaw, this._qFlat);
      this._dummy.quaternion.copy(this._qTmp);
      this._dummy.scale.set(sc, sc, sc);
      this._dummy.updateMatrix();
      this.decalMesh.setMatrixAt(i, this._dummy.matrix);
    }
    if (any || this._decalDirty) {
      this.decalMesh.instanceMatrix.needsUpdate = true;
      this._decalDirty = false;
    }
  }
}

