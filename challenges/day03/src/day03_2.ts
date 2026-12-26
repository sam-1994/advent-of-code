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
        size < Math.max(fieldWidth - x, fieldHeight - y);
        size++
      ) {
        for (let xOffset = 1; xOffset <= size; xOffset++) {
          const yOffset = size - xOffset;
          if (x + xOffset >= fieldWidth || x - yOffset < 0 || y + yOffset + xOffset >= fieldHeight) {
            continue;
          }
          const rightTopField = input[y + yOffset][x + xOffset];
          const rightBottomField = input[y + yOffset + xOffset][x + xOffset - yOffset];
          const leftBottomField = input[y + xOffset][x - yOffset];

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
  }

  return squareCount;
}
