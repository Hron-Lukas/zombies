// Entry point. The CrazyGames SDK must be initialized before the game modules
// read saved settings or construct the HUD, so the game itself is loaded after
// the platform bridge resolves. Without the SDK this resolves immediately.
import { platform } from './platform.js';

async function boot() {
  await platform.init();
  await import('./game.js');
}

boot();
