# Chart

Stack: plain HTML/CSS/JS + three.js r187, bundled by esbuild into an IIFE
Platforms: web, desktop-first (keyboard + mouse); menus must stay readable down to 320 px
Visits: on

## Top tasks
1. Start a run and fight waves of zombies — menu, then the in-game HUD
2. Pause, change sensitivity/shake/volume, resume — pause overlay
3. Read the run summary and restart — game over overlay

## Users and context
Played at a desk with keyboard and mouse, in short sessions, often in the evening. The game is
deliberately not touch-playable; the first screen still has to make sense on a phone.

## Brand
- Color: blood #c22b2b, dim #7e1d1d, bone #e8e4d8, near-black #05070a — a horror palette, not a product palette
- Type: "Segoe UI", system-ui, sans-serif; heavy weights and wide letter-spacing for titles and labels
- Keep: the dark, foggy city, blood-red accent, condensed uppercase labels, minimal chrome around gameplay
- Style: none (custom game identity, 2026-12-08)

## Accepted
- glow-shadow: the red glow around the monster name, boss bar and title is the horror look, not decoration; it stays (2026-12-08)
- invented-stat: `#stAcc` shows "0 %" only until `showGameOver` writes the real ratio of `weapons.shotsHit / weapons.shotsFired`; verified real, not a fabricated claim
- The menu h1 wraps to two lines by design; it only had to stop overflowing below 390 px, which it now does

## Off limits
- Pointer lock, WASD and mouse aim: the game is designed for keyboard + mouse, no touch control is planned
