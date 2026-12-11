// Vylepšení mezi vlnami: po každé přežité vlně si hráč vybere jednu ze tří
// trvalých výhod. Volba je záměrná – podporuje různé styly (tank, přesnost,
// pohyb, munice) a dává vlnám rytmus: boj → oddech → volba → silnější hráč.
// Stavy se resetují jen při nové hře.

export const PERKS = [
  {
    id: 'vitality', name: 'OCELOVÉ JÁDRO', max: 4, weight: 1,
    desc: '+25 maximálního zdraví. Okamžitě si doplníš 25.',
  },
  {
    id: 'armor', name: 'ŠTÍT Z POPELA', max: 3, weight: 1,
    desc: 'Všechny zásahy ti uberou o 12 % méně zdraví.',
  },
  {
    id: 'blood', name: 'KRVEPLAVEC', max: 2, weight: 0.9,
    desc: 'Všechno léčení je o 40 % silnější. Teď +20 zdraví.',
  },
  {
    id: 'reload', name: 'RYCHLÉ RUCE', max: 3, weight: 1,
    desc: 'Přebíjení je o 18 % rychlejší.',
  },
  {
    id: 'damage', name: 'SMRTÍCÍ ZÁSAH', max: 3, weight: 1,
    desc: 'Každá kulka udělá o 18 % větší poškození.',
  },
  {
    id: 'headshot', name: 'LOVEC HLAV', max: 2, weight: 0.9,
    desc: 'Střely do hlavy udělají o 45 % větší poškození.',
  },
  {
    id: 'speed', name: 'LEHKÁ NOHA', max: 3, weight: 0.9,
    desc: 'Pohyb a sprint jsou o 8 % rychlejší.',
  },
  {
    id: 'scavenger', name: 'ZÁSOBNÍK', max: 2, weight: 0.9,
    desc: 'Munice z dropů a zásilek je o 50 % větší.',
  },
  {
    id: 'supply', name: 'POLNÍ ZÁSOBY', max: Infinity, weight: 0.35,
    desc: 'Doplní munici do pušky i brokovnice. Opakovatelné.',
  },
  {
    id: 'bandage', name: 'OBVAZ', max: Infinity, weight: 0.3,
    desc: 'Okamžitě doplní 30 zdraví. Opakovatelné.',
  },
  {
    id: 'vigor', name: 'POSILA', max: Infinity, weight: 0.3,
    desc: '+5 maximálního zdraví. Opakovatelné.',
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

  // Nabídne až n výhod; opakovatelné a nevyčerpané mají přednost.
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
