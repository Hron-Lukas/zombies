// Weapons: data-driven definitions, hitscan shooting with a scheduled fire-rate clock
// pattern (survives low FPS), spread on a disc, recoil as a decaying offset,
// ADS with sensitivity scaling, reloading, weapon switching, viewmodels from boxes.
import * as THREE from 'three';
import { clamp, damp, lerp, rand, sampleDisc } from './utils.js';
import { platform } from './platform.js';

export const DEFS = [
  {
    id: 'pistol', name: 'PISTOL', auto: false,
    dmg: 34, head: 2.5, rate: 5.5, magSize: 12, reserveStart: Infinity,
    spreadBase: 0.8, bloom: 0.5, maxBloom: 2.6, kick: 0.012,
    reload: 1.15, adsFov: 60, pellets: 1, falloff: null,
    hip: [0.22, -0.21, -0.42], ads: [0, -0.148, -0.33],
  },
  {
    id: 'rifle', name: 'ASSAULT RIFLE', auto: true,
    dmg: 26, head: 2.4, rate: 9.5, magSize: 30, reserveStart: 120,
    spreadBase: 0.7, bloom: 0.42, maxBloom: 3.4, kick: 0.0085,
    reload: 1.7, adsFov: 55, pellets: 1, falloff: null,
    hip: [0.2, -0.185, -0.46], ads: [0, -0.13, -0.31],
  },
  {
    id: 'shotgun', name: 'SHOTGUN', auto: false,
    dmg: 16, head: 1.7, rate: 1.35, magSize: 6, reserveStart: 30,
    spreadBase: 3.4, bloom: 1.0, maxBloom: 2.2, kick: 0.05,
    reload: 2.2, adsFov: 62, pellets: 8,
    falloff: (d) => clamp(1 - (d - 8) / 26, 0.15, 1),
    hip: [0.21, -0.2, -0.5], ads: [0, -0.152, -0.38],
  },
];

const D2R = Math.PI / 180;

// ---------- viewmodels ----------
const matMetal = new THREE.MeshStandardMaterial({ color: 0x2b2e33, roughness: 0.55, metalness: 0.55 });
const matDark = new THREE.MeshStandardMaterial({ color: 0x17181c, roughness: 0.7, metalness: 0.3 });
const matWood = new THREE.MeshStandardMaterial({ color: 0x4a3524, roughness: 0.85, metalness: 0 });

function box(parent, w, h, d, x, y, z, mat) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || matMetal);
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}

// Under-barrel flashlight: a short body on a rail and a small lens.
// Also returns the mount to which the real light is attached in the constructor.
function addFlashlight(g, x, y, z) {
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.017, 0.021, 0.085, 10),
    matDark,
  );
  body.rotation.x = Math.PI / 2;
  body.position.set(x, y, z);
  g.add(body);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.021, 0.004, 6, 12), matMetal);
  ring.position.set(x, y, z - 0.044);
  g.add(ring);
  const lensMat = new THREE.MeshBasicMaterial({ color: 0xfff3cc, toneMapped: false });
  const lens = new THREE.Mesh(new THREE.SphereGeometry(0.017, 8, 6), lensMat);
  lens.position.set(x, y, z - 0.048);
  g.add(lens);
  const mount = new THREE.Object3D();
  mount.position.set(x, y, z - 0.052);
  g.add(mount);
  return { mount, lens };
}

function buildViewModel(id) {
  const g = new THREE.Group();
  let muzzleZ = -0.5;
  let flashX = 0, flashY = -0.065, flashZ = -0.18;
  if (id === 'pistol') {
    box(g, 0.05, 0.09, 0.26, 0, 0.02, -0.1);            // body
    box(g, 0.044, 0.05, 0.3, 0, 0.05, -0.12, matDark);   // slide
    box(g, 0.045, 0.13, 0.06, 0, -0.06, 0.0, matDark);   // grip
    muzzleZ = -0.28;
    flashY = -0.055; flashZ = -0.17;
  } else if (id === 'rifle') {
    box(g, 0.055, 0.085, 0.5, 0, 0, -0.18);              // body
    box(g, 0.04, 0.04, 0.34, 0, 0.005, -0.55, matDark);  // barrel
    box(g, 0.05, 0.16, 0.07, 0, -0.11, -0.06, matDark);  // magazine
    box(g, 0.05, 0.1, 0.18, 0, -0.03, 0.14, matDark);    // stock
    box(g, 0.02, 0.05, 0.02, 0, 0.07, -0.3, matDark);    // front sight
    muzzleZ = -0.74;
    flashY = -0.055; flashZ = -0.52;
  } else {
    box(g, 0.065, 0.075, 0.62, 0, 0.01, -0.2);           // barrel
    box(g, 0.055, 0.055, 0.3, 0, -0.06, -0.32, matWood); // pumpa
    box(g, 0.06, 0.11, 0.2, 0, -0.04, 0.16, matWood);    // stock
    box(g, 0.07, 0.07, 0.12, 0, 0.015, -0.02, matDark);
    muzzleZ = -0.53;
    flashY = -0.05; flashZ = -0.42;
  }
  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, 0.02, muzzleZ);
  g.add(muzzle);
  const flash = addFlashlight(g, flashX, flashY, flashZ);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return { group: g, muzzle, flash };
}

