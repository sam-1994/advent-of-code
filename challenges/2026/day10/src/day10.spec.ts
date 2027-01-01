import { solve as solve1 } from './day10_1';
import { solve as solve2 } from './day10_2_2';
import { getInput } from './get-input';

const inputExample = getInput(`${__dirname}/assets/example.txt`);

describe('Day 10', () => {
  it('should solve example for part 1', () => {
    expect(solve1(inputExample)).toBe(48384);
  });

  it('should solve example for part 2', () => {
    expect(solve2(inputExample)).toBe(11424);
  });
});
