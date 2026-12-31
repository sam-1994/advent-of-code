import fs from 'node:fs';

export enum Tiles {
  OBSTRUCTION = '#',
  DAMAGED = '.',
  TOP_BOTTOM = '|',
  LEFT_RIGHT = '-',
  LEFT_TOP = 'J',
  LEFT_BOTTOM = '7',
  RIGHT_TOP = 'L',
  RIGHT_BOTTOM = 'F',
}

export type Input = Tiles[][];

export function getInput(file: string): Input {
  return fs
    .readFileSync(file, 'utf-8')
    .trim()
    .split('\n')
    .map((line) => line.trim().split('') as Tiles[]);
}
