# Dead City — zombie FPS

A 3D first-person browser shooter. Fight through endless waves of zombies in an abandoned
night city. Built with **three.js r187**, no game engine required — just a browser.

## Run

Easiest way — the game also works by opening the file directly from disk:

```bash
npm install
npm run build
# then open index.html in your browser (file:// also works)
```

Or use a local server:

```bash
npm run serve
# open http://localhost:8123
```

> After any change in `src/`, you must run `npm run build` (esbuild bundles
> `dist/bundle.js`). The bundle is an IIFE, so no server or module imports are needed.

## Controls

### Desktop (mouse + keyboard)

| Key | Action |
|---|---|
| WASD / Arrow keys | Move |
| Mouse | Aim |
| Left mouse button | Shoot |
| Right mouse button | Aim down sights (ADS) |
| R | Reload |
| G / Middle mouse button | Throw grenade |
| F | Toggle flashlight |
| 1 / 2 / 3, Mouse wheel | Switch weapon |
| Space | Jump |
| 1–3 (perk selection) | Pick a card between waves |
| Esc | Pause and settings |

On desktop, the cursor locks when you start. Esc pauses the game and unlocks it.
On **mobile and tablet**, touch controls turn on automatically: a joystick in the
bottom-left for movement, dragging on the screen to aim, and action buttons on the
right for shooting, aiming, jumping, reloading, throwing grenades, toggling the
flashlight, and switching weapons. The device type comes from the CrazyGames SDK
when it is available (a touchscreen laptop stays on mouse and keyboard), with a
coarse-pointer check as the fallback. Outside the CrazyGames portal the browser also
tries to enter fullscreen and lock orientation to landscape after you start.

## Gameplay

- **Endless waves** — each wave brings more zombies that are faster and tougher.
  Between waves you regain health and see “WAVE CLEARED”.
- **Perks between waves** — after each cleared wave you pick one of three permanent
  upgrades for the rest of the run.
- **Explosive barrels** — red barrels around the map explode; shoot them to damage
  nearby zombies (and yourself if you’re too close). Chains are possible.
- **Grenades** — you start with 2; earn more by killing and between waves. Affects
  an area and can also chain barrels.
- **Pickups** — defeated enemies can drop ammo, health, or grenades. Rare green
  “RESUPPLY” kits refill both ammo and health.
- **Drones (hard only)** — a drone spawns after some waves: warning flash, then a
  suicide dive you can shoot down. On hard, drones can appear starting from wave 1.
- **Score and best** — kills, headshots, and accuracy are tracked; personal best is
  saved per difficulty (separately for Easy/Normal/Hard). On CrazyGames it uses the
  SDK Data module, so logged-in players keep their records across devices.

## Difficulties

| | Easy (SURVIVE) | Normal | Hard (APOCALYPSE) |
|---|---|---|---|
| Zombies per wave | Fewer, slower | Standard | Denser, faster (+10%) |
| Zombie HP/damage | 80% / 70% | 100% | 120% / 130% |
| Drops | More often (×1.35) | Normal | Less often (×0.75) |
| Healing from drops | +30% | Normal | −20% |
| Drones | None | None | Yes (from wave 1) |

Selection is in the main menu and saved through the platform storage (`mm_diff`), with
separate best scores (`mm_best_easy`, `mm_best_normal`, `mm_best_hard`).

## Maps

Three maps with different layout and atmosphere (selectable in the menu, saved as `mm_map`):

- **DEAD CENTER** — tall buildings, harsh shadows, few cover spots.
- **BURNT SUBURBS** — low houses, wide streets, rubble piles.
- **INDUSTRIAL NORTH** — tight alleys, concrete, extra barrels.

The minimap (radar) is in the top-right on desktop; hidden on narrow screens.

## HUD

