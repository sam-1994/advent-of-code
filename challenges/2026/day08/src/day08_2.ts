import { Input } from './get-input';

export function solve(input: Input): string {
  let currentPwSeed = input.seed;
  input.passwordStart = input.passwordStart + 100000000000000;

  for (
    let step = 1;
    currentPwSeed.length < input.passwordStart + input.passwordLength - 1;
    step++
  ) {
    const seedPart = currentPwSeed.slice(step - 1, 2 * step - 1);

    for (let i = seedPart.length - 1; i >= 0; i--) {
      currentPwSeed += seedPart[i];
    }
  }

  return currentPwSeed.slice(
    input.passwordStart - 1,
    input.passwordStart + input.passwordLength - 1
  );
}
