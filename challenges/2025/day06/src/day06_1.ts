import { Input } from './get-input';

export type Calculation = {
  numbers: number[];
  operator: string;
};

export function solve(input: Input): number {
  const calculations = getCalculationsFromInput(input);
  return calculations.reduce((acc, calc) => acc + solveCalculation(calc), 0);
}

export function getCalculationsFromInput(input: Input): Calculation[] {
  const calculations: Calculation[] = [];
  const inputParts = input.map((line) => {
    return line
      .split(' ')
      .map((item) => item.trim())
      .filter((item) => item.length > 0);
  });

  for (let i = 0; i < inputParts[0].length; i++) {
    const calculationItems: string[] = [];
    for (let j = 0; j < inputParts.length; j++) {
      calculationItems.push(inputParts[j][i]);
    }
    const operator = calculationItems.pop() as string;
    const numbers = calculationItems.map((item) => parseInt(item, 10));
    calculations.push({ numbers, operator });
  }

  return calculations;
}

export function solveCalculation(calculation: Calculation): number {
  switch (calculation.operator) {
    case '+':
      return calculation.numbers.reduce((a, b) => a + b, 0);
    case '*':
      return calculation.numbers.reduce((a, b) => a * b, 1);
    default:
      console.log(calculation);
      throw new Error(`Unknown operator: ${calculation.operator}`);
  }
}
