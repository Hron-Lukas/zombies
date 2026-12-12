// CrazyGames platform bridge.
// The game stays fully playable without the SDK (file://, own hosting, offline):
// every method below degrades to localStorage / no-op.
//
// On CrazyGames and localhost the SDK is initialized. init() waits up to seven
// seconds on unknown domains before resolving to "disabled", so we only call it
// on hosts where it can work (plus ?useLocalSdk=true for LAN testing).
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '0.0.0.0', '::1']);
const SAVE_KEYS = [
  'mm_best', 'mm_best_easy', 'mm_best_normal', 'mm_best_hard',
  'mm_map', 'mm_diff', 'mm_flash', 'mm_sens', 'mm_shake', 'mm_vol',
];

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

class Platform {
  constructor() {
    this.sdk = null;
    this.environment = 'disabled'; // disabled | local | crazygames
    this.portal = false;           // true only on CrazyGames domains
    this.ready = false;
    this.systemInfo = null;
    this.deviceType = null;        // desktop | tablet | mobile
    this.muteAudio = false;
    this.onMuteChange = null;
    this._loading = false;
    this._gameplay = false;
    this._data = null;
    this._settingsListener = null;
  }

  _isAllowedHost() {
    let force = false;
    try {
      force = new URLSearchParams(location.search).get('useLocalSdk') === 'true';
    } catch (err) { /* no URLSearchParams */ }
    if (force) return true;
    const host = location.hostname;
    return LOCAL_HOSTS.has(host) || host === 'crazygames.com' || host.endsWith('.crazygames.com');
  }

  async init() {
    const sdk = window.CrazyGames && window.CrazyGames.SDK;
    if (!sdk || !this._isAllowedHost()) return false;
    try {
      const initPromise = sdk.init().then(() => true).catch(() => false);
      const ok = await Promise.race([initPromise, delay(8000).then(() => false)]);
      if (!ok) return false;
      const env = sdk.environment;
      if (env !== 'local' && env !== 'crazygames') return false;

      this.sdk = sdk;
      this.environment = env;
      this.portal = env === 'crazygames';
      this.ready = true;

      try { sdk.game.loadingStart(); this._loading = true; } catch (err) { /* not fatal */ }
      this.systemInfo = (sdk.user && sdk.user.systemInfo) || null;
      this.deviceType = this.systemInfo && this.systemInfo.device
        ? this.systemInfo.device.type : null;
      this._readSettings();
      this._watchSettings();
      this._initData();
      return true;
    } catch (err) {
      console.warn('[CrazyGames] SDK initialization failed', err);
      return false;
    }
  }

  // ---------- settings ----------
  _readSettings() {
    try {
      this.muteAudio = !!(this.sdk.game.settings && this.sdk.game.settings.muteAudio);
    } catch (err) {
      this.muteAudio = false;
    }
  }

  _watchSettings() {
    if (!this.sdk.game.addSettingsChangeListener) return;
    this._settingsListener = (settings) => {
      const muted = !!(settings && settings.muteAudio);
      if (muted === this.muteAudio) return;
      this.muteAudio = muted;
      if (this.onMuteChange) this.onMuteChange(muted);
    };
    try {
      this.sdk.game.addSettingsChangeListener(this._settingsListener);
    } catch (err) { /* older SDK */ }
  }

  // ---------- saved progress (CrazyGames Data module) ----------
  _initData() {
    try {
      const data = this.sdk.data;
      if (!data) return;
      // Probe: the module throws dataModuleDisabled when "Progress Save" was
      // not selected in the submission flow. Fall back to localStorage then.
      data.setItem('__cg_probe', '1');
      data.removeItem('__cg_probe');
      this._data = data;
      this._migrateLocalSaves();
    } catch (err) {
      this._data = null;
    }
  }

  // Returning players keep the records they already have in localStorage.
  _migrateLocalSaves() {
    for (const key of SAVE_KEYS) {
      try {
        if (this._data.getItem(key) !== null) continue;
        const local = localStorage.getItem(key);
        if (local !== null) this._data.setItem(key, local);
      } catch (err) { /* keep migrating the rest */ }
    }
  }

  // localStorage-compatible API used by the game.
  getItem(key) {
    if (this._data) {
      try { return this._data.getItem(key); } catch (err) { this._data = null; }
    }
    try { return localStorage.getItem(key); } catch (err) { return null; }
  }

  setItem(key, value) {
    if (this._data) {
      try { this._data.setItem(key, value); return; } catch (err) { this._data = null; }
    }
    try { localStorage.setItem(key, value); } catch (err) { /* private mode / quota */ }
  }

  removeItem(key) {
    if (this._data) {
      try { this._data.removeItem(key); return; } catch (err) { this._data = null; }
    }
    try { localStorage.removeItem(key); } catch (err) { /* private mode */ }
  }

  // ---------- SDK events ----------
  loadingStop() {
    if (!this.ready || !this._loading) return;
    this._loading = false;
    try { this.sdk.game.loadingStop(); } catch (err) { /* ignore */ }
  }

  // The game state machine can call these repeatedly (death -> menu, pause ->
  // pause); only real transitions are reported.
  gameplayStart() {
    if (!this.ready || this._gameplay) return;
    this._gameplay = true;
    try { this.sdk.game.gameplayStart(); } catch (err) { /* ignore */ }
  }

  gameplayStop() {
    if (!this.ready || !this._gameplay) return;
    this._gameplay = false;
    try { this.sdk.game.gameplayStop(); } catch (err) { /* ignore */ }
  }

  // Midgame ad. Returns false when no request could be made; otherwise the
  // callbacks fire from the SDK. started() runs only when the ad really plays.
  requestMidgameAd({ started, done }) {
    if (!this.ready) return false;
    let finished = false;
    let adPlaying = false;
    const finish = (ok) => {
      if (finished) return;
      finished = true;
      clearTimeout(timeout);
      if (done) done(ok);
    };
    // A request that never answers (blocked script, broken SDK) must not leave
    // the game-over screen stuck. Once the ad really starts, wait for its end.
    const timeout = setTimeout(() => {
      if (!adPlaying) {
        console.warn('[CrazyGames] Midgame ad request timed out');
        finish(false);
      }
    }, 12000);
    try {
      this.sdk.ad.requestAd('midgame', {
        adStarted: () => {
          adPlaying = true;
          clearTimeout(timeout);
          if (started) started();
        },
        adFinished: () => finish(true),
        adError: (err) => {
          console.warn('[CrazyGames] Midgame ad not shown', err);
          finish(false);
        },
      });
      return true;
    } catch (err) {
      // The caller falls back to an immediate restart; just drop the watchdog.
      console.warn('[CrazyGames] Midgame ad request failed', err);
      clearTimeout(timeout);
      return false;
    }
  }
}

export const platform = new Platform();
