// HUD and screens (menu / pause / game over). Updates only on events,
// the game state is never computed every frame (except crosshair spread and vignette).
// Floating damage numbers and directional threat markers are the only 3D->2D
// elements; they live in a fixed pool, so no new DOM nodes are created at runtime.
import * as THREE from 'three';
import { getDiff } from './difficulty.js';
import { platform } from './platform.js';

const $ = (id) => document.getElementById(id);

export class Hud {
  constructor() {
    this.el = {
      hud: $('hud'), vignette: $('vignette'), lowhp: $('lowhp'),
      kills: $('kills'), killsVal: $('killsVal'), waveVal: $('waveVal'),
      banner: $('banner'), bannerText: $('bannerText'), bannerSub: $('bannerSub'),
      crosshair: $('crosshair'), hitmarker: $('hitmarker'),
      hpFill: $('hpFill'), hpVal: $('hpVal'),
      wpnName: $('wpnName'), ammoMag: $('ammoMag'), ammoRes: $('ammoRes'), reloadHint: $('reloadHint'),
      grenadeRow: $('grenadeRow'), grenadeVal: $('grenadeVal'),
      flashRow: $('flashRow'), flashVal: $('flashVal'),
      bossbar: $('bossbar'), bossName: $('bossName'), bossFill: $('bossFill'),
      dmgDir: $('dmgDir'),
      menu: $('menu'), pause: $('pause'), gameover: $('gameover'), perk: $('perk'),
      perkCards: $('perkCards'), perkTitle: $('perkTitle'), perkSub: $('perkSub'),
      bestLine: $('bestLine'), bestLineEnd: $('bestLineEnd'),
      setSens: $('setSens'), setShake: $('setShake'), setVol: $('setVol'),
      diffHint: $('diffHint'), pauseDiffName: $('pauseDiffName'), goDiffName: $('goDiffName'),
    };
    this._dmg = 0;
    this._low = false;
    this._lastCross = -1;
    this._lastVignette = '';
    this._lastAds = false;
    this._lastGrenades = -1;
    this._lastFlash = null;
    this._bannerTimer = null;
    this._hmTimer = null;
    this._hp = 100;
    this._maxHp = 100;
    this._lastBeat = 0;
    this._bossPct = -1;
    this._arcIdx = 0;
    this._arcs = Array.from(this.el.dmgDir.children);

    // ---------- floating damage numbers ----------
    this._dnWrap = $('dmgNumbers');
    this._dnPool = [];
    this._dnActive = [];
    this._dv = new THREE.Vector3();
    if (this._dnWrap) {
      for (let i = 0; i < 28; i++) {
        const el = document.createElement('span');
        el.className = 'dn';
        el.style.opacity = '0';
        this._dnWrap.appendChild(el);
        this._dnPool.push(el);
      }
    }

    // ---------- directional markers for nearby zombies out of view ----------
    this._threatWrap = $('threat');
    this._threatEls = [];
    if (this._threatWrap) {
      for (let i = 0; i < 6; i++) {
        const el = document.createElement('span');
        el.className = 'threatMark';
        this._threatWrap.appendChild(el);
        this._threatEls.push(el);
      }
    }

    // settings from localStorage
    const reduceMotion = window.matchMedia
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.settings = {
      sens: parseFloat(platform.getItem('mm_sens') || '1'),
      // With no saved choice, respect the system's motion preference.
      shake: parseFloat(platform.getItem('mm_shake') || (reduceMotion ? '0' : '0.8')),
      vol: parseFloat(platform.getItem('mm_vol') || '0.8'),
    };
    this.el.setSens.value = String(Math.round(this.settings.sens * 100));
    this.el.setShake.value = String(Math.round(this.settings.shake * 100));
    this.el.setVol.value = String(Math.round(this.settings.vol * 100));

    this._perkChoices = null;
    this._perkPick = null;
    this.diffId = 'normal';
    this._best = this._loadBest();
    this._renderBest(false);

    this.onStart = null;
    this.onResume = null;
    this.onRestart = null;
    this.onMenu = null;
    this._bind();
  }

