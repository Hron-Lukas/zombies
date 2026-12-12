# Dead City — CrazyGames submission

Ready-to-upload archive: **`release/dead-city-crazygames.zip`** (188 KB).
Rebuild it with `npm run package`; the archive root contains `index.html` and
`dist/bundle.js` only, and every path is relative.

## Submission form settings

| Field | Value |
|---|---|
| Title | Dead City |
| Genre | Action / Shooter (first-person) |
| Orientation | Landscape |
| Mobile support | Yes (touch controls, reduced quality) |
| Progress Save | **ON** — enables the SDK Data module used for `mm_*` keys |
| Ads | Midgame ads on **PLAY AGAIN** after death |
| Banners | None |
| In-game purchases | No |
| External services | CrazyGames SDK only |

## What is integrated

- SDK v3 script in `index.html`; `init()` gated to CrazyGames domains / localhost
  (plus `?useLocalSdk=true` for LAN testing). Missing or disabled SDK is a no-op.
- `loadingStart` / `loadingStop` and `gameplayStart` / `gameplayStop` with
  transition guards (no duplicate events).
- `game.settings.muteAudio` applied at boot and live via the settings listener.
- SDK Data module for all saves, localStorage fallback, one-time migration of
  existing local records; the data-module probe handles Progress Save being off.
- Midgame ad on Play Again from the game-over screen: UI blocked, audio muted only
  from `adStarted`, `adFinished`/`adError`/timeout all resume the game.
- Device type from `user.systemInfo.device.type` for touch controls and quality.
- No fullscreen/orientation logic on the portal; `user-select: none` on `body`;
  iOS `AudioContext.resume()` inside `click`/`touchend`.

## Verified

- Desktop (in-app Chromium, 800×600): menu → start → wave spawns → pause/resume →
  death → Play Again; SDK local mode reports loading start/stop, gameplay start/stop,
  the midgame ad, ad mute (master gain 0), and the restart after `adFinished`.
- Mobile emulation (headless Chromium 412×915, DPR 1.25, Android UA): SDK device type
  `mobile`, touch HUD shown, no overflow/horizontal scroll, start works, no console
  errors. Same check with `?touch=1` without the SDK.
- `file://` fallback: game boots with the platform in `disabled` mode.
- `adError`/adblock path: local demo overlay and the 12 s watchdog both restart.
- Total size 683 KB; initial download far below 50 MB (20 MB mobile-home limit).

## Marketing assets (in the repo)

| Asset | File | Spec |
|---|---|---|
| Cover, landscape | `marketing/covers/dead-city-1920x1080.png` | 1920×1080, title only |
| Cover, portrait | `marketing/covers/dead-city-800x1200.png` | 800×1200 (2:3) |
| Cover, square | `marketing/covers/dead-city-800x800.png` | 800×800 |
| Preview, landscape | `marketing/previews/dead-city-preview-1920x1080.mp4` | 1920×1080, 19.0 s, 17.4 MB, H.264 yuv420p, no audio |
| Preview, portrait | `marketing/previews/dead-city-preview-1080x1620.mp4` | 1080×1620, 17.0 s, 12.7 MB, H.264 yuv420p, no audio |

Both previews open on the matching cover still (1 s) and cut straight into gameplay:
street establishing shot, rifle horde, shotgun brute, barrel explosion, Butcher
reveal, end mid-action. Frames are captured deterministically from the real build
(`game.debug.capture`), 30 fps, so the videos show exactly what players see.

Covers and trailers are produced by `/tmp/opencode/covers.py` and
`/tmp/opencode/cap/{director.js,record2.mjs,assemble.sh}` (build-time tooling, not
shipped with the game).

## Still to produce in the portal (not code)

1. Description, tags, and the page URL for the live game.

## Testing on the portal

- Upload the zip in the developer portal, enable Progress Save, then use the Preview
  tool to confirm real ads and cloud saves.
- To test ads locally, open `http://localhost:8123` — the SDK runs in demo mode and
  shows a placeholder ad overlay.
