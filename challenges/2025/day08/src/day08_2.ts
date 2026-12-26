import { Input, Position } from './get-input';

type ConjunctionBoxes = Map<Position, Position[]>;

export function solve(input: Input): number {
  const conjunctionCircles: ConjunctionBoxes = input.reduce((map, position) => {
    map.set(position, [position]);
    return map;
  }, new Map<Position, Position[]>());

  let minDistance = 0;
  let lastPair: Position[] = [];

  while ((conjunctionCircles.get(input[0]) as Position[]).length < input.length) {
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
    lastPair = [positionOne, positionTwo];
    minDistance = currentLowestDistance;
    const boxOne = conjunctionCircles.get(positionOne) as Position[];
    const boxTwo = conjunctionCircles.get(positionTwo) as Position[];
    if (boxOne !== boxTwo) {
      boxOne.push(...boxTwo);
      boxTwo.forEach((position) => {
        conjunctionCircles.set(position, boxOne);
      });
    }
  }

  return lastPair[0].x * lastPair[1].x;
}

export function getDistance(posOne: Position, posTwo: Position): number {
  return Math.sqrt(
    Math.pow(Math.abs(posOne.x - posTwo.x), 2) +
      Math.pow(Math.abs(posOne.y - posTwo.y), 2) +
      Math.pow(Math.abs(posOne.z - posTwo.z), 2)
  );
}
