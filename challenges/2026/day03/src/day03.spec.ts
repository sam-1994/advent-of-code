import { solve as solve1 } from './day03_1';
import { getInput } from './get-input';
import { solve as solve2 } from './day03_2';

const inputExample01 = getInput(`${__dirname}/assets/example01.txt`);
const inputExample02 = getInput(`${__dirname}/assets/example02.txt`);
const inputExample03 = getInput(`${__dirname}/assets/example03.txt`);
const inputExample04 = getInput(`${__dirname}/assets/example04.txt`);
const inputExample05 = getInput(`${__dirname}/assets/example05.txt`);
const inputExample06 = getInput(`${__dirname}/assets/example06.txt`);
const inputExample07 = getInput(`${__dirname}/assets/example07.txt`);
const inputExample08 = getInput(`${__dirname}/assets/example08.txt`);
const inputExample09 = getInput(`${__dirname}/assets/example09.txt`);
const inputExample10 = getInput(`${__dirname}/assets/example10.txt`);
const inputExample11 = getInput(`${__dirname}/assets/example11.txt`);
const inputExample12 = getInput(`${__dirname}/assets/example12.txt`);
const inputExample13 = getInput(`${__dirname}/assets/example13.txt`);
const inputExample14 = getInput(`${__dirname}/assets/example14.txt`);
const inputExample15 = getInput(`${__dirname}/assets/example15.txt`);
const inputExample16 = getInput(`${__dirname}/assets/example16.txt`);
const inputExample17 = getInput(`${__dirname}/assets/example17.txt`);
const inputExample18 = getInput(`${__dirname}/assets/example18.txt`);

describe('Day 03', () => {
  it.each([
    [inputExample01, 1],
    [inputExample02, 1],
    [inputExample03, 1],
    [inputExample04, 1],
    [inputExample05, 2],
    [inputExample06, 2],
    [inputExample07, 2],
    [inputExample08, 2],
    [inputExample09, 5],
    [inputExample10, 30],
  ])('should solve example for part 1 %#', (input, result) => {
    expect(solve1(input)).toBe(result);
  });

  it.each([
    [inputExample11, 1 ],
    [inputExample12, 1],
    [inputExample13, 1],
    [inputExample14, 1],
    [inputExample15, 6],
    [inputExample16, 6],
    [inputExample17, 5],
    [inputExample18, 196],
  ])('should solve example for part 2 %#', (input, result) => {
    expect(solve2(input)).toBe(result);
  });
});