export class Weapons {
  constructor({ camera, scene, horde, city, effects, audio, hud, player, barrels, drones }) {
    this.camera = camera;
    this.scene = scene;
    this.horde = horde;
    this.city = city;
    this.effects = effects;
    this.audio = audio;
    this.hud = hud;
    this.player = player;
    this.barrels = barrels || null;
    this.drones = drones || null;

    this.state = DEFS.map((d) => ({ mag: d.magSize, reserve: d.reserveStart }));
    this.cur = 1; // start: assault rifle
    this.bloom = 0;
    this.recoilP = 0;
    this.recoilY = 0;
    this.nextShotAt = 0;
    this.reloadT = 0;
    this.reloadTotal = 0;
    this.switchT = 0;
    this.switchFrom = -1;
    this.pendingSwitch = -1;
    this.wasFiring = false;
    this.wantReload = false;
    this.wantSwitch = -1;
    this.adsAmount = 0;
    this.shotsFired = 0;
    this.shotsHit = 0;
    // multipliers from between-wave perks
    this.damageMul = 1;
    this.headMul = 1;
    this.reloadMul = 1;
    this.ammoMul = 1;

    this.raycaster = new THREE.Raycaster();
    this.raycaster.far = 140;

    // viewmodels attached to the camera
    this.root = new THREE.Group();
    camera.add(this.root);
    this.vms = DEFS.map((d) => {
      const vm = buildViewModel(d.id);
      vm.group.visible = false;
      this.root.add(vm.group);
      return vm;
    });
    this.vms[this.cur].group.visible = true;

    // Weapon flashlight: the real SpotLight runs from the active weapon's under-barrel mount,
    // so recoil and reloading move it too. It deliberately computes no shadows – one
    // extra shadow map would cost more than the whole beam and the city is open.
    this.flashlightOn = true;
    try {
      const saved = platform.getItem('mm_flash');
      if (saved !== null) this.flashlightOn = saved !== '0';
    } catch (err) { /* private mode */ }
    this.flashlight = new THREE.SpotLight(0xfff1d2, 440, 48, 0.44, 0.6, 1.35);
    this.flashlight.castShadow = false;
    this._attachFlashlight();
    this.setFlashlight(this.flashlightOn);

    // muzzle flash
    this.muzzleLight = new THREE.PointLight(0xffc46b, 0, 16, 2);
    scene.add(this.muzzleLight);
    this.flashSprite = effects.makeFlashSprite();
    scene.add(this.flashSprite);
    this.flashT = 0;

    this.refreshTargets();

    this._v1 = new THREE.Vector3();
    this._v2 = new THREE.Vector3();
    this._v3 = new THREE.Vector3();
    this._end = new THREE.Vector3();
    this.swayX = 0;
    this.swayY = 0;
    this.time = 0;
    this.updateHud();
  }

  get def() { return DEFS[this.cur]; }
  get st() { return this.state[this.cur]; }

  // Attaches the light to the current weapon and aims it slightly at the ground.
  _attachFlashlight() {
    const vm = this.vms[this.cur];
    vm.group.add(this.flashlight);
    vm.group.add(this.flashlight.target);
    const f = vm.flash.mount.position;
    this.flashlight.position.copy(f);
    this.flashlight.target.position.set(f.x, f.y - 0.5, f.z - 9);
    this.flashlight.visible = this.flashlightOn;
  }

  toggleFlashlight() {
    this.setFlashlight(!this.flashlightOn);
    if (this.audio.flashClick) this.audio.flashClick(this.flashlightOn);
    return this.flashlightOn;
  }

