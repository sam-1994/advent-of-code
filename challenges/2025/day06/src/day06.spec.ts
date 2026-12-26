import {
  getCalculationsFromInput as getCalculationsFromInput1,
  solve as solve1,
  solveCalculation as solveCalculation1,
} from './day06_1';
import {
  getCalculationsFromInput as getCalculationsFromInput2,
  solve as solve2,
  solveCalculation as solveCalculation2,
} from './day06_2';
import { getInput } from './get-input';

const inputExample = getInput(`${__dirname}/assets/example.txt`);

describe('Day 06', () => {
  describe('part 1', () => {
    it('gets the calculations from input', () => {
      const calculations = getCalculationsFromInput1(inputExample);
      expect(calculations).toEqual([
        { numbers: [123, 45, 6], operator: '*' },
        { numbers: [328, 64, 98], operator: '+' },
        { numbers: [51, 387, 215], operator: '*' },
        { numbers: [64, 23, 314], operator: '+' },
      ]);
    });

    it('solves a the calculations', () => {
      expect(solveCalculation1({ numbers: [123, 45, 6], operator: '*' })).toBe(33210);
      expect(solveCalculation1({ numbers: [328, 64, 98], operator: '+' })).toBe(490);
      expect(solveCalculation1({ numbers: [51, 387, 215], operator: '*' })).toBe(4243455);
      expect(solveCalculation1({ numbers: [64, 23, 314], operator: '+' })).toBe(401);
    });

    it('solves the example', () => {
      expect(solve1(inputExample)).toBe(4277556);
    });
  });

  describe('part 2', () => {
    it('gets the calculations from input', () => {
      const calculations = getCalculationsFromInput2(inputExample);
      console.log(inputExample);
      console.log(calculations);
      expect(calculations).toEqual([
        { numbers: [1, 24, 356], operator: '*' },
        { numbers: [369, 248, 8], operator: '+' },
        { numbers: [32, 581, 175], operator: '*' },
        { numbers: [623, 431, 4], operator: '+' },
      ]);
    });

      it('solves a the calculations', () => {
      expect(solveCalculation2({ numbers: [1, 24, 356], operator: '*' })).toBe(8544);
      expect(solveCalculation2({ numbers: [369, 248, 8], operator: '+' })).toBe(625);
      expect(solveCalculation2({ numbers: [32, 581, 175], operator: '*' })).toBe(3253600);
      expect(solveCalculation2({ numbers: [623, 431, 4], operator: '+' })).toBe(1058);
    });

    it('solves the example', () => {
      expect(solve2(inputExample)).toBe(3263827);
    });
  })
});