  _bind() {
    // Map selection: the menu cards behave as a radiogroup; the choice is remembered.
    this.el.mapCards = Array.from(document.querySelectorAll('#mapSelect .mapCard'));
    this.mapId = this.el.mapCards[0] ? this.el.mapCards[0].dataset.map : 'centrum';
    this.onMapChange = null;
    for (const card of this.el.mapCards) {
      card.addEventListener('click', () => this.setMap(card.dataset.map, true));
    }
    const savedMap = platform.getItem('mm_map');
    if (savedMap) this.setMap(savedMap);

    // Difficulty: the same principle; the choice applies to the next run.
    this.el.diffCards = Array.from(document.querySelectorAll('#diffSelect .diffCard'));
    this.onDiffChange = null;
    for (const card of this.el.diffCards) {
      card.addEventListener('click', () => this.setDiff(card.dataset.diff, true));
    }
    this.setDiff(platform.getItem('mm_diff') || 'normal');

    $('btnStart').addEventListener('click', () => this.onStart && this.onStart());
    $('btnResume').addEventListener('click', () => this.onResume && this.onResume());
    $('btnRestart').addEventListener('click', () => this.onRestart && this.onRestart());
    $('btnRestartPause').addEventListener('click', () => this.onRestart && this.onRestart());
    $('btnMenu').addEventListener('click', () => this.onMenu && this.onMenu());
    $('btnMenuPause').addEventListener('click', () => this.onMenu && this.onMenu());
    const save = () => {
      this.settings.sens = this.el.setSens.value / 100;
      this.settings.shake = this.el.setShake.value / 100;
      this.settings.vol = this.el.setVol.value / 100;
      platform.setItem('mm_sens', String(this.settings.sens));
      platform.setItem('mm_shake', String(this.settings.shake));
      platform.setItem('mm_vol', String(this.settings.vol));
      if (this.onSettings) this.onSettings(this.settings);
    };
    for (const id of ['setSens', 'setShake', 'setVol']) $(id).addEventListener('input', save);
  }

  // ---------- showing screens ----------
  showMenu() {
    this.el.menu.classList.remove('hidden');
    this.el.pause.classList.add('hidden');
    this.el.gameover.classList.add('hidden');
    this.el.perk.classList.add('hidden');
    this.el.hud.classList.add('hidden');
  }
  showGame() {
    this.el.menu.classList.add('hidden');
    this.el.pause.classList.add('hidden');
    this.el.gameover.classList.add('hidden');
    this.el.perk.classList.add('hidden');
    this.el.hud.classList.remove('hidden');
  }
  showPause() {
    if (this.el.pauseDiffName) this.el.pauseDiffName.textContent = getDiff(this.diffId).name;
    this.el.pause.classList.remove('hidden');
  }
  hidePause() { this.el.pause.classList.add('hidden'); }
  // ---------- difficulty ----------
  setDiff(id, notify = false) {
    const d = getDiff(id);
    const cards = this.el.diffCards;
    const card = cards ? cards.find((c) => c.dataset.diff === d.id) : null;
    if (!card) return false;
    this.diffId = d.id;
    for (const c of cards) {
      const on = c === card;
      c.classList.toggle('on', on);
      c.setAttribute('aria-checked', on ? 'true' : 'false');
    }
    if (this.el.diffHint) this.el.diffHint.textContent = d.desc;
    try { platform.setItem('mm_diff', d.id); } catch (err) { /* private mode */ }
    // The record is kept separately for each difficulty.
    this._best = this._loadBest();
    this._renderBest(false);
    if (notify && this.onDiffChange) this.onDiffChange(d.id);
    return true;
  }

  // ---------- map selection ----------
  setMap(id, notify = false) {
    const card = this.el.mapCards ? this.el.mapCards.find((c) => c.dataset.map === id) : null;
    if (!card) return false;
    this.mapId = id;
    for (const c of this.el.mapCards) {
      const on = c === card;
      c.classList.toggle('on', on);
      c.setAttribute('aria-checked', on ? 'true' : 'false');
    }
    try { platform.setItem('mm_map', id); } catch (err) { /* private mode */ }
    if (notify && this.onMapChange) this.onMapChange(id);
    return true;
  }

