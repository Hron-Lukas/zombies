// Difficulties: one data table read by waves, drops and the menu.
// Normal is the reference balance; easy/hard only multiply existing values,
// so nothing else has to branch.
export const DIFFS = [
  {
    id: 'easy', name: 'SURVIVE', meta: 'FEWER ZOMBIES',
    desc: 'Fewer, weaker and slower horde. More healing and drops.',
    budget: 0.72, cap: 0.8, hp: 0.82, dmg: 0.78, speed: 0.94, drops: 1.3, heal: 1.5,
    drones: 0,
  },
  {
    id: 'normal', name: 'NORMAL', meta: 'BALANCED',
    desc: 'A balanced horde. The way the game is meant to play.',
    budget: 1, cap: 1, hp: 1, dmg: 1, speed: 1, drops: 1, heal: 1,
    drones: 0,
  },
  {
    id: 'hard', name: 'APOKALYPSA', meta: 'HORDE + DRONES',
    desc: 'Denser horde and suicide drones. Fewer drops and less healing.',
    budget: 1.3, cap: 1.15, hp: 1.2, dmg: 1.15, speed: 1.08, drops: 0.8, heal: 0.7,
    drones: 1,
  },
];

export const DEFAULT_DIFF = 'normal';

export function getDiff(id) {
  return DIFFS.find((d) => d.id === id) || DIFFS[1];
}
