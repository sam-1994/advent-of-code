import { Input } from './get-input';

export function solve(input: Input): number {
  return getPathsToOut(input, 'you');
}

function getPathsToOut(map: Input, currentDevice: string): number {
  const outputs = map.get(currentDevice);
  if (!outputs || outputs.length === 0) {
    return 0;
  }
  let paths = 0;
  for (const output of outputs) {
    if (output === 'out') {
      paths++;
    } else {
      paths += getPathsToOut(map, output);
    }
  }
  return paths;
}
