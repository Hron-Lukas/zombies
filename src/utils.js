// Malé pomocné funkce sdílené všemi moduly.

export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
// Exponenciální doskakování nezávislé na FPS.
export const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt));
export const rand = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
export const randInt = (a, b) => Math.floor(rand(a, b + 1));
export const pick = (arr) => arr[(Math.random() * arr.length) | 0];
export const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

// Nejkratší cesta úhlu (pro plynulé otáčení zombie k hráči).
export function dampAngle(a, b, lambda, dt) {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * (1 - Math.exp(-lambda * dt));
}

// Vyřeší kolizi kruhu (poloměr r) se sadou AABB boxů {minX,maxX,minZ,maxZ} v rovině XZ.
// Modifikuje p.x / p.z.
export function collideCircleXZ(p, r, boxes) {
  for (let i = 0; i < boxes.length; i++) {
    const b = boxes[i];
    if (p.x < b.minX - r || p.x > b.maxX + r || p.z < b.minZ - r || p.z > b.maxZ + r) continue;
    const cx = clamp(p.x, b.minX, b.maxX);
    const cz = clamp(p.z, b.minZ, b.maxZ);
    let dx = p.x - cx;
    let dz = p.z - cz;
    const d2 = dx * dx + dz * dz;
    if (d2 >= r * r) continue;
    if (d2 > 1e-8) {
      const d = Math.sqrt(d2);
      const push = (r - d) / d;
      p.x += dx * push;
      p.z += dz * push;
    } else {
      // Střed je uvnitř boxu – vytlač nejkratší osou.
      const l = p.x - b.minX, rr = b.maxX - p.x, t = p.z - b.minZ, bo = b.maxZ - p.z;
      const m = Math.min(l, rr, t, bo);
      if (m === l) p.x = b.minX - r;
      else if (m === rr) p.x = b.maxX + r;
      else if (m === t) p.z = b.minZ - r;
      else p.z = b.maxZ + r;
    }
  }
}

// Bod je uvnitř nějakého collideru (s rezervou margin)?
export function pointBlocked(x, z, boxes, margin = 0) {
  for (let i = 0; i < boxes.length; i++) {
    const b = boxes[i];
    if (x > b.minX - margin && x < b.maxX + margin && z > b.minZ - margin && z < b.maxZ + margin) return true;
  }
  return false;
}

// Rovnoměrný výběr z disku (spread – jinak by střely shánely do středu).
export function sampleDisc(spread) {
  const a = Math.random() * Math.PI * 2;
  const r = Math.sqrt(Math.random()) * spread;
  return [Math.cos(a) * r, Math.sin(a) * r];
}
