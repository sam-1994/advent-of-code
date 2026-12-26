import * as fs from 'node:fs';

export type Input = string[][];

export function getInput(file: string): Input {
  return fs
    .readFileSync(file, 'utf-8')
    .split('\n')
    .filter((line) => line.trim().length > 0)
    .map((line) => line.trim().split(''));
}
