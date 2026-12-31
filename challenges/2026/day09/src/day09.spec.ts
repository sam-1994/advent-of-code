import { solve as solve1 } from './day09_1';
import { solve as solve2 } from './day09_2';
import { getInput } from './get-input';

const inputExample01 = getInput(`${__dirname}/assets/example01.txt`);
const inputExample02 = getInput(`${__dirname}/assets/example02.txt`);
const inputExample03 = getInput(`${__dirname}/assets/example03.txt`);

describe('Day 09', () => {
  it.each([
    { input: inputExample01, result: 290521 },
    { input: inputExample02, result: 50104 },
    { input: inputExample03, result: 1853455 },
  ])('should solve example for part 1 input %#', ({ input, result }) => {
    expect(solve1(input)).toBe(result);
  });

  it.each([
    { input: inputExample01, result: 662985 },
    { input: inputExample02, result: 50104 },
    { input: inputExample03, result: 2663193 },
  ])('should solve example for part 2 input %#', ({ input, result }) => {
    expect(solve2(input)).toBe(result);
  });
});
