import { Input } from './get-input';

const stepCountMap = new Map<string, number>();

const waypointColors = ['r', 'o', 'y', 'g', 'b', 'v'];

for (
  let startColorIndex = 0;
  startColorIndex < waypointColors.length;
  startColorIndex++
) {
  for (
    let endColorIndex = 0;
    endColorIndex < waypointColors.length;
    endColorIndex++
  ) {
    const startColor = waypointColors[startColorIndex];
    const endColor = waypointColors[endColorIndex];
    const key = `${startColor}${endColor}`;

    if (startColorIndex < endColorIndex) {
      stepCountMap.set(key, endColorIndex - startColorIndex);
    } else {
      stepCountMap.set(
        key,
        waypointColors.length - startColorIndex + endColorIndex
      );
    }
  }
}

export function solve(input: Input): number {
  let stepCount = 0;
  let currentFieldColor = 'r';

  for (let i = 0; i < input.length; i++) {
    const nextColor = input[i];
    const key = `${currentFieldColor}${nextColor}`;

    if(!stepCountMap.has(key)) {
      throw new Error(`No step count found for ${key}`);
    }

    const steps = stepCountMap.get(key) as number;
    stepCount += steps as number;
    currentFieldColor = nextColor;
  }

  return stepCount;
}
