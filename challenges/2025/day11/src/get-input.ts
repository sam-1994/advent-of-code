import * as fs from 'node:fs';

export type Input = Map<string, string[]>;

export function getInput(file: string): Input {
  return fs
    .readFileSync(file, 'utf-8')
    .split('\n')
    .filter((line) => line.trim().length > 0)
    .reduce((map: Map<string, string[]>, line) => {
      const lineParts = line.split(':');
      const input = lineParts[0].trim();
      const output = lineParts[1].trim().split(' ').map((s) => s.trim());
      map.set(input, output);
      return map;
    }, new Map());
}
