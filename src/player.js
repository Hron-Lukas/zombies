// Hráč: first-person pohyb, kolize s městem, skok, sprint, head-bob, regenerace.
import * as THREE from 'three';
import { clamp, damp, collideCircleXZ } from './utils.js';

const GRAVITY = 16.5;
const JUMP_V = 5.6;
const WALK = 4.7;
const SPRINT = 7.3;
const EYE = 1.66;

export class Player {
  constructor(city, audio) {
    this.city = city;
    this.audio = audio;
    this.pos = new THREE.Vector3(20, 0, 20);
    this.vel = new THREE.Vector3();
    this.vy = 0;
    this.grounded = true;
    this.yaw = Math.PI * 0.75;
    this.pitch = 0;
    this.hp = 100;
    this.maxHp = 100;
    // násobiče z vylepšení mezi vlnami
    this.speedMul = 1;
    this.healMul = 1;
    this.damageMul = 1;
    this.dead = false;
    this.invincible = false;
    this.time = 0;
    this.lastDamageAt = -99;
    this.bobPhase = 0;
    this.bobAmp = 0;
    this.sprintAmt = 0; // 0..1 pro rozšíření FOV při sprintu
    this._stepSign = 1;
    this.deathT = 0; // animace pádu po smrti

    // callbacky nastaví main
    this.onDamage = null;
    this.onDeath = null;
    this.onHeal = null;

    this._dir = new THREE.Vector3();
  }

  reset(spawn) {
    // Startovní bod dodává mapa (vždy čistá křižovatka), ať se hráč
    // po přepnutí mapy neobjeví uvnitř budovy.
    const s = spawn || { x: 20, z: 20, yaw: Math.PI * 0.75 };
    this.pos.set(s.x, 0, s.z);
    this.vel.set(0, 0, 0);
    this.vy = 0;
    this.grounded = true;
    this.yaw = s.yaw ?? Math.PI * 0.75;
    this.pitch = 0;
    this.maxHp = 100;
    this.hp = this.maxHp;
    this.speedMul = 1;
    this.healMul = 1;
    this.damageMul = 1;
    this.dead = false;
    this.invincible = false;
    this.time = 0;
    this.lastDamageAt = -99;
    this.bobPhase = 0;
    this.bobAmp = 0;
    this.sprintAmt = 0;
    this.deathT = 0;
  }

  // input: { fwd, back, left, right, sprint, jumpQueued, axisX?, axisY? }
  // axisX/axisY jsou analogový joystick (-1..1); když přijdou, mají přednost
  // před klávesami a rychlost jde plynule od nuly.
  update(dt, input) {
    this.time += dt;
    if (this.dead) {
      this.deathT = Math.min(1, this.deathT + dt * 1.4);
      return;
    }

    // směr pohybu vzhledem k yaw
    const analog = typeof input.axisX === 'number' && typeof input.axisY === 'number';
    let mx, mz, mag = 1;
    if (analog) {
      mx = input.axisX;
      mz = input.axisY;
      const a = Math.hypot(mx, mz);
      mag = Math.min(1, a);
      if (a > 0.0001) { mx /= a; mz /= a; }
    } else {
      mx = (input.right ? 1 : 0) - (input.left ? 1 : 0);
      mz = (input.fwd ? 1 : 0) - (input.back ? 1 : 0);
    }
    const len = Math.hypot(mx, mz);
    let targetX = 0, targetZ = 0;
    if (len > 0) {
      if (!analog) { mx /= len; mz /= len; }
      const sin = Math.sin(this.yaw), cos = Math.cos(this.yaw);
      // dopředu = (-sin, -cos) v mřížce three.js (kamera kouká do -z při yaw 0)
      const fx = -sin, fz = -cos;
      const rx = cos, rz = -sin;
      const speed = (input.sprint && mz > 0.2 ? SPRINT : WALK) * this.speedMul * mag;
      targetX = (fx * mz + rx * mx) * speed;
      targetZ = (fz * mz + rz * mx) * speed;
    }
    this.vel.x = damp(this.vel.x, targetX, 14, dt);
    this.vel.z = damp(this.vel.z, targetZ, 14, dt);

    // Rozšíření zorného pole při sprintu – jemný pocit zrychlení.
    const sprinting = input.sprint && mz > 0.2 && len > 0 && this.grounded && !this.dead;
    this.sprintAmt = damp(this.sprintAmt, sprinting ? 1 : 0, 6, dt);

    this.pos.x += this.vel.x * dt;
    this.pos.z += this.vel.z * dt;

    // skok / gravitace
    if (input.jumpQueued && this.grounded) {
      this.vy = JUMP_V;
      this.grounded = false;
    }
    this.vy -= GRAVITY * dt;
    this.pos.y += this.vy * dt;
    if (this.pos.y <= 0) { this.pos.y = 0; this.vy = 0; this.grounded = true; }

    // hranice mapy a kolize
    this.pos.x = clamp(this.pos.x, -108, 108);
    this.pos.z = clamp(this.pos.z, -108, 108);
    collideCircleXZ(this.pos, 0.5, this.city.colliders);

    // head-bob + kroky
    const hSpeed = Math.hypot(this.vel.x, this.vel.z);
    const targetAmp = this.grounded ? Math.min(hSpeed / SPRINT, 1) : 0;
    this.bobAmp = damp(this.bobAmp, targetAmp, 8, dt);
    this.bobPhase += dt * (1.9 * hSpeed + (hSpeed > 0.1 ? 1.5 : 0));
    const s = Math.sin(this.bobPhase * 2);
    if (this.grounded && hSpeed > 1.2 && this._stepSign > 0 && s < 0) {
      this.audio.footstep(input.sprint ? 1.4 : 0.8);
    }
    this._stepSign = s >= 0 ? 1 : -1;

    // pomalá regenerace po 6 s bez zásahu
    if (this.time - this.lastDamageAt > 6 && this.hp < this.maxHp) {
      this.hp = Math.min(this.maxHp, this.hp + 6 * dt);
      if (this.onHeal) this.onHeal(this.hp, this.maxHp);
    }
  }

  // Pozice očí včetně bobu (a pádu po smrti).
  getEyePos(out) {
    out = out || new THREE.Vector3();
    const bob = Math.sin(this.bobPhase * 2) * 0.042 * this.bobAmp;
    const eye = EYE - this.deathT * (EYE - 0.35);
    return out.set(this.pos.x, this.pos.y + eye + bob, this.pos.z);
  }

  damage(amount, fromPos) {
    if (this.dead || this.invincible) return;
    this.hp = Math.max(0, this.hp - amount * this.damageMul);
    this.lastDamageAt = this.time;
    if (this.onDamage) this.onDamage(amount, fromPos);
    if (this.hp <= 0) {
      this.dead = true;
      if (this.onDeath) this.onDeath();
    }
  }

  heal(amount) {
    if (this.dead) return false;
    if (this.hp >= this.maxHp) return false;
    this.hp = Math.min(this.maxHp, this.hp + amount * this.healMul);
    if (this.onHeal) this.onHeal(this.hp, this.maxHp);
    return true;
  }
}
