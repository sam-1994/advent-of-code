import {
  getShortestPath as getShortestPath1,
  solve as solve1,
} from './day10_1';
import {
  getShortestPath as getShortestPath2,
  solve as solve2,
} from './day10_2';
import { getInput, Input, Machine } from './get-input';

let inputExample: Input;

describe('Day 10', () => {
  beforeEach(() => {
    inputExample = getInput(`${__dirname}/assets/example.txt`);
  });

  describe('getInput', () => {
    it('parses the example input correctly', () => {
      expect(inputExample).toEqual([
        {
          desiredLights: '.##.',
          wirings: [[3], [1, 3], [2], [2, 3], [0, 2], [0, 1]],
          joltageRequirements: [3, 5, 4, 7],
        },
        {
          desiredLights: '...#.',
          wirings: [
            [0, 2, 3, 4],
            [2, 3],
            [0, 4],
            [0, 1, 2],
            [1, 2, 3, 4],
          ],
          joltageRequirements: [7, 5, 12, 7, 2],
        },
        {
          desiredLights: '.###.#',
          wirings: [
            [0, 1, 2, 3, 4],
            [0, 3, 4],
            [0, 1, 2, 4, 5],
            [1, 2],
          ],
          joltageRequirements: [10, 11, 11, 5, 10, 5],
        },
      ] as Machine[]);
    });
  });

  describe('part 1', () => {
    it('returns correct shortest path lengths for each machine in the example', () => {
      expect(getShortestPath1(inputExample[0])).toBe(2);

      expect(getShortestPath1(inputExample[1])).toBe(3);

      expect(getShortestPath1(inputExample[2])).toBe(2);
    });

    it('solves the example', () => {
      expect(solve1(inputExample)).toBe(7);
    });
  });

  describe('part 2', () => {
    describe('returns correct calculation for example machine', () => {
      it('0', () => {
        expect(getShortestPath2(inputExample[0])).toBe(10);
      });
      it('1', () => {
        expect(getShortestPath2(inputExample[1])).toBe(12);
      });
      it('2', () => {
        expect(getShortestPath2(inputExample[2])).toBe(11);
      });
    });

    it('solves the example', () => {
      expect(solve2(inputExample)).toBe(33);
    });
  });
});
