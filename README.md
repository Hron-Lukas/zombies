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
On **mobile and tablet**, when the viewport is narrow or a touch pointer is detected,
touch controls turn on automatically: a joystick in the bottom-left for movement,
dragging on the screen to aim, and action buttons on the right for shooting, aiming,
jumping, reloading, throwing grenades, toggling the flashlight, and switching weapons.
The browser will try to enter fullscreen and lock orientation to landscape after you
start (if the device supports it).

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
  saved in `localStorage` per difficulty (separately for Easy/Normal/Hard).

## Difficulties

| | Easy (SURVIVE) | Normal | Hard (APOCALYPSE) |
|---|---|---|---|
| Zombies per wave | Fewer, slower | Standard | Denser, faster (+10%) |
| Zombie HP/damage | 80% / 70% | 100% | 120% / 130% |
| Drops | More often (×1.35) | Normal | Less often (×0.75) |
| Healing from drops | +30% | Normal | −20% |
| Drones | None | None | Yes (from wave 1) |

Selection is in the main menu and saved to `localStorage` (`mm_diff`), with separate
best scores (`mm_best_easy`, `mm_best_normal`, `mm_best_hard`).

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
| `src/main.js` | Boot, game loop, waves/state |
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
| `src/weather.js` | Weather/atmosphere effects |
| `src/pickups.js` | Drops |
| `src/barrels.js` | Explosive barrels |
| `src/perks.js` | Perk definitions |
| `src/utils.js` | Helpers |

## Notes

- Tested in modern Chromium/Firefox with WebGL2.
- On low-end devices, touch mode reduces quality (lower pixel ratio, fewer shadows/samples) for better performance.
