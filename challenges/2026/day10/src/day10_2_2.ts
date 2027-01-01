import { Input, Labyrinth, Tile } from './get-input';

type Position = { x: number; y: number };

function hashRobotPositions(positions: Position[]): string {
  return positions.map((pos) => `(${pos.x},${pos.y})`).join(' ');
}

function getMapWithDistanceFromShelter(labyrinth: Labyrinth): number[][] {
  const distanceMap: number[][] = [];
  const queue: Array<{ pos: Position; distance: number }> = [];

  for (let y = 0; y < labyrinth.length; y++) {
    distanceMap[y] = [];
    for (let x = 0; x < labyrinth[y].length; x++) {
      if (labyrinth[y][x] === Tile.SHELTER) {
        queue.push({ pos: { x, y }, distance: 0 });
        distanceMap[y][x] = 0;
      } else if (labyrinth[y][x] === Tile.CRYSTAL) {
        distanceMap[y][x] = -1;
      } else {
        distanceMap[y][x] = Infinity;
      }
    }
  }

  const directions = [
    { x: 0, y: -1 }, // Up
    { x: 0, y: 1 }, // Down
    { x: -1, y: 0 }, // Left
    { x: 1, y: 0 }, // Right
  ];

  while (queue.length > 0) {
    const current = queue.shift();
    if (!current) {
      continue;
    }

    for (const direction of directions) {
      const newX = current.pos.x + direction.x;
      const newY = current.pos.y + direction.y;

      if (distanceMap[newY][newX] > current.distance + 1) {
        distanceMap[newY][newX] = current.distance + 1;
        queue.push({
          pos: { x: newX, y: newY },
          distance: current.distance + 1,
        });
      }
    }
  }

  return distanceMap;
}

function getMinimalInstructionsForLabyrinth(labyrinth: Labyrinth): string {
  const distanceMap = getMapWithDistanceFromShelter(labyrinth);

  const robotStates: Array<{
    instructions: string;
    estimation: number;
    robots: Position[];
  }> = [
    {
      instructions: '',
      estimation: 0,
      robots: [],
    },
  ];

  for (let y = 0; y < labyrinth.length; y++) {
    for (let x = 0; x < labyrinth[y].length; x++) {
      if (labyrinth[y][x] === Tile.ROBOT) {
        robotStates[0].robots.push({ x, y });
        robotStates[0].estimation = Math.max(robotStates[0].estimation, distanceMap[y][x]);
      }
    }
  }

  const previousRobotPositions: Set<string> = new Set();

  while (robotStates.length > 0) {
    robotStates.sort(
      (a, b) =>
        a.instructions.length +
        a.estimation -
        b.instructions.length -
        b.estimation
    );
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
      let estimation = 0;

      for (let i = 0; i < current.robots.length; i++) {
        const pos = current.robots[i];
        const newX = pos.x + direction.x;
        const newY = pos.y + direction.y;
        let newEstimation: number;

        if (labyrinth[newY][newX] !== Tile.CRYSTAL) {
          newPositions.push({ x: newX, y: newY });
          newEstimation = distanceMap[newY][newX];
        } else {
          newPositions.push(pos);
          newEstimation = distanceMap[pos.y][pos.x];
        }
        estimation = Math.max(estimation, newEstimation);
      }

      robotStates.push({
        instructions: current.instructions + direction.direction,
        robots: newPositions,
        estimation,
      });
    }
  }

  throw new Error('No solution found');
}

export function solve(input: Input): number {
  return input.reduce((result, labyrinth, index) => {
    const instructions = getMinimalInstructionsForLabyrinth(labyrinth);
    console.log(`Labyrinth ${index}: ${instructions} instructions`);
    return result * instructions.length;
  }, 1);
}
