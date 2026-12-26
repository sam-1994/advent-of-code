import {
  solve as solve1,
} from './day08_1';
import {
  solve as solve2,
} from './day08_2';
import { getInput, Input } from './get-input';

let inputExample: Input;

describe('Day 08', () => {
  beforeEach(() => {
    inputExample = getInput(`${__dirname}/assets/example.txt`);
  })
  describe('part 1', () => {
    it('solves the example', () => {
      expect(solve1(inputExample, 10)).toBe(40);
    });
  });

  describe('part 2', () => {
    it('solves the example', () => {
      expect(solve2(inputExample)).toBe(25272);
    });
  })
});
