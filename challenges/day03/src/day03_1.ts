import { Input } from './get-input';

export function solve(input: Input): number {
  let squareCount = 0;

  const fieldWidth = input[0].length;
  const fieldHeight = input.length;

  for (let y = 0; y < fieldHeight - 1; y++) {
    for (let x = 0; x < fieldWidth - 1; x++) {
      const leftTopField = input[y][x];
      if (leftTopField !== '#') {
        continue;
      }

      for (
        let size = 1;
        size < Math.min(fieldWidth - x, fieldHeight - y);
        size++
      ) {
        const rightTopField = input[y][x + size];
        const rightBottomField = input[y + size][x + size];
        const leftBottomField = input[y + size][x];

        if (
          rightTopField !== '#' ||
          rightBottomField !== '#' ||
          leftBottomField !== '#'
        ) {
          continue;
        }
        squareCount++;
      }
    }
  }

  return squareCount;
}
