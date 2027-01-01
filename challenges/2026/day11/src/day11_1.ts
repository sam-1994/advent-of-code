import { Comparator, Equation, Input, Operation } from './get-input';

function calculateNextNumber(acc: number, equation: Equation): number {
  if (equation.condition) {
    if (
      equation.condition.comparator === Comparator.GREATER_THAN &&
      acc <= equation.condition.value
    ) {
      return acc;
    }
    if (
      equation.condition.comparator === Comparator.LESS_THAN &&
      acc >= equation.condition.value
    ) {
      return acc;
    }
  }

  if (equation.operation === Operation.ADD) {
    return acc + equation.value;
  } else if (equation.operation === Operation.SUBTRACT) {
    return equation.value - acc;
  } else {
    throw new Error(`Unknown operation: ${equation.operation}`);
  }
}

export function solve(input: Input): number {
  let acc = 2026;
  input.forEach((equation) => {
    acc = calculateNextNumber(acc, equation);
  });
  return acc;
}
