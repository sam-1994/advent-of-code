import { Input, Position } from './get-input';

export function solve(input: Input): number {
  let maxArea = 0;

  for (const positionOne of input) {
    for (const positionTwo of input) {
      if (positionOne === positionTwo) {
        continue;
      }
      const area = getArea(positionOne, positionTwo);
      if (area > maxArea) {
        maxArea = area;
      }
    }
  }
  return maxArea;
}

export function getArea(posOne: Position, posTwo: Position): number {
  return (Math.abs(posOne.x - posTwo.x) + 1) * (Math.abs(posOne.y - posTwo.y) + 1);
}
