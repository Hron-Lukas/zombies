// Between-wave perks: after each survived wave the player picks one of three
// permanent advantages. The choice is deliberate – it supports different styles (tank, precision,
// movement, ammo) and gives waves a rhythm: combat → breather → choice → stronger player.
// States reset only on a new game.

export const PERKS = [
  {
    id: 'vitality', name: 'STEEL CORE', max: 4, weight: 1,
    desc: '+25 maximum health. Instantly heal 25.',
  },
  {
    id: 'armor', name: 'ASHEN SHIELD', max: 3, weight: 1,
    desc: 'All incoming damage is reduced by 12%.',
  },
  {
    id: 'blood', name: 'BLOODLETTER', max: 2, weight: 0.9,
    desc: 'All healing is 40% stronger. Instantly heal 20.',
  },
  {
    id: 'reload', name: 'QUICK HANDS', max: 3, weight: 1,
    desc: 'Reloading is 18% faster.',
  },
  {
    id: 'damage', name: 'LETHAL HIT', max: 3, weight: 1,
    desc: 'Each bullet deals 18% more damage.',
  },
  {
    id: 'headshot', name: 'HEADHUNTER', max: 2, weight: 0.9,
    desc: 'Headshots deal 45% more damage.',
  },
  {
    id: 'speed', name: 'LIGHT FOOT', max: 3, weight: 0.9,
    desc: 'Movement and sprint are 8% faster.',
  },
  {
    id: 'scavenger', name: 'SCAVENGER', max: 2, weight: 0.9,
    desc: 'Ammo from drops and supply crates is 50% larger.',
  },
  {
    id: 'supply', name: 'FIELD SUPPLIES', max: Infinity, weight: 0.35,
    desc: 'Refills rifle and shotgun ammo. Repeatable.',
  },
  {
    id: 'bandage', name: 'BANDAGE', max: Infinity, weight: 0.3,
    desc: 'Instantly restore 30 health. Repeatable.',
  },
  {
    id: 'vigor', name: 'VIGOR', max: Infinity, weight: 0.3,
    desc: '+5 maximum health. Repeatable.',
  },
];

export class Perks {
  constructor({ player, weapons }) {
    this.player = player;
    this.weapons = weapons;
    this.stacks = {};
    this.reset();
  }

  reset() {
    for (const p of PERKS) this.stacks[p.id] = 0;
  }

  available() {
    return PERKS.filter((p) => this.stacks[p.id] < p.max);
  }

  // Offers up to n perks; repeatable and unexhausted ones take priority.
  offer(n = 3) {
    const pool = this.available().slice();
    const out = [];
    while (out.length < n && pool.length > 0) {
      const total = pool.reduce((s, p) => s + (p.weight || 1), 0);
      let r = Math.random() * total;
      let idx = 0;
      for (let i = 0; i < pool.length; i++) {
        r -= pool[i].weight || 1;
        if (r <= 0) { idx = i; break; }
        idx = i;
      }
      const p = pool.splice(idx, 1)[0];
      out.push({
        id: p.id, name: p.name, desc: p.desc,
        max: p.max, stacks: this.stacks[p.id],
      });
    }
    return out;
  }

  take(id) {
    const p = PERKS.find((x) => x.id === id);
    if (!p || this.stacks[id] >= p.max) return false;
    this.stacks[id]++;
    this._apply(p);
    return true;
  }

  _apply(p) {
    const pl = this.player;
    const w = this.weapons;
    switch (p.id) {
      case 'vitality':
        pl.maxHp += 25;
        pl.hp = Math.min(pl.maxHp, pl.hp + 25);
        if (pl.onHeal) pl.onHeal(pl.hp, pl.maxHp);
        break;
      case 'armor':
        pl.damageMul *= 0.88;
        break;
      case 'blood':
        pl.healMul *= 1.4;
        pl.heal(20);
        break;
      case 'reload':
        w.reloadMul *= 0.82;
        break;
      case 'damage':
        w.damageMul *= 1.18;
        break;
      case 'headshot':
        w.headMul *= 1.45;
        break;
      case 'speed':
        pl.speedMul *= 1.08;
        break;
      case 'scavenger':
        w.ammoMul *= 1.5;
        break;
      case 'supply':
        w.addReserve('rifle', 60);
        w.addReserve('shotgun', 12);
        break;
      case 'bandage':
        pl.heal(30);
        break;
      case 'vigor':
        pl.maxHp += 5;
        pl.hp = Math.min(pl.maxHp, pl.hp + 5);
        if (pl.onHeal) pl.onHeal(pl.hp, pl.maxHp);
        break;
    }
  }
}
