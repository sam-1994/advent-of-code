import path from 'node:path';
import { solve as solve1 } from './day12_1';
import { getInput } from './get-input';


const input = getInput(path.resolve(__dirname, '../../../src/assets/input.txt'));
console.log('First Result:', solve1(input));