  // Disables the game-over buttons while a midgame ad is requested/playing.
  setEndBusy(busy) {
    const restart = $('btnRestart');
    const menu = $('btnMenu');
    if (!restart) return;
    if (busy) {
      if (!this._restartLabel) this._restartLabel = restart.textContent;
      restart.textContent = 'LOADING…';
      restart.disabled = true;
      if (menu) menu.disabled = true;
    } else {
      restart.textContent = this._restartLabel || 'PLAY AGAIN';
      restart.disabled = false;
      if (menu) menu.disabled = false;
    }
  }

  showGameOver(stats) {
    $('stWaves').textContent = String(stats.waves);
    $('stKills').textContent = String(stats.kills);
    $('stHeads').textContent = String(stats.headshots);
    $('stAcc').textContent = Math.round(stats.accuracy * 100) + ' %';
    if (this.el.goDiffName) this.el.goDiffName.textContent = getDiff(this.diffId).name;
    // Personal best = meta-progression between individual runs.
    const b = this._best;
    const better = stats.waves > b.waves || (stats.waves === b.waves && stats.kills > b.kills);
    if (better) {
      this._best = { waves: stats.waves, kills: stats.kills };
      try { platform.setItem('mm_best_' + this.diffId, JSON.stringify(this._best)); } catch (err) { /* private mode */ }
    }
    this._renderBest(better);
    this.el.gameover.classList.remove('hidden');
  }

  // ---------- personal best ----------
  _loadBest() {
    try {
      let raw = platform.getItem('mm_best_' + this.diffId);
      // migrate an older difficulty-less record into normal
      if (!raw && this.diffId === 'normal') raw = platform.getItem('mm_best');
      if (!raw) return { waves: 0, kills: 0 };
      const v = JSON.parse(raw);
      return { waves: Number(v.waves) || 0, kills: Number(v.kills) || 0 };
    } catch (err) {
      return { waves: 0, kills: 0 };
    }
  }

  _renderBest(isRecord) {
    const b = this._best;
    const dn = getDiff(this.diffId).name;
    const text = b.waves > 0
      ? 'BEST (' + dn + '): ' + b.waves + ' WAVES · ' + b.kills + ' KILLS'
      : 'NO RECORD YET';
    this.el.bestLine.textContent = text;
    this.el.bestLineEnd.textContent = text;
    const rec = isRecord && b.waves > 0;
    this.el.bestLine.classList.toggle('record', rec);
    this.el.bestLineEnd.classList.toggle('record', rec);
  }

  // ---------- between-wave perk choice ----------
  showPerks(choices, onPick, waveNum) {
    this._perkChoices = choices;
    this._perkPick = onPick;
    this.el.perkTitle.textContent = 'CHOOSE A PERK';
    this.el.perkSub.textContent = 'Wave ' + waveNum + ' survived. One perk applies until the end of the run.';
    const wrap = this.el.perkCards;
    wrap.textContent = '';
    choices.forEach((c, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'perkCard';
      b.dataset.index = String(i);
      const key = document.createElement('span');
      key.className = 'pkey';
      key.textContent = String(i + 1);
      const name = document.createElement('span');
      name.className = 'pname';
      name.textContent = c.name;
      const desc = document.createElement('span');
      desc.className = 'pdesc';
      desc.textContent = c.desc;
      const stack = document.createElement('span');
      stack.className = 'pstack';
      stack.textContent = c.max === Infinity
        ? 'REPEATABLE'
        : 'LEVEL ' + (c.stacks + 1) + ' / ' + c.max;
      b.append(key, name, desc, stack);
      b.addEventListener('click', () => this._choosePerk(i));
      wrap.appendChild(b);
    });
    this.el.perk.classList.remove('hidden');
    const first = wrap.querySelector('button');
    if (first) first.focus();
  }

  hidePerks() {
    this.el.perk.classList.add('hidden');
    this._perkChoices = null;
    this._perkPick = null;
  }

  pickPerk(i) {
    this._choosePerk(i);
  }

  _choosePerk(i) {
    if (!this._perkChoices) return;
    const c = this._perkChoices[i];
    if (!c) return;
    const cb = this._perkPick;
    this.hidePerks();
    if (cb) cb(c.id);
  }

