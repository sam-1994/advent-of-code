import path from 'node:path';
import { solve as solve1 } from './day06_1';
import { solve as solve2_1 } from './day06_2_1';
import { solve as solve2_2 } from './day06_2_2';
import { getInput } from './get-input';

const input = getInput(path.resolve(__dirname, 'assets/input.txt'));

console.log('First Result:', solve1(input));
console.log(
  'Second Result Way 1:',
  solve2_1(
    input,
    2026,
    new Map<number, { x: number; y: number }>([
      [1, { x: 47, y: 30 }],
      [2, { x: 29, y: 59 }],
      [3, { x: 56, y: 35 }],
    ])
  )
);
console.log(
  'Second Result Way 2:',
  solve2_2(
    input,
    2026,
    new Map<number, { x: number; y: number }>([
      [1, { x: 47, y: 30 }],
      [2, { x: 29, y: 59 }],
      [3, { x: 56, y: 35 }],
    ])
  )
);