  setFlashlight(on) {
    this.flashlightOn = !!on;
    if (this.flashlight) this.flashlight.visible = this.flashlightOn;
    for (const vm of this.vms) {
      if (vm.flash && vm.flash.lens) {
        vm.flash.lens.material.color.setHex(this.flashlightOn ? 0xfff3cc : 0x2a2418);
      }
    }
    if (this.hud.setFlash) this.hud.setFlash(this.flashlightOn);
    try { platform.setItem('mm_flash', this.flashlightOn ? '1' : '0'); } catch (err) { /* private mode */ }
  }

  reset() {
    this.state = DEFS.map((d) => ({ mag: d.magSize, reserve: d.reserveStart }));
    this.cur = 1;
    this.bloom = 0; this.recoilP = 0; this.recoilY = 0;
    this.nextShotAt = 0; this.reloadT = 0; this.switchT = 0;
    this.pendingSwitch = -1; this.wasFiring = false;
    this.adsAmount = 0; this.shotsFired = 0; this.shotsHit = 0;
    this.damageMul = 1; this.headMul = 1; this.reloadMul = 1; this.ammoMul = 1;
    this.vms.forEach((vm, i) => (vm.group.visible = i === this.cur));
    this._attachFlashlight();
    this.updateHud();
  }

  updateHud() {
    const d = this.def, s = this.st;
    this.hud.setAmmo(s.mag, s.reserve, d.name);
  }

  // called by main on mouse movement – for weapon sway
  addSway(dx, dy) {
    this.swayX = clamp(this.swayX + dx * 0.0004, -0.05, 0.05);
    this.swayY = clamp(this.swayY + dy * 0.0004, -0.04, 0.04);
  }

  addReserve(id, amount) {
    const i = DEFS.findIndex((d) => d.id === id);
    if (i < 0) return;
    const s = this.state[i];
    if (s.reserve === Infinity) return;
    s.reserve = Math.min(999, s.reserve + Math.round(amount * this.ammoMul));
    this.updateHud();
  }

  magLowTotal() {
    return this.state[1].reserve + this.state[1].mag;
  }

  // input: { firing, ads, movement (0..1) }
  // The raycast targets hold the live city. After a map rebuild (new meshes) the
  // list must be refreshed, otherwise bullets would pass through walls without a hit.
  refreshTargets() {
    this.targets = [...this.horde.hitMeshes, ...this.city.hitMeshes];
    if (this.drones) this.targets.push(this.drones.hull);
    if (this.barrels) this.targets.push(this.barrels.mesh);
  }

