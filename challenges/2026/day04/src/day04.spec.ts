import { solve as solve1 } from './day04_1';
import { solve as solve2 } from './day04_2';
import { getInput } from './get-input';

const inputExample01 = getInput(`${__dirname}/assets/example01.txt`);
const inputExample02 = getInput(`${__dirname}/assets/example02.txt`);

describe('Day 04', () => {
  it('should solve example for part 1', () => {
    expect(solve1(inputExample01)).toBe(16);
  });

  it('should solve example for part 2', () => {
    expect(solve2(inputExample02)).toBe(16);
  });
});
