import { solve as solve1 } from './day02_1';
import { solve as solve2 } from './day02_2';

describe('Day 02', () => {
  it.each([
    ['obbvb', 16],
    ['roygbv', 11],
    ['vbgyor', 30],
    ['vvvvvv', 35],
  ])('should solve example for part 1 %#', (input, result) => {
    expect(solve1(input)).toBe(result);
  });

  it.each([
    ['rybryb', 32],
    ['vrvbvg', 33],
    ['groovyyoyo', 55],
    ['roygbvroygbvroygbv', 103],
  ])('should solve example for part 2 %#', (input, result) => {
    expect(solve2(input)).toBe(result);
  });
});
