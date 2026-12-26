import * as fs from 'node:fs';

export type Machine = {
  desiredLights: string;
  wirings: number[][];
  joltageRequirements: number[];
}

export type Input = Machine[];

export function getInput(file: string): Input {
  return fs
    .readFileSync(file, 'utf-8')
    .split('\n')
    .filter((line) => line.trim().length > 0)
    .map((line) => extractMachineFromLine(line));
}

function extractMachineFromLine(line: string): Machine {
  const lightRegex = /\[(?<lights>[.#]+)\]/;
  const lights = line.match(lightRegex)?.groups?.lights || '';

  const wiringRegex = /\((?<wiring>[\d,]+)\)/g;
  const wirings = Array.from(
    line.matchAll(wiringRegex)
  ).map((match) => match.groups?.wiring.split(',').map(
    (num) => parseInt(num, 10)
  ) || []);

  const joltageRequirementRegex = /\{(?<joltages>[\d,]+)\}/;
  const joltageRequirements = line.match(joltageRequirementRegex)?.groups?.joltages.split(',').map(
    (num) => parseInt(num, 10)
  ) || [];

  return {
    desiredLights: lights,
    wirings,
    joltageRequirements,
  };
}
