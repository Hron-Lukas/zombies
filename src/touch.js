// Dotykové ovládání pro telefony a tablety.
//
// Levá spodní část obrazovky je joystick, kamkoli na plátně se dá tažením
// mířit a vpravo dole jsou akční tlačítka. Modul jen sbírá vstupy; pohyb、
// střelbu a míření aplikuje hlavní smyčka, takže myš a klávesnice zůstávají
// beze změny. Aktivace: primárně dotykový ukazatel (pointer: coarse),
// pro testování lze vynutit parametrem ?touch=1 nebo vypnout ?touch=0.

const $ = (id) => document.getElementById(id);

export function isTouchDevice() {
  const q = new URLSearchParams(location.search);
  const forced = q.get('touch');
  if (forced === '1') return true;
  if (forced === '0') return false;
  return !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
}

const DEADZONE = 0.18;

export class TouchControls {
  constructor(opts = {}) {
    this.enabled = isTouchDevice();
    this.nativeTouch = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    if (!this.enabled) return;

    this.canvas = $('game-canvas');
    this.stick = $('tStick');
    this.knob = $('tStickKnob');
    this.fireBtn = $('tFire');
    this.aimBtn = $('tAim');
    this.reloadBtn = $('tReload');
    this.grenadeBtn = $('tGrenade');
    this.flashBtn = $('tFlash');
    this.switchBtn = $('tSwitch');
    this.jumpBtn = $('tJump');
    this.pauseBtn = $('tPause');

    // Bez kompletního DOM se raději nepřipojuj – hra musí zůstat hratelná.
    if (!this.canvas || !this.stick || !this.knob || !this.fireBtn) {
      this.enabled = false;
      return;
    }

    this.onPause = opts.onPause || null;
    this.onReload = opts.onReload || null;
    this.onGrenade = opts.onGrenade || null;
    this.onFlashlight = opts.onFlashlight || null;
    this.onJump = opts.onJump || null;
    this.onSwitch = opts.onSwitch || null;
    this.getFlashlight = opts.getFlashlight || null;

    // ---------- stav, který čte hlavní smyčka ----------
    this.axisX = 0;          // -1 vlevo .. 1 vpravo
    this.axisY = 0;          // -1 vzad .. 1 vpřed
    this.stickActive = false;
    this.sprint = false;     // plný joystick = sprint
    this.firing = false;     // držení PALBY (s krátkým dozvukem na ťuknutí)
    this.ads = false;        // zaměření je na dotyku přepínač
    this.lookX = 0;          // nasčítané pixely k aplikaci v hlavní smyčce
    this.lookY = 0;

    this._stickId = null;
    this._lookId = null;
    this._lookLastX = 0;
    this._lookLastY = 0;
    this._fireId = null;
    this._fireHeld = false;
    this._fireLinger = 0;
    this._hapticOk = typeof navigator.vibrate === 'function';

    document.body.classList.add('touch');
    // Na dotyku nemá smysl nabádat ke stisku R – tlačítko NABÍT je na obrazovce.
    const reloadHint = $('reloadHint');
    if (reloadHint) reloadHint.textContent = 'NABÍT';
    if (this.flashBtn && this.getFlashlight) {
      this.flashBtn.classList.toggle('on', !!this.getFlashlight());
    }

    this._bind();
  }

  // ---------- joystick ----------
  _bindStick() {
    const down = (e) => {
      if (this._stickId !== null) return;
      e.preventDefault();
      this._stickId = e.pointerId;
      this.stickActive = true;
      try { this.stick.setPointerCapture(e.pointerId); } catch (err) { /* syntetické eventy */ }
      this._updateStick(e);
    };
    const move = (e) => {
      if (e.pointerId !== this._stickId) return;
      e.preventDefault();
      this._updateStick(e);
    };
    const up = (e) => {
      if (e.pointerId !== this._stickId) return;
      e.preventDefault();
      this._releaseStick();
    };
    this.stick.addEventListener('pointerdown', down);
    this.stick.addEventListener('pointermove', move);
    this.stick.addEventListener('pointerup', up);
    this.stick.addEventListener('pointercancel', up);
    this.stick.addEventListener('lostpointercapture', (e) => {
      if (e.pointerId === this._stickId) this._releaseStick();
    });
  }

