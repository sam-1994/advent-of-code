import { Input } from './get-input';

const cache = new Map<string, number>();

export function solve(input: Input): number {
  const pathsFromDacToFft = getPaths(input, 'dac', 'fft');
  console.log(pathsFromDacToFft);
  if(pathsFromDacToFft === 0) {
    const pathsFromSrvToFft = getPaths(input, 'svr', 'fft');
    const pathsFromFftToDac = getPaths(input, 'fft', 'dac');
    const pathsFromDacToOut = getPaths(input, 'dac', 'out');
    console.log(pathsFromSrvToFft, pathsFromFftToDac, pathsFromDacToOut);
    return pathsFromSrvToFft * pathsFromFftToDac * pathsFromDacToOut;
  } else {
    const pathsFromSrvToDac = getPaths(input, 'svr', 'dac');
    const pathsFromFftToOut = getPaths(input, 'fft', 'out');
    console.log(pathsFromSrvToDac, pathsFromDacToFft, pathsFromFftToOut);
    return pathsFromSrvToDac * pathsFromDacToFft * pathsFromFftToOut;
  }
}

export function getPaths(map: Input, currentDevice: string, target: string): number {
  const cacheKey = `${currentDevice}-${target}`;
  if (cache.has(cacheKey)) {
    return cache.get(cacheKey) as number;
  }

  const outputs = map.get(currentDevice);
  if (!outputs || outputs.length === 0) {
    return 0;
  }
  let paths = 0;
  for (const output of outputs) {
    if (output === target) {
      paths++;
    } else {
      paths += getPaths(map, output, target);
    }
  }
  cache.set(cacheKey, paths);
  return paths;
}
