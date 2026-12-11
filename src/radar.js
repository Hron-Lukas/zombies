// Small radar in the HUD: view-relative orientation, nearby hordes, barrels and pickups.
// Drawn with a 2D canvas, so it costs no extra draw call.
const RANGE = 40;

const DOTS = {
  zombie: '#c22b2b',
  runner: '#e0743f',
  brute: '#d9a441',
  boss: '#ff3b30',
  barrel: '#d97b2a',
  health: '#45d47a',
  rifleAmmo: '#e6c25a',
  shells: '#e0743f',
  grenade: '#8f9a5b',
  drone: '#ffb14a',
};

export class Radar {
  constructor({ horde, player, barrels, pickups, drones }) {
    this.horde = horde;
    this.player = player;
    this.barrels = barrels;
    this.pickups = pickups;
    this.drones = drones || null;
    this.canvas = document.getElementById('radarCanvas');
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.size = this.canvas ? this.canvas.width : 0;
    this.t = 0;
  }

  update(dt) {
    if (!this.ctx) return;
    this.t -= dt;
    if (this.t > 0) return;
    this.t = 1 / 20;
    this._draw();
  }

  _draw() {
    const c = this.ctx, S = this.size, R = S / 2, cx = R, cy = R;
    const P = this.player.pos;
    const yaw = this.player.yaw;
    const sin = Math.sin(yaw), cos = Math.cos(yaw);
    const scale = (R - 10) / RANGE;
    c.clearRect(0, 0, S, S);

    c.save();
    c.beginPath();
    c.arc(cx, cy, R - 2, 0, Math.PI * 2);
    c.clip();

    const bg = c.createRadialGradient(cx, cy, R * 0.15, cx, cy, R);
    bg.addColorStop(0, 'rgba(18,22,30,0.55)');
    bg.addColorStop(1, 'rgba(4,6,10,0.72)');
    c.fillStyle = bg;
    c.fillRect(0, 0, S, S);

    c.strokeStyle = 'rgba(232,228,216,0.13)';
    c.lineWidth = 2;
    for (const rr of [0.34, 0.67, 1]) {
      c.beginPath();
      c.arc(cx, cy, (R - 8) * rr, 0, Math.PI * 2);
      c.stroke();
    }
    c.strokeStyle = 'rgba(232,228,216,0.07)';
    c.beginPath();
    c.moveTo(cx, 8); c.lineTo(cx, S - 8);
    c.moveTo(8, cy); c.lineTo(S - 8, cy);
    c.stroke();

    const blip = (x, z, color, rad, alpha) => {
      const dx = x - P.x, dz = z - P.z;
      const lx = dx * cos - dz * sin;   // right of the view
      const lz = -dx * sin - dz * cos;  // forward from the view
      let px = cx + lx * scale;
      let py = cy - lz * scale;
      const ox = px - cx, oy = py - cy;
      const rr = Math.hypot(ox, oy);
      const lim = R - 10;
      let a = alpha;
      if (rr > lim) {
        px = cx + (ox / rr) * lim;
        py = cy + (oy / rr) * lim;
        a *= 0.5;
      }
      c.globalAlpha = a;
      c.fillStyle = color;
      c.beginPath();
      c.arc(px, py, rad, 0, Math.PI * 2);
      c.fill();
      c.globalAlpha = 1;
    };

    if (this.barrels) {
      for (const b of this.barrels.list) {
        if (b.alive) blip(b.x, b.z, DOTS.barrel, 2.6, 0.85);
      }
    }
    if (this.pickups) {
      for (const s of this.pickups.slots) {
        if (s) blip(s.x, s.z, DOTS[s.type] || '#e8e4d8', 2.8, 0.95);
      }
    }
    // Drones fly above the street – a yellow blip, pulsing orange before an attack.
    if (this.drones) {
      for (const d of this.drones.pool) {
        if (!d.active) continue;
        const hot = d.state === 'arm' || d.state === 'dive';
        blip(d.pos.x, d.pos.z, hot ? '#ff5a20' : DOTS.drone, hot ? 4.2 : 3.4, 1);
      }
    }
    const list = this.horde.zombies;
    for (let i = 0; i < list.length; i++) {
      const z = list[i];
      if (!z || z.state === 'dead' || z.state === 'dying') continue;
      const radius = z.type === 'boss' ? 5.6 : z.type === 'brute' ? 4.2 : 3.2;
      blip(z.pos.x, z.pos.z, DOTS[z.type] || DOTS.zombie, radius, 1);
    }

    // player – an arrow forward (up)
    c.fillStyle = '#e8e4d8';
    c.beginPath();
    c.moveTo(cx, cy - 10);
    c.lineTo(cx - 7, cy + 7);
    c.lineTo(cx, cy + 3.5);
    c.lineTo(cx + 7, cy + 7);
    c.closePath();
    c.fill();

    c.restore();
  }
}