  _updateStick(e) {
    const r = this.stick.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const max = r.width * 0.34;
    let dx = e.clientX - cx;
    let dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > max) {
      dx = dx / dist * max;
      dy = dy / dist * max;
    }
    const nx = dx / max;
    const ny = -dy / max;
    const mag = Math.min(1, Math.hypot(nx, ny));
    if (mag < DEADZONE) {
      this.axisX = 0;
      this.axisY = 0;
      this.sprint = false;
      this.stick.classList.remove('active', 'sprint');
      this.knob.style.transform = 'translate3d(0,0,0)';
      return;
    }
    // Po mrtvé zóně se rozsah přeškáluje, aby byl pohyb plynulý od nuly.
    const k = ((mag - DEADZONE) / (1 - DEADZONE)) / mag;
    this.axisX = nx * k;
    this.axisY = ny * k;
    this.sprint = mag > 0.86;
    this.knob.style.transform =
      'translate3d(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px,0)';
    this.stick.classList.add('active');
    this.stick.classList.toggle('sprint', this.sprint);
  }

  _releaseStick() {
    this._stickId = null;
    this.stickActive = false;
    this.axisX = 0;
    this.axisY = 0;
    this.sprint = false;
    this.stick.classList.remove('active', 'sprint');
    this.knob.style.transform = 'translate3d(0,0,0)';
  }

  // ---------- míření tažením ----------
  _bindLook() {
    const down = (e) => {
      if (this._lookId !== null) return;
      e.preventDefault();
      this._lookId = e.pointerId;
      this._lookLastX = e.clientX;
      this._lookLastY = e.clientY;
      try { this.canvas.setPointerCapture(e.pointerId); } catch (err) { /* syntetické eventy */ }
    };
    const move = (e) => {
      if (e.pointerId !== this._lookId) return;
      e.preventDefault();
      const dx = e.clientX - this._lookLastX;
      const dy = e.clientY - this._lookLastY;
      this._lookLastX = e.clientX;
      this._lookLastY = e.clientY;
      // Ochrana proti skoku po změně orientace nebo ztrátě pointer capture.
      this.lookX += Math.max(-120, Math.min(120, dx));
      this.lookY += Math.max(-120, Math.min(120, dy));
    };
    const up = (e) => {
      if (e.pointerId === this._lookId) this._lookId = null;
    };
    this.canvas.addEventListener('pointerdown', down);
    this.canvas.addEventListener('pointermove', move);
    this.canvas.addEventListener('pointerup', up);
    this.canvas.addEventListener('pointercancel', up);
  }

  // ---------- akční tlačítka ----------
  _tap(el, fn) {
    if (!el || !fn) return;
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this._haptic();
      fn();
    });
  }

  _bindFire() {
    const down = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (this._fireId !== null) return;
      this._fireId = e.pointerId;
      this._fireHeld = true;
      this._fireLinger = 0;
      this.firing = true;
      this.fireBtn.classList.add('on');
      this._haptic();
      try { this.fireBtn.setPointerCapture(e.pointerId); } catch (err) { /* syntetické eventy */ }
    };
    const up = (e) => {
      if (e.pointerId !== this._fireId) return;
      e.preventDefault();
      this._fireId = null;
      this._fireHeld = false;
      // Krátký dozvuk zajistí výstřel i při velmi rychlém ťuknutí.
      this._fireLinger = 0.14;
      this.fireBtn.classList.remove('on');
    };
    this.fireBtn.addEventListener('pointerdown', down);
    this.fireBtn.addEventListener('pointerup', up);
    this.fireBtn.addEventListener('pointercancel', up);
    this.fireBtn.addEventListener('lostpointercapture', (e) => {
      if (e.pointerId === this._fireId) up(e);
    });
  }

  _bind() {
    this._bindStick();
    this._bindLook();
    this._bindFire();

    this._tap(this.reloadBtn, () => this.onReload && this.onReload());
    this._tap(this.grenadeBtn, () => this.onGrenade && this.onGrenade());
    this._tap(this.jumpBtn, () => this.onJump && this.onJump());
    this._tap(this.switchBtn, () => this.onSwitch && this.onSwitch());
    this._tap(this.pauseBtn, () => this.onPause && this.onPause());
    this._tap(this.flashBtn, () => {
      const on = this.onFlashlight ? this.onFlashlight() : null;
      if (on !== null && on !== undefined) this.flashBtn.classList.toggle('on', !!on);
    });
    this._tap(this.aimBtn, () => {
      this.ads = !this.ads;
      this.aimBtn.classList.toggle('on', this.ads);
    });

    // Změna orientace nebo velikosti okna nesmí nechat viset stisknutý vstup.
    window.addEventListener('orientationchange', () => this.reset());
    window.addEventListener('blur', () => this.reset());
  }

  _haptic() {
    if (!this._hapticOk) return;
    try { navigator.vibrate(8); } catch (err) { /* zakázáno prohlížečem */ }
  }

  // Volá se každý snímek – jen doznívání střelby.
  update(dt) {
    if (!this.enabled) return;
    if (!this._fireHeld && this.firing) {
      this._fireLinger -= dt;
      if (this._fireLinger <= 0) {
        this.firing = false;
        this._fireLinger = 0;
      }
    }
  }

  // Uvolní všechny stisky; volá se při pauze, smrti a návratu do menu.
  reset() {
    if (!this.enabled) return;
    this._releaseStick();
    this._lookId = null;
    this.lookX = 0;
    this.lookY = 0;
    this._fireId = null;
    this._fireHeld = false;
    this._fireLinger = 0;
    this.firing = false;
    this.ads = false;
    if (this.fireBtn) this.fireBtn.classList.remove('on');
    if (this.aimBtn) this.aimBtn.classList.remove('on');
  }

  // Na skutečném dotykovém zařízení zkusí celoobrazovkový režim a šířku.
  // Musí se volat synchronně z uživatelského gesta (klik na SPUSTIT).
  enterFullscreen() {
    if (!this.enabled || !this.nativeTouch) return;
    const el = document.documentElement;
    const req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (!req) return;
    try {
      const p = req.call(el);
      if (p && p.then) {
        p.then(() => {
          try {
            if (screen.orientation && screen.orientation.lock) {
              const lock = screen.orientation.lock('landscape');
              if (lock && lock.catch) lock.catch(() => {});
            }
          } catch (err) { /* orientaci nejde zamknout */ }
        }).catch(() => {});
      }
    } catch (err) { /* fullscreen není dostupný */ }
  }
}
