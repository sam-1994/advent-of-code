import { solve as solve1 } from './day06_1';
import { solve as solve2_1 } from './day06_2_1';
import { solve as solve2_2 } from './day06_2_2';
import { getInput } from './get-input';

const inputExample = getInput(`${__dirname}/assets/example.txt`);

describe('Day 06', () => {
  it('should solve example for part 1', () => {
    expect(solve1(inputExample)).toBe(6);
  });

  it('should solve example for part 2.1', () => {
    const knownNodes = new Map<number, {x: number, y: number}>();
    knownNodes.set(1, {x: 11, y: 20});
    knownNodes.set(2, {x: 10, y: 22});
    knownNodes.set(3, {x: 12, y: 20});
    expect(solve2_1(inputExample, 7, knownNodes)).toBe('');
  });

  it('should solve example for part 2.2', () => {
    const knownNodes = new Map<number, {x: number, y: number}>();
    knownNodes.set(1, {x: 11, y: 20});
    knownNodes.set(2, {x: 10, y: 22});
    knownNodes.set(3, {x: 12, y: 20});
    expect(solve2_2(inputExample, 7, knownNodes)).toBe('12,22');
  });
});
