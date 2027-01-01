import { Input, Labyrinth, Tile } from './get-input';

type Position = { x: number; y: number };

function splitLabyrinthIntoSubLabyrinths(labyrinth: Labyrinth): Labyrinth[] {
  const sectionWalls: number[] = [];
  for(let x = 0; x < labyrinth[0].length; x++) {
    const columnHasOnlyWalls = labyrinth.every(
      (row) => row[x] === Tile.CRYSTAL
    );
    if(columnHasOnlyWalls) {
      sectionWalls.push(x);
    }
  }

  const subLabyrinths: Labyrinth[] = Array.from({ length: sectionWalls.length - 1 }, () => []);

  for(let i=0; i < sectionWalls.length - 1; i++) {
    const start = sectionWalls[i];
    const end = sectionWalls[i + 1];

    for(let y = 0; y < labyrinth.length; y++) {
      const rowSection = labyrinth[y].slice(start, end);
      subLabyrinths[i].push(rowSection);
    }
  }

  return subLabyrinths;
}

function getMinimalInstructionsForSubLabyrinth(labyrinth: Labyrinth): number {
  const distances: number[][] = Array.from({ length: labyrinth.length }, () =>
    Array(labyrinth[0].length).fill(Infinity)
  );

  const queue: Position[] = [];

  for (let y = 0; y < labyrinth.length && queue.length === 0; y++) {
    for (let x = 0; x < labyrinth[y].length && queue.length === 0; x++) {
      if (labyrinth[y][x] === Tile.ROBOT) {
        distances[y][x] = 0;
        queue.push({ x, y });
      }
    }
  }

  if(queue.length === 0) {
    throw new Error('Robot position not found in labyrinth');
  }

  while(queue.length > 0) {
    const current = queue.shift()!;
    const currentDistance = distances[current.y][current.x];

    if(labyrinth[current.y][current.x] === Tile.SHELTER) {
      return currentDistance;
    }
    const neighbors: Position[] = [
      { x: current.x + 1, y: current.y },
      { x: current.x - 1, y: current.y },
      { x: current.x, y: current.y + 1 },
      { x: current.x, y: current.y - 1 },
    ];

    for(const neighbor of neighbors) {
      if(
        labyrinth[neighbor.y][neighbor.x] !== Tile.CRYSTAL &&
        distances[neighbor.y][neighbor.x] > currentDistance + 1
      ) {
        distances[neighbor.y][neighbor.x] = currentDistance + 1;
        queue.push(neighbor);
      }
    }
  }

  throw new Error('Shelter position not reachable from robot position');
}

function getMinimalInstructionsForLabyrinth(labyrinth: Labyrinth): number {
  const subLabyrinths = splitLabyrinthIntoSubLabyrinths(labyrinth);


  return subLabyrinths.reduce((result, subLabyrinth) => result + getMinimalInstructionsForSubLabyrinth(subLabyrinth), 0);
}

export function solve(input: Input): number {
  return input.reduce((result, labyrinth) => result * getMinimalInstructionsForLabyrinth(labyrinth), 1);
}