- **Health** (bottom-left), damage vignette pulses at low HP.
- **Ammo + reload hint** (bottom-right). Red flash and empty click when out of ammo.
- **Crosshair** widens with recoil and movement; narrows when aiming (ADS).
- **Grenades / flashlight** status above the ammo panel (also on-screen buttons on touch).
- **Wave counter** and boss bar (for the “BUTCHER” boss on every 5th wave).
- **Off-screen threat arrows** point to nearby zombies you can’t see.
- **Floating damage numbers** appear on hits (scaled by distance).
- **Minimap (radar)** in the top-right shows nearby zombies (red), drones (yellow/orange),
  and the player direction arrow in the center.

## Weapons

| Weapon | Role | Notes |
|---|---|---|
| Assault Rifle (1) | All-purpose | 30 rounds, automatic |
| Shotgun (2) | Close range | 8 rounds, spread, strong up close |
| Pistol (3) | Backup | 12 rounds, reliable, unlimited reserve |

Each weapon has its own recoil and ADS behavior. Perk cards can improve damage,
fire rate, reload speed, accuracy, max health, movement, etc.

## Tips

- Aim for the **head** — headshots deal more damage.
- Use **barrels and grenades** to clear groups.
- Sprint with **Shift**, but your shots are less accurate while moving.
- Between waves you have a short breather and heal a bit (more on easier difficulties).
- On Hard, listen for the drone warning and shoot it down before it dives.

## Project structure

| Path | Description |
|---|---|
| `index.html` | Page, HUD/menu layout, styles |
| `src/main.js` | Entry point: initializes the platform, then loads the game |
| `src/game.js` | Game loop, waves, input, pointer lock, game state |
| `src/player.js` | Movement, look, health |
| `src/weapons.js` | Weapons, shooting, flashlight |
| `src/zombies.js` | Zombie AI and waves |
| `src/hud.js` | HUD, menus, settings |
| `src/audio.js` | Sound effects (Web Audio) |
| `src/city.js` | Map generation and atmosphere per map |
| `src/difficulty.js` | Difficulty presets |
| `src/drones.js` | Drones (Hard) |
| `src/effects.js` | Visual effects, hitstop |
| `src/grenades.js` | Grenades |
| `src/post.js` | Post-processing (ACES, grading, vignette, grain) |
| `src/radar.js` | Minimap |
| `src/touch.js` | Touch controls (mobile/tablet) |
| `src/platform.js` | CrazyGames SDK bridge (events, ads, saves, mute) |
| `src/weather.js` | Weather/atmosphere effects |
| `src/pickups.js` | Drops |
| `src/barrels.js` | Explosive barrels |
| `src/perks.js` | Perk definitions |
| `src/utils.js` | Helpers |

## CrazyGames integration

