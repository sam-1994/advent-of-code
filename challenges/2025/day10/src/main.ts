import path from 'node:path';
import { solve as solve1 } from './day10_1';
import { solve as solve2 } from './day10_2';
import { getInput } from './get-input';


let input = getInput(path.resolve(__dirname, '../../../src/assets/input.txt'));
console.log('First Result:', solve1(input));

input = getInput(path.resolve(__dirname, '../../../src/assets/input.txt'));
console.log('Second Result:', solve2(input));
