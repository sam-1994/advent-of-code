import {
  isRegionFitting,
  solve as solve1,
} from './day12_1';
import { getInput, Input } from './get-input';

let inputExample: Input;

describe('Day 12', () => {

  describe('getInput', () => {
    it('returns correct input of in the example', () => {
      inputExample = getInput(`${__dirname}/assets/example.txt`);
      expect(inputExample).toEqual({
        shapes: [
          {
            form: '###\n' + '##.\n' + '##.',
            size: 7,
          },
          {
            form: '###\n' + '##.\n' + '.##',
            size: 7,
          },
          {
            form: '.##\n' + '###\n' + '##.',
            size: 7,
          },
          {
            form: '##.\n' + '###\n' + '##.',
            size: 7,
          },
          {
            form: '###\n' + '#..\n' + '###',
            size: 7,
          },
          {
            form: '###\n' + '.#.\n' + '###',
            size: 7,
          },
        ],
        regions: [
          {
            length: 4,
            width: 4,
            presents: [0, 0, 0, 0, 2, 0]
          },
          {
            length: 12,
            width: 5,
            presents: [1, 0, 1, 0, 2, 2]
          },
          {
            length: 12,
            width: 5,
            presents: [1, 0, 1, 0, 3, 2]
          },
        ]
      } as Input);
    });
  });

  describe('part 1', () => {
    beforeEach(() => {
      inputExample = getInput(`${__dirname}/assets/example.txt`);
    });

    it('calculates that the first region fits', () => {
      expect(isRegionFitting(inputExample.shapes, inputExample.regions[0])).toBe(true);
    });

    it('calculates that the second region does not fit', () => {
      expect(isRegionFitting(inputExample.shapes, inputExample.regions[1])).toBe(true);
    });

    it('calculates that the third region fits', () => {
      expect(isRegionFitting(inputExample.shapes, inputExample.regions[2])).toBe(false);
    });

    it('solves the example', () => {
      expect(solve1(inputExample)).toBe(2);
    });
  });
});
