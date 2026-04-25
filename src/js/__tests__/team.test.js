import { Team } from '../Team.js';
import { Character } from '../Character.js';

test('add character to team', () => {
  const team = new Team();
  const char = new Character('Hero');

  team.add(char);

  expect(team.members.has(char)).toBe(true);
});

test('add duplicate throws error', () => {
  const team = new Team();
  const char = new Character('Hero');

  team.add(char);

  expect(() => team.add(char)).toThrow('Character already in team');
});

test('addAll adds multiple characters', () => {
  const team = new Team();
  const c1 = new Character('A');
  const c2 = new Character('B');

  team.addAll(c1, c2);

  expect(team.members.size).toBe(2);
});

test('toArray converts set to array', () => {
  const team = new Team();
  const c1 = new Character('A');

  team.add(c1);

  const arr = team.toArray();

  expect(Array.isArray(arr)).toBe(true);
  expect(arr).toContain(c1);
});