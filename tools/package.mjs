// Builds a clean CrazyGames upload archive:
//   release/dead-city-crazygames.zip
// Only index.html and dist/bundle.js are included, with index.html at the root
// of the archive (the portal serves that file as the game entry point).
import { cp, mkdir, rm, stat } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';

const out = 'release';
const zipName = 'dead-city-crazygames.zip';

await rm(out, { recursive: true, force: true });
await mkdir(out + '/dist', { recursive: true });
await cp('index.html', out + '/index.html');
await cp('dist/bundle.js', out + '/dist/bundle.js');

const zip = spawnSync('zip', ['-r', '-q', '-X', zipName, 'index.html', 'dist'], {
  cwd: out,
  stdio: 'inherit',
});
if (zip.error) {
  console.error('Could not run zip:', zip.error.message);
  process.exit(1);
}
if (zip.status !== 0) process.exit(zip.status ?? 1);

const info = await stat(out + '/' + zipName);
console.log(`${out}/${zipName} — ${(info.size / 1024).toFixed(0)} KB`);
