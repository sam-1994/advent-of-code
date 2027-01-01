import { Input, Labyrinth, Tile } from './get-input';

type Position = { x: number; y: number };

function hashRobotPositions(positions: Position[]): string {
  return positions.map((pos) => `(${pos.x},${pos.y})`).join(' ');
}

function getMinimalInstructionsForLabyrinth(labyrinth: Labyrinth): string {
  const robotStates: Array<{
    instructions: string;
    robots: Position[];
  }> = [{
    instructions: '',
    robots: [],
  }];

    for (let y = 0; y < labyrinth.length; y++) {
      for (let x = 0; x < labyrinth[y].length; x++) {
        if (labyrinth[y][x] === Tile.ROBOT) {
          robotStates[0].robots.push({ x, y });
        }
      }
  }

  const previousRobotPositions: Set<string> = new Set();

  while (robotStates.length > 0) {
    const current = robotStates.shift();
    if (!current) {
      continue;
    }
    const currentHash = hashRobotPositions(current.robots);
    if (previousRobotPositions.has(currentHash)) {
      continue;
    }
    previousRobotPositions.add(currentHash);

    let allRobotsReachedShelter = true;
    for (let i = 0; i < current.robots.length; i++) {
      const pos = current.robots[i];
      if (labyrinth[pos.y][pos.x] !== Tile.SHELTER) {
        allRobotsReachedShelter = false;
        break;
      }
    }

    if (allRobotsReachedShelter) {
      return current.instructions;
    }

    const directions = [
      { x: 0, y: -1, direction: 'U' }, // Up
      { x: 0, y: 1, direction: 'D' }, // Down
      { x: -1, y: 0, direction: 'L' }, // Left
      { x: 1, y: 0, direction: 'R' }, // Right
    ];

    for (const direction of directions) {
      const newPositions: Position[] = [];

      for (let i = 0; i < current.robots.length; i++) {
        const pos = current.robots[i];
        const newX = pos.x + direction.x;
        const newY = pos.y + direction.y;

        if (labyrinth[newY][newX] !== Tile.CRYSTAL) {
          newPositions.push({ x: newX, y: newY });
        } else {
          newPositions.push(pos);
        }
      }

      robotStates.push({
        instructions: current.instructions + direction.direction,
        robots: newPositions,
      });
    }
  }

  throw new Error('No solution found');
}

export function solve(input: Input): number {
  return input.reduce(
    (result, labyrinth, index) => {
      const instructions = getMinimalInstructionsForLabyrinth(labyrinth);
      console.log(`Labyrinth ${index}: ${instructions} instructions`);
      return result * instructions.length;
    },
    1
  );
}
