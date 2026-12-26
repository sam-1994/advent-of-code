import * as fs from 'node:fs';

export type Position = {
  x: number;
  y: number;
  z: number;
}

export type Input = Position[];

export function getInput(file: string): Input {
  return fs
    .readFileSync(file, 'utf-8')
    .split('\n')
    .filter((line) => line.trim().length > 0)
    .map((line) => {
      const numbers = line.trim().split(',');
      return {
        x: Number(numbers[0]),
        y: Number(numbers[1]),
        z: Number(numbers[2]),
      }
    });
}