  update(dt, dtReal, input, nowReal) {
    this.time += dt;
    const d = this.def, s = this.st;

    // ADS
    const wantAds = input.ads && this.reloadT <= 0 && this.switchT <= 0;
    this.adsAmount = damp(this.adsAmount, wantAds ? 1 : 0, 11, dtReal);

    // bloom and recoil decay
    this.bloom = Math.max(0, this.bloom - 7 * dt);
    this.recoilP = damp(this.recoilP, 0, 10, dtReal);
    this.recoilY = damp(this.recoilY, 0, 10, dtReal);
    this.swayX = damp(this.swayX, 0, 7, dtReal);
    this.swayY = damp(this.swayY, 0, 7, dtReal);

    // reloading
    if (this.reloadT > 0) {
      this.reloadT -= dt;
      if (this.reloadT <= 0) {
        const need = d.magSize - s.mag;
        const take = s.reserve === Infinity ? need : Math.min(need, s.reserve);
        s.mag += take;
        if (s.reserve !== Infinity) s.reserve -= take;
        this.updateHud();
      }
    } else if (this.wantReload && s.mag < d.magSize && (s.reserve > 0 || s.reserve === Infinity)) {
      this.startReload();
    }
    this.wantReload = false;

    // weapon switch
    if (this.wantSwitch >= 0 && this.wantSwitch !== this.cur) {
      this.pendingSwitch = this.wantSwitch;
      this.switchT = 0.42;
      this.switchFrom = this.cur;
      this.reloadT = 0; // the reload is interrupted
      this.audio.dryFire();
    }
    this.wantSwitch = -1;
    if (this.switchT > 0) {
      this.switchT -= dt;
      if (this.switchT <= 0.21 && this.pendingSwitch >= 0) {
        this.vms[this.cur].group.visible = false;
        this.cur = this.pendingSwitch;
        this.pendingSwitch = -1;
        this.vms[this.cur].group.visible = true;
        this._attachFlashlight();
        this.updateHud();
      }
      if (this.switchT < 0) this.switchT = 0;
    }

    // ---- shooting (scheduled clock pattern) ----
    const canFire = this.reloadT <= 0 && this.switchT <= 0;
    const trigger = input.firing && canFire;
    const semiEdge = trigger && !this.wasFiring;
    this.wasFiring = trigger;

    if (trigger && s.mag <= 0) {
      if (semiEdge) {
        this.audio.dryFire();
        if (s.reserve > 0 || s.reserve === Infinity) this.startReload();
      }
    } else if (trigger && (d.auto || semiEdge)) {
      const interval = 1 / d.rate;
      if (this.nextShotAt < nowReal - interval) this.nextShotAt = nowReal;
      let guard = 0;
      while (this.nextShotAt <= nowReal && s.mag > 0 && guard++ < 8) {
        this.fireOne(input);
        this.nextShotAt += interval;
      }
    } else if (!input.firing) {
      if (nowReal - this.nextShotAt > 0.4) this.nextShotAt = nowReal;
    }

    // ---- viewmodel animation ----
    const vm = this.vms[this.cur].group;
    const hip = d.hip, ads = d.ads;
    const a = this.adsAmount;
    let px = lerp(hip[0], ads[0], a);
    let py = lerp(hip[1], ads[1], a);
    let pz = lerp(hip[2], ads[2], a);
    // walking bob
    const bob = this.player.bobAmp;
    px += Math.cos(this.player.bobPhase) * 0.011 * bob * (1 - a * 0.8);
    py += Math.sin(this.player.bobPhase * 2) * 0.009 * bob * (1 - a * 0.8);
    // sway from mouse movement
    px += this.swayX * (1 - a * 0.7);
    py += this.swayY * (1 - a * 0.7);
    // reloading – tilt down
    if (this.reloadT > 0) {
      const pr = 1 - this.reloadT / Math.max(this.reloadTotal, 0.001);
      const dip = Math.sin(pr * Math.PI);
      py -= dip * 0.12;
      vm.rotation.x = dip * 0.55;
    } else if (this.switchT > 0) {
      const pr = this.switchT / 0.42;
      py -= Math.sin(pr * Math.PI) * 0.22;
      vm.rotation.x = Math.sin(pr * Math.PI) * 0.7;
    } else {
      vm.rotation.x = damp(vm.rotation.x, 0, 12, dtReal);
    }
    // slight spread-style motion from recoil
    vm.position.set(px, py + this.recoilP * 0.6, pz + this.recoilP * 0.35);

    // muzzle flash
    if (this.flashT > 0) {
      this.flashT -= dtReal;
      this.muzzleLight.intensity = Math.max(0, this.flashT / 0.05) * 55;
      this.flashSprite.visible = this.flashT > 0;
      if (this.flashT <= 0) this.muzzleLight.intensity = 0;
    }
  }

  startReload() {
    if (this.reloadT > 0 || this.switchT > 0) return;
    const d = this.def, s = this.st;
    if (s.mag >= d.magSize) return;
    if (s.reserve <= 0 && s.reserve !== Infinity) return;
    // reloadMul < 1 = faster reload from a perk
    this.reloadT = d.reload * this.reloadMul;
    this.reloadTotal = this.reloadT;
    this.audio.reloadSeq(d.id);
  }

  muzzleWorld(out) {
    this.vms[this.cur].muzzle.getWorldPosition(out);
    return out;
  }

