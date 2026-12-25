import { Input } from './get-input';

export function solve(input: Input): number {
  const numberCountMap = new Map<number, number>();

  for (let i = 0; i < input.length; i++) {
    const number = input[i];
    const count = numberCountMap.get(number) ?? 0;
    numberCountMap.set(number, count + 1);
  }

  const numberCount = Array.from(numberCountMap.entries()).sort(
    (first, second) => second[1] - first[1]
  );

  if (numberCount.length < 3) {
    throw new Error(
      'Not enough unique numbers in input to calculate the product of the three most common numbers.'
    );
  }

  const leastCommonNumbers = numberCount
    .slice(numberCount.length - 3)
    .map(([number]) => number);

  return leastCommonNumbers[0] * leastCommonNumbers[1] * leastCommonNumbers[2];
}
