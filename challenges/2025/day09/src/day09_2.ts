import { Input, Position } from './get-input';

type Wall = { start: Position; end: Position };
export function solve(input: Input): number {
  let maxArea = 0;

  const walls: Wall[] = [];

  for (let i = 0; i < input.length; i++) {
    const currentTile = input[i];
    const nextTile = input[(i + 1) % input.length];

    walls.push({start: currentTile, end: nextTile});
  }

  for (const positionOne of input) {
    for (const positionTwo of input) {
      if (positionOne === positionTwo) {
        continue;
      }

      const areaIntersectsWall = walls.some((wall) => {
        // if(wall.start === positionOne || wall.start === positionTwo || wall.end === positionOne || wall.end === positionTwo) {
        //   return false;
        // }
        const minX = Math.min(positionOne.x, positionTwo.x);
        const maxX = Math.max(positionOne.x, positionTwo.x);
        const minY = Math.min(positionOne.y, positionTwo.y);
        const maxY = Math.max(positionOne.y, positionTwo.y);

        // Check if wall is completely outside the area
        if (
          (wall.start.x <= minX && wall.end.x <= minX) ||
          (wall.start.x >= maxX && wall.end.x >= maxX) ||
          (wall.start.y <= minY && wall.end.y <= minY) ||
          (wall.start.y >= maxY && wall.end.y >= maxY)
        ) {
          return false;
        }

        return true;
      });

      if (areaIntersectsWall) {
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

function getArea(posOne: Position, posTwo: Position): number {
  return (
    (Math.abs(posOne.x - posTwo.x) + 1) * (Math.abs(posOne.y - posTwo.y) + 1)
  );
}