  // ---------- HUD values ----------
  setHP(hp, max) {
    this._hp = hp;
    this._maxHp = max || this._maxHp;
    this.el.hpFill.style.transform = 'scaleX(' + Math.max(0, hp / max).toFixed(3) + ')';
    this.el.hpVal.textContent = String(Math.ceil(hp));
    const low = hp > 0 && hp < 30;
    if (low !== this._low) {
      this._low = low;
      this.el.lowhp.classList.toggle('on', low);
    }
    if (hp <= 0) this.el.lowhp.classList.remove('on');
  }

  setAmmo(mag, reserve, name) {
    this.el.ammoMag.textContent = String(mag);
    this.el.ammoRes.textContent = reserve === Infinity ? '∞' : String(reserve);
    this.el.wpnName.textContent = name;
    this.el.ammoMag.classList.toggle('low', mag <= Math.max(2, Math.ceil(0.2 * 30)));
    this.el.reloadHint.classList.toggle('on', mag === 0);
  }

  setGrenades(n) {
    if (n === this._lastGrenades) return;
    this._lastGrenades = n;
    this.el.grenadeVal.textContent = String(n);
    this.el.grenadeRow.classList.toggle('empty', n <= 0);
  }

  setFlash(on) {
    if (on === this._lastFlash) return;
    this._lastFlash = on;
    this.el.flashRow.classList.toggle('off', !on);
    this.el.flashVal.textContent = on ? 'ON' : 'OFF';
  }

  setWave(n) { this.el.waveVal.textContent = String(n); }

  showBoss(name, hp, max) {
    this.el.bossName.textContent = name;
    this.el.bossbar.classList.remove('hidden');
    this._bossPct = -1;
    this.setBossHP(hp, max);
  }

  setBossHP(hp, max) {
    const pct = Math.max(0, Math.round((hp / max) * 100));
    if (pct === this._bossPct) return;
    this._bossPct = pct;
    this.el.bossFill.style.transform = 'scaleX(' + (pct / 100).toFixed(3) + ')';
  }

  hideBoss() {
    this.el.bossbar.classList.add('hidden');
    this._bossPct = -1;
  }

  // A red arc at the screen edge toward where the hit came from.
  damageDirection(angleDeg) {
    const el = this._arcs[this._arcIdx++ % this._arcs.length];
    el.style.transform = 'rotate(' + angleDeg.toFixed(1) + 'deg)';
    el.classList.remove('on');
    void el.offsetWidth;
    el.classList.add('on');
  }

  setKills(k) {
    this.el.killsVal.textContent = String(k);
    this.el.kills.classList.remove('pop');
    void this.el.kills.offsetWidth; // restart the animation
    this.el.kills.classList.add('pop');
  }

  banner(text, sub = '', dur = 2400) {
    this.el.bannerText.textContent = text;
    this.el.bannerSub.textContent = sub;
    this.el.banner.classList.add('show');
    clearTimeout(this._bannerTimer);
    this._bannerTimer = setTimeout(() => this.el.banner.classList.remove('show'), dur);
  }

  hitmarker(head, kill) {
    const el = this.el.hitmarker;
    el.classList.remove('show', 'head', 'kill');
    void el.offsetWidth;
    if (head) el.classList.add('head');
    if (kill) el.classList.add('kill');
    el.classList.add('show');
    clearTimeout(this._hmTimer);
    this._hmTimer = setTimeout(() => el.classList.remove('show'), kill ? 220 : 180);
  }

  // ---------- floating damage numbers ----------
  hitNumber(pos, amount, opts = {}) {
    if (!this._dnPool.length || !pos || !isFinite(amount) || amount < 1) return;
    const el = this._dnPool.pop();
    const head = !!opts.head;
    const kill = !!opts.kill;
    el.className = 'dn' + (head ? ' head' : '') + (kill ? ' kill' : '');
    el.textContent = (kill ? '✕ ' : '') + Math.round(amount);
    el.style.opacity = '0';
    this._dnActive.push({
      el,
      pos: pos.clone(),
      life: 0.72,
      max: 0.72,
      vx: (Math.random() - 0.5) * 18,
      rise: 10 + Math.random() * 8,
      scale: kill ? 1.22 : head ? 1.1 : 1,
    });
  }

