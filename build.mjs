import { build } from 'esbuild';

await build({
  entryPoints: ['src/main.js'],
  bundle: true,
  outfile: 'dist/bundle.js',
  format: 'iife',
  target: 'es2020',
  minify: true,
  logLevel: 'info',
});
