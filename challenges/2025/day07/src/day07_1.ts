import { Input } from './get-input';

export function solve(input: Input): number {
  let splitCount = 0;
  const startIndex = input[0].findIndex((char) => char === 'S');
  input[1][startIndex] = '|';

  for (let row = 1; row < input.length - 1; row++) {
    for (let col = 0; col < input[row].length; col++) {
      if (input[row][col] === '|') {
        switch (input[row + 1][col]) {
          case '.':
            input[row + 1][col] = '|';
            break;
          case '^':
            splitCount++;
            if (col > 0) {
              input[row + 1][col - 1] = '|';
            }
            if (col + 1 < input[row].length) {
              input[row + 1][col + 1] = '|';
            }
            break;
        }
      }
    }
  }
  return splitCount;
}
