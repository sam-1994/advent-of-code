import {
  solve as solve1,
} from './day11_1';
import { getPaths as getPaths2, solve as solve2 } from './day11_2';
import { getInput, Input } from './get-input';

let inputExample: Input;

describe('Day 11', () => {

  describe('getInput', () => {
    it('returns correct input of in the example1', () => {
      inputExample = getInput(`${__dirname}/assets/example.txt`);
      expect(Object.fromEntries(inputExample)).toEqual({
        aaa: ['you', 'hhh'],
        you: ['bbb', 'ccc'],
        bbb: ['ddd', 'eee'],
        ccc: ['ddd', 'eee', 'fff'],
        ddd: ['ggg'],
        eee: ['out'],
        fff: ['out'],
        ggg: ['out'],
        hhh: ['ccc', 'fff', 'iii'],
        iii: ['out'],
      });
    });

    it('returns correct input of in the example2', () => {
      inputExample = getInput(`${__dirname}/assets/example2.txt`);
      expect(Object.fromEntries(inputExample)).toEqual({
        svr: ['aaa', 'bbb'],
        aaa: ['fft'],
        fft: ['ccc'],
        bbb: ['tty'],
        tty: ['ccc'],
        ccc: ['ddd', 'eee'],
        ddd: ['hub'],
        hub: ['fff'],
        eee: ['dac'],
        dac: ['fff'],
        fff: ['ggg', 'hhh'],
        ggg: ['out'],
        hhh: ['out'],
      });
    });
  });

  describe('part 1', () => {
    beforeEach(() => {
      inputExample = getInput(`${__dirname}/assets/example.txt`);
    });

    it('solves the example', () => {
      expect(solve1(inputExample)).toBe(5);
    });
  });

  describe('part 2', () => {
    beforeEach(() => {
      inputExample = getInput(`${__dirname}/assets/example2.txt`);
    });

    it('calculates the paths from dac to fft correctly', () => {
      expect(getPaths2(inputExample, 'dac', 'fft')).toBe(0);
    });

    it('calculates the paths from srv to fft correctly', () => {
      expect(getPaths2(inputExample, 'svr', 'fft')).toBe(1);
    });

    it('calculates the paths from fft to dac correctly', () => {
      expect(getPaths2(inputExample, 'fft', 'dac')).toBe(1);
    });

    it('calculates the paths from dac to out correctly', () => {
      expect(getPaths2(inputExample, 'dac', 'out')).toBe(2);
    });

    it('solves the example', () => {
      expect(solve2(inputExample)).toBe(2);
    });
  })
});