  fireOne(input) {
    const d = this.def, s = this.st;
    s.mag--;
    this.shotsFired++;
    this.updateHud();

    // spread: base + bloom, ADS reduces it, movement adds to it
    const spreadDeg = (d.spreadBase + this.bloom) * (1 - this.adsAmount * 0.65)
      + input.movement * 1.1 * (1 - this.adsAmount * 0.5);
    this.bloom = Math.min(d.maxBloom, this.bloom + d.bloom);
    const spread = spreadDeg * D2R;

    // recoil – an offset, not a write into the look angle
    this.recoilP += d.kick * rand(0.85, 1.2);
    this.recoilY += (Math.random() - 0.5) * d.kick * 0.6;

    this.audio.shot(d.id);
    this.effects.addTrauma(d.id === 'shotgun' ? 0.22 : 0.1);

    // flash
    const mzl = this.muzzleWorld(this._v3);
    this.muzzleLight.position.copy(mzl);
    this.muzzleLight.intensity = 55;
    this.flashT = 0.05;
    this.flashSprite.position.copy(mzl);
    this.flashSprite.quaternion.copy(this.camera.quaternion);
    this.flashSprite.rotateZ(rand(Math.PI * 2));
    const fs = d.id === 'shotgun' ? 0.42 : 0.26;
    this.flashSprite.scale.set(fs, fs, fs);
    this.flashSprite.visible = true;
    this.effects.muzzleSmoke(mzl, 2);

    const origin = this.camera.getWorldPosition(this._v1);
    const camQ = this.camera.quaternion;
    // ejected shell casing (instanced, bounces off the ground)
    this.effects.ejectShell(mzl, camQ);
    let anyHit = false;
    const hitsByZombie = new Map();

    for (let p = 0; p < d.pellets; p++) {
      const [ox, oy] = sampleDisc(spread);
      const dir = this._v2.set(ox, oy, -1).normalize().applyQuaternion(camQ).normalize();
      this.raycaster.set(origin, dir);
      const hits = this.raycaster.intersectObjects(this.targets, false);

      let hit = null, zombie = null, isHead = false;
      for (const h of hits) {
        if (h.object.userData && h.object.userData.part) {
          const z = this.horde.zombies[h.instanceId];
          if (z && z.state !== 'dead' && z.state !== 'dying' && z.state !== 'rise') {
            hit = h; zombie = z; isHead = h.object.userData.part === 'head';
            break;
          }
        } else {
          hit = h;
          break;
        }
      }

      const endPoint = this._end;
      if (hit) {
        endPoint.copy(hit.point);
        const dist = hit.distance;
        const barrel = hit.object.userData && hit.object.userData.barrels;
        if (barrel) {
          // Barrel hit: sparks, sound and explosion. The rest of the pellet is consumed.
          this.effects.sparks(hit.point, 4);
          this.audio.impactDirt(clamp(1 - dist / 50, 0.2, 1), 0);
          barrel.hit(hit.instanceId, hit.point);
        } else if (hit.object.userData && hit.object.userData.drone && this.drones) {
          // The drone is a small, nimble target – a hit sparks and chips its hull.
          const res = this.drones.hit(hit.instanceId, d.dmg * this.damageMul, hit.point, dir);
          if (res) {
            anyHit = true;
            this.effects.sparks(hit.point, res === 'kill' ? 9 : 4);
            this.audio.impactDirt(clamp(1 - dist / 50, 0.2, 1), 0);
            this.hud.hitmarker(false, res === 'kill');
          }
        } else if (zombie) {
          let dmg = d.dmg * this.damageMul * (isHead ? d.head * this.headMul : 1);
          if (d.falloff) dmg *= d.falloff(dist);
          anyHit = true;
          // The shotgun pours several pellets into one zombie – we send
          // one summed number to the HUD, not eight overlapping ones.
          const acc = hitsByZombie.get(zombie);
          if (acc) {
            acc.dmg += dmg;
            acc.head = acc.head || isHead;
            acc.point.copy(hit.point);
          } else {
            hitsByZombie.set(zombie, {
              dmg, head: isHead, kill: false, point: hit.point.clone(),
            });
          }
          const res = this.horde.damage(zombie, dmg, isHead, hit.point, dir);
          this.effects.blood(hit.point, isHead ? 10 : 6, dir);
          if (res === 'kill') {
            const a = hitsByZombie.get(zombie);
            if (a) a.kill = true;
            this.hud.hitmarker(isHead, true);
            // brief time hold – a hit has weight, especially a headshot
            this.effects.hitStop(isHead ? 0.055 : 0.038, 0.3);
          } else {
            this.hud.hitmarker(isHead, false);
          }
          if (isHead) this.audio.headshotHit(1, 0);
          else this.audio.fleshHit(1, 0);
        } else {
          this.effects.dust(hit.point, 4);
          this.effects.sparks(hit.point, 2);
          this.audio.impactDirt(clamp(1 - dist / 50, 0.2, 1), 0);
        }
      } else {
        endPoint.copy(origin).addScaledVector(dir, 90);
      }
      this.effects.tracer(mzl, endPoint);
    }
    if (anyHit) this.shotsHit++;

    // floating damage numbers – readable feedback of how much a bullet took off
    for (const acc of hitsByZombie.values()) {
      if (this.hud.hitNumber) {
        this.hud.hitNumber(acc.point, acc.dmg, { head: acc.head, kill: acc.kill });
      }
    }

    // empty magazine -> auto reload
    if (s.mag === 0 && (s.reserve > 0 || s.reserve === Infinity)) this.startReload();
  }
}
