import { solve as solve1 } from './day07_1';
import { getInput } from './get-input';

const inputExample = getInput(`${__dirname}/assets/example.txt`);

describe('Day 07', () => {
  it('should solve example for part 1', () => {
    expect(solve1(inputExample)).toBe('10185,13797');
  });
});
