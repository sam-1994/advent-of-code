import { Input, Position } from './get-input';

type ConjunctionBoxes = Map<Position, Position[]>;

export function solve(input: Input, iterations: number): number {
  const conjunctionBoxes: ConjunctionBoxes = input.reduce((map, position) => {
    map.set(position, [position]);
    return map;
  }, new Map<Position, Position[]>());

  let minDistance = 0;

  for (let i = 1; i <= iterations; i++) {
    let currentPair:
      | {
          positionOne: Position;
          positionTwo: Position;
        }
      | undefined;
    let currentLowestDistance = Infinity;
    for (const positionOne of input) {
      for (const positionTwo of input) {
        if (positionOne === positionTwo) {
          continue;
        }
        const distance = getDistance(positionOne, positionTwo);
        if (distance <= minDistance || distance >= currentLowestDistance) {
          continue;
        }

        currentLowestDistance = distance;
        currentPair = { positionOne, positionTwo };
      }
    }

    if (!currentPair) {
      break;
    }

    const { positionOne, positionTwo } = currentPair;
    minDistance = currentLowestDistance;
    const boxOne = conjunctionBoxes.get(positionOne) as Position[];
    const boxTwo = conjunctionBoxes.get(positionTwo) as Position[];
    if (boxOne !== boxTwo) {
      boxOne.push(...boxTwo);
      boxTwo.forEach((position) => {
        conjunctionBoxes.set(position, boxOne);
      });
    }
  }

  const distinctBoxes = new Set<Position[]>();
  conjunctionBoxes.forEach((box) => {
    distinctBoxes.add(box);
  });

  return Array.from(distinctBoxes)
    .map((box) => box.length)
    .sort((a, b) => b - a)
    .slice(0, 3)
    .reduce((acc, val) => acc * val, 1);
}

export function getDistance(posOne: Position, posTwo: Position): number {
  return Math.sqrt(
    Math.pow(Math.abs(posOne.x - posTwo.x), 2) +
      Math.pow(Math.abs(posOne.y - posTwo.y), 2) +
      Math.pow(Math.abs(posOne.z - posTwo.z), 2)
  );
}