The game is a full CrazyGames SDK v3 integration and still works everywhere else
(file://, own hosting) without the portal:

- `index.html` loads `https://sdk.crazygames.com/crazygames-sdk-v3.js`. The SDK is
  initialized only on `crazygames.com` domains, `localhost`/`127.0.0.1` (local demo
  mode) or when the URL has `?useLocalSdk=true` for LAN testing. Anywhere else the
  game ignores the SDK and runs standalone.
- **Loading events** — `loadingStart` right after initialization, `loadingStop` when
  the main menu is interactive.
- **Gameplay events** — `gameplayStart` on start/resume/perk choice,
  `gameplayStop` on pause, death, perk screen, menu and when the tab is hidden.
- **Saves** — the SDK Data module is used for all `mm_*` keys when available, with
  a localStorage fallback and a one-time migration of existing local records.
- **Mute** — `game.settings.muteAudio` is applied on load and updated live through
  the settings listener; it wins over the in-game M key.
- **Ads** — a single midgame ad may play on **PLAY AGAIN** after a game over.
  Buttons are blocked while the ad is requested/playing, audio is muted only while
  the ad actually plays, and `adError`/adblock/timeout fall back to an immediate
  restart. No ads interrupt gameplay, no banners, no rewarded ads.
- **Mobile** — device type comes from `user.systemInfo.device.type`; on the portal the
  game does not request fullscreen or lock orientation (CrazyGames handles both).

### Build a submission zip

```bash
npm run package
# release/dead-city-crazygames.zip  (index.html + dist/bundle.js at the archive root)
```

The archive is self-contained and uses only relative paths. Total size is well under
1 MB, far below the 50 MB initial-download and 250 MB total limits.

For the submission form, enable **Progress Save** (the Data module probe falls back
to localStorage when it is off, but the cloud save only works when enabled) and
choose **landscape** as the supported orientation. Covers (1920×1080, 800×1200,
800×800) and preview videos are uploaded separately in the portal.

## Performance

- The whole horde is six `InstancedMesh` objects (torso, head, arms, legs), so 90
  zombies cost ~6 draw calls. Static city geometry is merged into a few meshes; rain
  is one `LineSegments`; pickups, tracers, shell casings, blood decals and all 30
  barrels are each a single `InstancedMesh`. Three drone meshes (body, rotors, eye)
  keep the whole flight at **+3 draw calls**. The scene stays around **41–44 draw
  calls** and **~29k triangles** with the boss, storm and a full horde (plus the
  single fullscreen post-pass draw).
- Post-processing runs in a half-float HDR target; tonemapping happens in the
  fullscreen shader in `post.js`, so scene materials stay linear. Desktop uses 2×
  MSAA; touch devices disable MSAA and film grain, clamp the pixel ratio to DPR 1 and
  reduce shadow maps to 512 px. The post-pass samples the HDR image once per pixel.
- `InstancedMesh` gets a static bounding sphere for raycasts — the class otherwise
  caches the bounding sphere on first use, which breaks hits while matrices are still
  zero. Do not switch it to `computeBoundingSphere()` at runtime.
- Maps are rebuilt with `city.rebuild(def)`; the city object and its `colliders` /
  `hitMeshes` arrays stay the same, so the player, horde and weapons keep valid
  references. Old geometry, materials and textures are disposed, `barrels.rebuild()`
  re-places barrels and `weapons.refreshTargets()` refreshes hitscan targets. A
  rebuild takes ~70–130 ms.
- Difficulty is a single data table in `difficulty.js`; waves, drops and healing read
  only multipliers, so adding a difficulty needs no gameplay changes.
- Horde separation uses a spatial grid (3×3 cell neighbourhoods instead of O(n²)
  over the whole horde) and body-part matrices are composed directly (T · R · S)
  without a temporary `Object3D`, so the runtime allocates no new arrays or objects.
  Rain uses 700 drops on touch devices and 1,500 on desktop to cut the cost of
  uploading the dynamic geometry on phones. 90 zombies cost ~1.2 ms of CPU in
  `horde.update` (~0.06 ms of that writing matrices) and the game holds 60 FPS; the
  HUD writes styles only on change and the post-pass never does a redundant clear.
  The radar draws 20× per second into a 2D canvas (~0.1 ms) and grenades use a pool
  of four meshes, so an empty street and a full horde cost the same draw calls.
- The flashlight is the only extra real `SpotLight` (no shadow map), attached to the
  active weapon's viewmodel, so it follows the hands, recoil and ADS and moves to the
  new weapon on a switch. It costs no draw calls; a stress test with 85 zombies and
  8 drones holds 60 FPS (p95 16.7 ms) with and without it.
- Dev hooks are available in the console via `window.game` (`state()`, `start()`,
  `debug.spawn()`, `debug.spawnMany()`, `debug.god()`, `debug.hurt()`,
  `debug.explode(i)`, `debug.drone(n)`).

## Notes

- Tested in modern Chromium/Firefox with WebGL2, plus the CrazyGames SDK in local
  demo mode (desktop and emulated mobile).
- On low-end devices, touch mode reduces quality (lower pixel ratio, fewer shadows/samples) for better performance.