  _updateDamageNumbers(dt, camera) {
    if (!this._dnActive.length) return;
    if (!camera) {
      for (const d of this._dnActive) {
        d.life -= dt;
        if (d.life <= 0) { d.el.style.opacity = '0'; this._dnPool.push(d.el); }
      }
      this._dnActive = this._dnActive.filter((d) => d.life > 0);
      return;
    }
    const w = window.innerWidth, h = window.innerHeight;
    let write = 0;
    for (let i = 0; i < this._dnActive.length; i++) {
      const d = this._dnActive[i];
      d.life -= dt;
      if (d.life <= 0) {
        d.el.style.opacity = '0';
        this._dnPool.push(d.el);
        continue;
      }
      this._dnActive[write++] = d;
      this._dv.copy(d.pos).project(camera);
      if (this._dv.z > 1 || this._dv.z < -1) {
        d.el.style.opacity = '0';
        continue;
      }
      const t = 1 - d.life / d.max;
      const x = (this._dv.x * 0.5 + 0.5) * w + d.vx * t;
      const y = (-this._dv.y * 0.5 + 0.5) * h - t * d.rise;
      // Shrink distant numbers so they do not float across the whole screen.
      const dist = d.pos.distanceTo(camera.position);
      const distScale = Math.max(0.62, Math.min(1.1, Math.sqrt(8 / Math.max(dist, 1))));
      const sc = d.scale * distScale * (1 + 0.22 * Math.min(t * 3, 1));
      const op = d.life > d.max * 0.35 ? 1 : d.life / (d.max * 0.35);
      d.el.style.opacity = op.toFixed(2);
      d.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) translate(-50%,-50%) scale(' + sc.toFixed(2) + ')';
    }
    this._dnActive.length = write;
  }

  // ---------- threat markers at the screen edges ----------
  setThreatMarks(marks) {
    const els = this._threatEls;
    for (let i = 0; i < els.length; i++) {
      const m = marks && marks[i];
      if (!m) {
        els[i].style.opacity = '0';
        continue;
      }
      const left = m.side === 'l';
      els[i].className = 'threatMark ' + (left ? 'l' : 'r');
      els[i].style.left = left ? '22px' : 'auto';
      els[i].style.right = left ? 'auto' : '22px';
      els[i].style.top = (50 + m.offset) + '%';
      els[i].style.opacity = m.opacity.toFixed(2);
      els[i].style.transform = 'translateY(-50%) scale(' + m.scale.toFixed(2) + ')';
    }
  }

  clearThreat() {
    for (const el of this._threatEls) el.style.opacity = '0';
  }

  damageFlash(amount) {
    this._dmg = Math.min(1, this._dmg + amount);
  }

  // called every frame – purely visual fading
  update(dtReal, nowReal, camera) {
    this._updateDamageNumbers(dtReal, camera);
    this._dmg = Math.max(0, this._dmg - dtReal * 1.7);
    let base = this._dmg * 0.85;
    if (this._low) base = Math.max(base, 0.18);
    // Write styles only on an actual change – otherwise the browser recomputes
    // styles every frame for nothing.
    const op = base.toFixed(3);
    if (op !== this._lastVignette) {
      this._lastVignette = op;
      this.el.vignette.style.opacity = op;
    }

    // Heartbeat at low health – the closer to death, the faster.
    const frac = this._maxHp > 0 ? Math.max(0, this._hp / this._maxHp) : 1;
    const beatGap = 0.55 + 0.55 * frac;
    if (this._low && nowReal - this._lastBeat > beatGap) {
      this._lastBeat = nowReal;
      if (this.onHeartbeat) this.onHeartbeat();
    }
  }

  setCrosshairSpread(px, ads) {
    const v = Math.round(px);
    if (v !== this._lastCross) {
      this._lastCross = v;
      this.el.crosshair.style.setProperty('--gap', v + 'px');
    }
    if (ads !== this._lastAds) {
      this._lastAds = ads;
      this.el.crosshair.classList.toggle('ads', ads);
    }
  }
}
