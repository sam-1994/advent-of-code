import fs from 'node:fs';

export type Input = Array<number>;

export function getInput(file: string): Input {
  return fs.readFileSync(file, 'utf-8')
    .trim()
    .split('\n')
    .map((line) => parseInt(line, 10));
}
