import { Comparator, Equation, Input, Operation } from './get-input';

function getPossibleAcc(equation: Equation, resultAcc: number): number[] {
  const possibleAcc: number[] = [];

  let calculatedAcc: number;
  if (equation.operation === Operation.ADD) {
    calculatedAcc = resultAcc - equation.value;
  } else if (equation.operation === Operation.SUBTRACT) {
    calculatedAcc = equation.value - resultAcc;
  } else {
    throw new Error(`Unknown operation: ${equation.operation}`);
  }

  if (!equation.condition) {
    possibleAcc.push(calculatedAcc);
  } else {
    if (equation.condition.comparator === Comparator.GREATER_THAN) {
      if (resultAcc <= equation.condition.value) {
        possibleAcc.push(resultAcc);
      }
      if (calculatedAcc > equation.condition.value) {
        possibleAcc.push(calculatedAcc);
      }
    } else if (equation.condition.comparator === Comparator.LESS_THAN) {
      if (resultAcc >= equation.condition.value) {
        possibleAcc.push(resultAcc);
      }
      if (calculatedAcc < equation.condition.value) {
        possibleAcc.push(calculatedAcc);
      }
    } else {
      throw new Error(`Unknown comparator: ${equation.condition.comparator}`);
    }
  }

  return possibleAcc;
}

function calculatePossibleAccCount(
  equations: Equation[],
  resultAcc: number,
  equationIndex: number
): number {
  if(equationIndex < 0) {
    return 1;
  }

  const possibleAcc = getPossibleAcc(equations[equationIndex], resultAcc);

  return possibleAcc.reduce(
    (count, acc) =>
      count + calculatePossibleAccCount(equations, acc, equationIndex - 1),
    0
  );
}

export function solve(input: Input): number {
  return calculatePossibleAccCount(input, 2026, input.length - 1);
}
