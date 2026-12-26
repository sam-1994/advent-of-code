import path from 'node:path';
import { solve as solve1 } from './day08_1';
import { solve as solve2 } from './day08_2';
import { getInput } from './get-input';


let input = getInput(path.resolve(__dirname, '../../../src/assets/input.txt'));
console.log('First Result:', solve1(input, 1000));

input = getInput(path.resolve(__dirname, '../../../src/assets/input.txt'));
console.log('Second Result:', solve2(input));
