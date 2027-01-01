import fs from 'node:fs';

export enum Tile {
  PATH = '.',
  CRYSTAL = '#',
  ROBOT = '@',
  SHELTER = 'S',
}

export type Labyrinth = Tile[][];

export type Input = Labyrinth[];

export function getInput(file: string): Input {
  return fs
    .readFileSync(file, 'utf-8')
    .trim()
    .split('\n\n')
    .map((labyrinth) =>
      labyrinth.split('\n').map((row) =>
        row
          .trim()
          .split('')
          .map((tile) => tile as Tile)
      )
    );
}
