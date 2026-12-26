import { Input } from './get-input';


export function solve(input: Input): bigint {
  const mappedInput: bigint[][] = input.map((line) =>
    line.map((char) => {
      switch (char) {
        case 'S':
          return 1n;
        case '.':
          return 0n;
        case '^':
          return -1n;
        default:
          throw new Error(`Unknown character: ${char}`);
      }
    })
  );

  return calculatePossibleTimelines(mappedInput);
}

export function calculatePossibleTimelines(input: bigint[][]): bigint {
  for(let i = 0; i < input.length - 1; i++) {
    for (let j = 0; j < input[i].length; j++) {
      if (input[i][j] > 0n) {
        if(input[i+1][j] >= 0n) {
          input[i+1][j] += input[i][j];
        } else {
          if(j > 0) {
            input[i+1][j-1] += input[i][j];
          }
          if(j < input[i].length - 1) {
            input[i+1][j+1] += input[i][j];
          }
        }
      }
    }
  }

  return input[input.length - 1].reduce((sum, value) => sum + value, 0n);
}
