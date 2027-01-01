import { solve as solve1 } from './day11_1';
import { solve as solve2_1 } from './day11_2_1';
import { solve as solve2_2 } from './day11_2_2';
import { getInput } from './get-input';

const inputExample = getInput(`${__dirname}/assets/example.txt`);

describe('Day 11', () => {
  it('should solve example for part 1', () => {
    expect(solve1(inputExample)).toBe(3545);
  });

  it('should solve example for part 2.1', () => {
    expect(solve2_1(inputExample)).toBe(40);
  });

  it('should solve example for part 2.2', () => {
    expect(solve2_2(inputExample)).toBe(40);
  });
});
