// Obtížnosti: jedna datová tabulka, kterou čtou vlny, dropy i menu.
// Normal je referenční vyvážení; easy/hard jen násobí existující hodnoty,
// takže se nemusí nic dalšího větvit.
export const DIFFS = [
  {
    id: 'easy', name: 'PŘEŽÍT', meta: 'MÉNĚ ZOMBÍKŮ',
    desc: 'Méně, slabší a pomalejší horda. Víc léčby i dropů.',
    budget: 0.72, cap: 0.8, hp: 0.82, dmg: 0.78, speed: 0.94, drops: 1.3, heal: 1.5,
    drones: 0,
  },
  {
    id: 'normal', name: 'NORMÁLNÍ', meta: 'VYVÁŽENÉ',
    desc: 'Vyvážená horda. Tak, jak má hra běžet.',
    budget: 1, cap: 1, hp: 1, dmg: 1, speed: 1, drops: 1, heal: 1,
    drones: 0,
  },
  {
    id: 'hard', name: 'APOKALYPSA', meta: 'HORDA + DRONY',
    desc: 'Hustší horda a sebevražedné drony. Míň dropů i léčby.',
    budget: 1.3, cap: 1.15, hp: 1.2, dmg: 1.15, speed: 1.08, drops: 0.8, heal: 0.7,
    drones: 1,
  },
];

export const DEFAULT_DIFF = 'normal';

export function getDiff(id) {
  return DIFFS.find((d) => d.id === id) || DIFFS[1];
}
