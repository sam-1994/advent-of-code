import { solve as solve1 } from './day08_1';
import { solve as solve2 } from './day08_2';
import { getInput } from './get-input';

const inputExample = getInput(`${__dirname}/assets/example.txt`);

describe('Day 08', () => {
  it('should solve example for part 1', () => {
    expect(solve1(inputExample)).toBe('dceacbed');
  });

  it('should solve example for part 2', () => {
    expect(solve2(inputExample)).toBe('edebcaac');
  });
});
