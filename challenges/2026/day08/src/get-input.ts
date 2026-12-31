import fs from 'node:fs';

export type Input = {
  seed: string;
  passwordStart: number;
  passwordLength: number;
};

export function getInput(file: string): Input {
  const lines = fs.readFileSync(file, 'utf-8').trim().split('\n');

  return {
    seed: lines[0].split(': ')[1],
    passwordStart: parseInt(lines[1].split(': ')[1], 10),
    passwordLength: parseInt(lines[2].split(': ')[1], 10),
  }
}
