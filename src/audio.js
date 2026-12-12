import * as THREE from 'three';
import { clamp } from './utils.js';

// Procedural audio via WebAudio – no files, everything synthesized.
// Mix: master -> compressor -> output. SFX / ambient / music have their own buses
// so they can be ducked and the adaptive drone does not disturb the gunfire.
// Reverb is one shared send from a procedural impulse (city echo).
export class AudioSys {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.sfx = null;
    this.ambient = null;
    this.music = null;
    this.droneBus = null;
    this.volume = 0.8;
    this.muted = false;
    this.externalMuted = false; // CrazyGames muteAudio setting
    this.adMuted = false;       // muted while a video ad is playing
    this._threat = -1;
    this._boss = false;
    this._ambientBase = 0.8;

    // iOS suspends the context when the app is backgrounded or interrupted by a
    // call. A visibility listener is not enough; resume on a real touch/click.
    const resume = () => {
      if (!this.ctx || this.ctx.state !== 'suspended') return;
      const p = this.ctx.resume();
      if (p && p.catch) p.catch(() => {});
    };
    document.addEventListener('touchend', resume, { passive: true });
    document.addEventListener('click', resume);
  }

  // Must be called only after a user gesture (click on Start).
  init() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    const comp = this.ctx.createDynamicsCompressor();
    comp.threshold.value = -24;
    comp.ratio.value = 4;
    comp.attack.value = 0.003;
    comp.release.value = 0.25;
    comp.connect(this.ctx.destination);
    this.master = this.ctx.createGain();
    this.master.gain.value = this._isMuted() ? 0 : this.volume;
    this.master.connect(comp);

    // ---- buses ----
    this.sfx = this.ctx.createGain();
    this.sfx.gain.value = 1;
    this.sfx.connect(this.master);
    this.ambient = this.ctx.createGain();
    this.ambient.gain.value = this._ambientBase;
    this.ambient.connect(this.master);
    this.music = this.ctx.createGain();
    this.music.gain.value = 1;
    this.music.connect(this.master);
    this.droneBus = this.ctx.createGain();
    this.droneBus.gain.value = 0;
    this.droneBus.connect(this.music);

    // ---- city reverb (send from SFX) ----
    const conv = this.ctx.createConvolver();
    conv.buffer = this._impulse(1.4, 2.4);
    const revLP = this.ctx.createBiquadFilter();
    revLP.type = 'lowpass';
    revLP.frequency.value = 3400;
    const wet = this.ctx.createGain();
    wet.gain.value = 0.16;
    this.sfx.connect(wet);
    wet.connect(conv);
    conv.connect(revLP);
    revLP.connect(this.master);

    const len = this.ctx.sampleRate;
    this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;

    this._wind();
    this._rain();
    this._drone();
  }

  // Impulse for the convolver: decaying noise with slight high-frequency damping.
  _impulse(seconds, decay) {
    const rate = this.ctx.sampleRate;
    const len = Math.max(1, Math.floor(rate * seconds));
    const buf = this.ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const t = i / len;
        lp += ((Math.random() * 2 - 1) - lp) * 0.32;
        d[i] = lp * Math.pow(1 - t, decay);
      }
    }
    return buf;
  }

  _isMuted() {
    return this.muted || this.externalMuted || this.adMuted;
  }
  _applyGain() {
    if (!this.master) return;
    this.master.gain.value = this._isMuted() ? 0 : this.volume;
  }
  setVolume(v) {
    this.volume = v;
    this._applyGain();
  }
  toggleMute() {
    this.muted = !this.muted;
    this._applyGain();
    return this._isMuted();
  }
  // Platform mute (CrazyGames settings.muteAudio) wins over the in-game toggle.
  setExternalMute(on) {
    this.externalMuted = !!on;
    this._applyGain();
  }
  // Video ads have their own audio; silence the game only while one plays.
  setAdMute(on) {
    this.adMuted = !!on;
    this._applyGain();
  }

  // Temporary ducking of ambient and music (boss roar, wave, death); SFX stays clear.
  duck(amount = 0.4, dur = 1.2) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const a = clamp(amount, 0.05, 1);
    this.ambient.gain.cancelScheduledValues(now);
    this.music.gain.cancelScheduledValues(now);
    this.ambient.gain.setTargetAtTime(this._ambientBase * a, now, 0.05);
    this.music.gain.setTargetAtTime(a, now, 0.05);
    this.ambient.gain.setTargetAtTime(this._ambientBase, now + dur, 0.35);
    this.music.gain.setTargetAtTime(1, now + dur, 0.35);
  }

  // Adaptive threat: 0..1 based on nearby zombies; the boss adds a bass layer.
  setThreat(level, boss = false) {
    if (!this.ctx) return;
    const v = clamp(level, 0, 1);
    const target = v * (boss ? 0.26 : 0.18);
    const now = this.ctx.currentTime;
    if (Math.abs(target - this._threat) > 0.004) {
      this._threat = target;
      this.droneBus.gain.setTargetAtTime(target, now, 0.55);
    }
    if (boss !== this._boss) {
      this._boss = boss;
      this._droneFilter.frequency.setTargetAtTime(boss ? 420 : 240, now, 0.6);
    }
  }

  _noiseSrc() {
    const s = this.ctx.createBufferSource();
    s.buffer = this.noise;
    s.loop = true;
    s.playbackRate.value = 0.8 + Math.random() * 0.4;
    return s;
  }

  _burst({ dur = 0.1, peak = 0.5, filter = 'lowpass', f0 = 3000, f1 = 300, q = 1, pan = 0, when = 0, lp = 0, bus = null }) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + when;
    const src = this._noiseSrc();
    const f = this.ctx.createBiquadFilter();
    f.type = filter;
    f.Q.value = q;
    f.frequency.setValueAtTime(f0, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(f1, 30), t + dur);
    let tail = f;
    if (lp > 0) {
      const l = this.ctx.createBiquadFilter();
      l.type = 'lowpass';
      l.frequency.value = lp;
      f.connect(l);
      tail = l;
    }
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const p = this.ctx.createStereoPanner();
    p.pan.value = pan;
    src.connect(f);
    tail.connect(g);
    g.connect(p).connect(bus || this.sfx);
    src.start(t);
    src.stop(t + dur + 0.05);
  }

  _tone({ type = 'sine', f0 = 200, f1 = 60, dur = 0.2, peak = 0.3, pan = 0, when = 0, lp = 0, bus = null }) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + when;
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(f1, 20), t + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const p = this.ctx.createStereoPanner();
    p.pan.value = pan;
    if (lp > 0) {
      const l = this.ctx.createBiquadFilter();
      l.type = 'lowpass';
      l.frequency.value = lp;
      o.connect(l).connect(g).connect(p).connect(bus || this.sfx);
    } else {
      o.connect(g).connect(p).connect(bus || this.sfx);
    }
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  // ---- specific sounds ----
  shot(kind) {
    if (!this.ctx) return;
    if (kind === 'pistol') {
      this._burst({ dur: 0.09, peak: 0.55, f0: 5200, f1: 500 });
      this._tone({ type: 'square', f0: 320, f1: 90, dur: 0.06, peak: 0.18 });
    } else if (kind === 'rifle') {
      this._burst({ dur: 0.11, peak: 0.6, f0: 4200, f1: 350 });
      this._tone({ type: 'square', f0: 240, f1: 70, dur: 0.08, peak: 0.22 });
      this._burst({ dur: 0.05, peak: 0.25, f0: 8000, f1: 2000, when: 0.03 });
    } else {
      // shotgun – a deep thump
      this._burst({ dur: 0.28, peak: 0.75, f0: 2400, f1: 120 });
      this._tone({ type: 'sine', f0: 95, f1: 38, dur: 0.3, peak: 0.5 });
      this._burst({ dur: 0.06, peak: 0.3, f0: 7000, f1: 2500 });
    }
  }

  dryFire() {
    this._burst({ dur: 0.03, peak: 0.11, filter: 'highpass', f0: 2000, f1: 3000 });
  }

  // Grenade throw – a short rustle of metal and air.
  grenadeThrow() {
    if (!this.ctx) return;
    this._burst({ dur: 0.1, peak: 0.06, filter: 'bandpass', q: 1.1, f0: 1400, f1: 500 });
    this._tone({ type: 'sine', f0: 260, f1: 150, dur: 0.09, peak: 0.025 });
  }

  reloadSeq(kind) {
    if (!this.ctx) return;
    const n = kind === 'shotgun' ? 4 : 3;
    for (let i = 0; i < n; i++) {
      const when = (i / n) * 0.85 + 0.05;
      this._burst({ dur: 0.035, peak: 0.09, filter: 'bandpass', f0: 1800 + i * 500, f1: 900, q: 6, when });
      this._tone({ type: 'square', f0: 700 + i * 120, f1: 300, dur: 0.03, peak: 0.03, when });
    }
  }

  fleshHit(vol = 1, pan = 0) {
    this._burst({ dur: 0.09, peak: 0.22 * vol, f0: 900, f1: 150, pan });
    this._tone({ type: 'sine', f0: 170, f1: 55, dur: 0.1, peak: 0.13 * vol, pan });
  }

  headshotHit(vol = 1, pan = 0) {
    this._burst({ dur: 0.05, peak: 0.2 * vol, filter: 'highpass', f0: 2500, f1: 4000, pan });
    this._burst({ dur: 0.12, peak: 0.23 * vol, f0: 700, f1: 120, pan });
    this._tone({ type: 'sine', f0: 140, f1: 45, dur: 0.14, peak: 0.16 * vol, pan });
  }

  impactDirt(vol = 1, pan = 0, cutoff = 12000) {
    this._burst({ dur: 0.06, peak: 0.1 * vol, f0: 1400, f1: 300, pan, lp: cutoff });
  }

  growl(vol = 1, pan = 0, cutoff = 12000) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const dur = 0.5 + Math.random() * 0.6;
    const o = this.ctx.createOscillator();
    o.type = 'sawtooth';
    const base = 55 + Math.random() * 55;
    o.frequency.setValueAtTime(base, t);
    o.frequency.linearRampToValueAtTime(base * (0.6 + Math.random() * 0.5), t + dur);
    const lfo = this.ctx.createOscillator();
    lfo.frequency.value = 5 + Math.random() * 6;
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.value = base * 0.25;
    lfo.connect(lfoGain).connect(o.frequency);
    const f = this.ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 220 + Math.random() * 200;
    f.Q.value = 1.4;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = cutoff;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.18 * vol, t + 0.1);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const p = this.ctx.createStereoPanner();
    p.pan.value = pan;
    o.connect(f);
    f.connect(lp);
    lp.connect(g).connect(p).connect(this.sfx);
    o.start(t); lfo.start(t);
    o.stop(t + dur + 0.05); lfo.stop(t + dur + 0.05);
    this._burst({ dur: dur * 0.8, peak: 0.035 * vol, f0: 600, f1: 200, pan, lp: cutoff });
  }

  zombieDeath(vol = 1, pan = 0, cutoff = 12000) {
    this._tone({ type: 'sawtooth', f0: 150, f1: 40, dur: 0.55, peak: 0.16 * vol, pan, lp: cutoff });
    this._burst({ dur: 0.4, peak: 0.1 * vol, f0: 500, f1: 100, pan, lp: cutoff });
  }

  bite(vol = 1) {
    this._burst({ dur: 0.07, peak: 0.24 * vol, f0: 1200, f1: 200 });
    this._tone({ type: 'sawtooth', f0: 180, f1: 60, dur: 0.18, peak: 0.15 * vol });
  }

  playerHurt() {
    this._tone({ type: 'sawtooth', f0: 150, f1: 65, dur: 0.22, peak: 0.19 });
    this._burst({ dur: 0.15, peak: 0.16, f0: 700, f1: 150 });
  }

  playerDeath() {
    this.duck(0.15, 2.4);
    this._tone({ type: 'sawtooth', f0: 120, f1: 30, dur: 1.4, peak: 0.22 });
    this._burst({ dur: 1.0, peak: 0.13, f0: 400, f1: 60 });
  }

  heartbeat() {
    this._tone({ type: 'sine', f0: 62, f1: 40, dur: 0.12, peak: 0.3 });
    this._tone({ type: 'sine', f0: 55, f1: 35, dur: 0.12, peak: 0.22, when: 0.18 });
  }

  footstep(vol = 1) {
    this._burst({ dur: 0.06, peak: 0.035 * vol, f0: 500, f1: 120 });
  }

  pickup() {
    this._tone({ type: 'sine', f0: 620, f1: 940, dur: 0.12, peak: 0.1 });
    this._tone({ type: 'sine', f0: 940, f1: 1240, dur: 0.1, peak: 0.06, when: 0.09 });
  }

  waveHorn() {
    this.duck(0.45, 2.0);
    this._tone({ type: 'sawtooth', f0: 52, f1: 50, dur: 2.4, peak: 0.12 });
    this._tone({ type: 'sawtooth', f0: 55.5, f1: 53, dur: 2.4, peak: 0.095 });
    this._burst({ dur: 2.0, peak: 0.05, f0: 300, f1: 120 });
  }

  // A short stinger after clearing a wave – relief, not a fanfare.
  waveClear() {
    this.duck(0.5, 1.8);
    [110, 138.6, 164.8, 220].forEach((f, i) => {
      this._tone({ type: 'sine', f0: f, f1: f * 0.998, dur: 2.3, peak: 0.05, when: i * 0.06 });
    });
    this._tone({ type: 'sine', f0: 55, f1: 50, dur: 2.5, peak: 0.09 });
  }

  uiStart() {
    this.duck(0.5, 1.0);
    this._tone({ type: 'sine', f0: 90, f1: 220, dur: 0.5, peak: 0.1 });
    this._burst({ dur: 0.5, peak: 0.065, f0: 800, f1: 200 });
  }

  zombieRise(vol = 1, pan = 0, cutoff = 12000) {
    this._burst({ dur: 0.5, peak: 0.13 * vol, f0: 350, f1: 70, pan, lp: cutoff });
  }

  // Thunder: distance 0 = near, 1 = far. A longer delay and a quieter boom.
  thunder(distance = 0.4) {
    if (!this.ctx) return;
    const when = 0.12 + distance * 1.5;
    const peak = 0.2 / (1 + distance * 1.6);
    this._burst({ dur: 1.4 + distance, peak, f0: 300, f1: 48, q: 0.8, when });
    this._tone({ type: 'sine', f0: 46, f1: 26, dur: 1.8 + distance, peak: peak * 0.8, when });
  }

  bossRoar() {
    this.duck(0.3, 1.9);
    this._tone({ type: 'sawtooth', f0: 72, f1: 32, dur: 1.5, peak: 0.22 });
    this._tone({ type: 'square', f0: 54, f1: 29, dur: 1.3, peak: 0.12, when: 0.04 });
    this._burst({ dur: 1.1, peak: 0.12, f0: 520, f1: 70 });
  }

  bossDeath() {
    this.duck(0.2, 2.6);
    this._tone({ type: 'sawtooth', f0: 60, f1: 20, dur: 1.8, peak: 0.22 });
    this._burst({ dur: 1.5, peak: 0.16, f0: 700, f1: 60 });
    this._tone({ type: 'sine', f0: 40, f1: 22, dur: 2.0, peak: 0.17, when: 0.1 });
  }

  // Barrel explosion: a short sharp crack, a deep boom and a lingering rumble.
  explosion(pos, camera) {
    if (!this.ctx) return;
    const sp = spatialParams(pos, camera);
    const v = sp.vol;
    this.duck(0.42, 0.9);
    this._burst({ dur: 0.85, peak: 0.42 * v, f0: 1900, f1: 42, q: 0.7, pan: sp.pan, lp: sp.cutoff });
    this._tone({ type: 'sine', f0: 98, f1: 26, dur: 0.78, peak: 0.36 * v, pan: sp.pan });
    this._burst({ dur: 0.22, peak: 0.24 * v, f0: 7200, f1: 800, pan: sp.pan });
    this._burst({ dur: 0.55, peak: 0.11 * v, f0: 420, f1: 55, pan: sp.pan, when: 0.08 });
  }

  // Flashlight switch click – short, dry, no echo.
  flashClick(on) {
    if (!this.ctx) return;
    this._burst({ filter: 'highpass', dur: 0.035, peak: 0.11, f0: on ? 2800 : 1900, f1: on ? 1500 : 950, q: 3 });
    this._tone({ type: 'square', f0: on ? 880 : 560, f1: on ? 620 : 380, dur: 0.03, peak: 0.045 });
  }

  // Drone arrival: a descending motor whirr that can be heard from afar.
  droneSpawn(pos, camera) {
    if (!this.ctx) return;
    const sp = spatialParams(pos, camera);
    this._tone({ type: 'sawtooth', f0: 540, f1: 240, dur: 0.75, peak: 0.12 * sp.vol, pan: sp.pan, lp: 1300 });
    this._tone({ type: 'square', f0: 315, f1: 165, dur: 0.55, peak: 0.06 * sp.vol, pan: sp.pan, lp: 950 });
    this._burst({ dur: 0.5, peak: 0.09 * sp.vol, f0: 1600, f1: 520, q: 2, pan: sp.pan, lp: sp.cutoff });
  }

  // Pre-attack warning: slow beeping, fast and higher-pitched before the dive.
  droneAlertAt(pos, camera, urgent = false) {
    if (!this.ctx) return;
    const sp = spatialParams(pos, camera);
    if (urgent) {
      this._tone({ type: 'square', f0: 1560, f1: 1180, dur: 0.09, peak: 0.09 * sp.vol, pan: sp.pan, lp: sp.cutoff });
    } else {
      this._tone({ type: 'sine', f0: 790, f1: 540, dur: 0.24, peak: 0.09 * sp.vol, pan: sp.pan, lp: sp.cutoff });
    }
  }

  // Rain in the background – soft noise through a band-pass filter.
  _rain() {
    const src = this._noiseSrc();
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 950;
    hp.Q.value = 0.4;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 5200;
    const g = this.ctx.createGain();
    g.gain.value = 0.045;
    src.connect(hp).connect(lp).connect(g).connect(this.ambient);
    src.start();
  }

  // Wind in the background – an endless noise loop through a lowpass with slow modulation.
  _wind() {
    const src = this._noiseSrc();
    const f = this.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 320;
    const g = this.ctx.createGain();
    g.gain.value = 0.05;
    const lfo = this.ctx.createOscillator();
    lfo.frequency.value = 0.13;
    const lfoG = this.ctx.createGain();
    lfoG.gain.value = 0.025;
    lfo.connect(lfoG).connect(g.gain);
    src.connect(f).connect(g).connect(this.ambient);
    src.start();
    lfo.start();
  }

  // Adaptive music layer: sub bass, two detuned saw layers and breathy noise.
  _drone() {
    if (!this.ctx) return;
    const c = this.ctx;
    const t = c.currentTime;
    const out = c.createGain();
    out.gain.value = 1;
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 240;
    lp.Q.value = 0.8;
    this._droneFilter = lp;
    const trem = c.createGain();
    trem.gain.value = 0.8;
    out.connect(lp);
    lp.connect(trem);
    trem.connect(this.droneBus);

    const osc = (type, freq, gain, detune = 0) => {
      const o = c.createOscillator();
      o.type = type;
      o.frequency.value = freq;
      o.detune.value = detune;
      const g = c.createGain();
      g.gain.value = gain;
      o.connect(g);
      g.connect(out);
      o.start(t);
      return o;
    };
    osc('sine', 41.2, 0.5);            // sub E1
    osc('sawtooth', 82.4, 0.16, -6);   // E2
    osc('sawtooth', 123.5, 0.1, 7);    // B2, kvinta

    const n = this._noiseSrc();
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 520;
    bp.Q.value = 0.6;
    const ng = c.createGain();
    ng.gain.value = 0.05;
    n.connect(bp);
    bp.connect(ng);
    ng.connect(out);
    n.start(t);

    const lfo = c.createOscillator();
    lfo.frequency.value = 0.11;
    const lg = c.createGain();
    lg.gain.value = 0.18;
    lfo.connect(lg);
    lg.connect(trem.gain);
    lfo.start(t);
  }
}

const _dir3 = new THREE.Vector3();

// Helper: pan, volume and distance filter based on the source position relative to the camera.
export function spatialParams(pos, camera) {
  camera.getWorldDirection(_dir3);
  const fx = _dir3.x, fz = _dir3.z;
  const fl = Math.hypot(fx, fz) || 1;
  const dx = pos.x - camera.position.x;
  const dz = pos.z - camera.position.z;
  const dist = Math.hypot(dx, dz);
  const vol = 1 / (1 + dist * 0.09);
  // the camera's right vector in the XZ plane is (-fz, fx); pan = projection of the direction to the source
  const pan = clamp((dx * -fz + dz * fx) / (fl * (dist || 1)), -1, 1);
  // distant sounds lose their highs (soft, muffled character)
  const cutoff = clamp(12000 / (1 + dist * 0.16), 700, 12000);
  return { vol, pan, dist, cutoff };
}
