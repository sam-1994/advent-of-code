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
  const inputCharacters = input.map(
    (line) => line.split(''));

  const verticalSize = inputCharacters.length;
  const horizontalSize = Math.max(...inputCharacters.map(line => line.length));

  let currentCalculationNumbers: number[] | undefined;
  let currentCalculationOperator: string | undefined;
  let currentNumber = '';

  for(let i = 0; i < horizontalSize; i++) {
    let isEmptyColumn = true;
    for(let j = 0; j < verticalSize; j++) {
      if (!!inputCharacters[j][i] && inputCharacters[j][i] !== ' ') {
        isEmptyColumn = false;
        break;
      }
    }

    if(isEmptyColumn) {
      if(currentCalculationNumbers && currentCalculationOperator) {
        calculations.push({
          numbers: currentCalculationNumbers,
          operator: currentCalculationOperator,
        });
      }
      currentCalculationNumbers = undefined;
      currentCalculationOperator = undefined;
      currentNumber = '';
      i++;
    }

    if(!currentCalculationNumbers) {
      currentCalculationNumbers = [];
    }
    if(!currentCalculationOperator) {
      currentCalculationOperator = inputCharacters[verticalSize - 1][i];
    }

    for(let j = 0; j < verticalSize - 1; j++) {
      const char = inputCharacters[j][i];
      if(char && char !== ' ') {
        currentNumber += char;
      }
    }

    if(currentNumber.length > 0) {
      currentCalculationNumbers.push(parseInt(currentNumber, 10));
      currentNumber = '';
    }
  }

  if(currentCalculationNumbers && currentCalculationOperator) {
    calculations.push({
      numbers: currentCalculationNumbers,
      operator: currentCalculationOperator,
    });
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
