import fs from 'node:fs';

export enum Operation {
  ADD = '+',
  SUBTRACT = '-',
}

export enum Comparator {
  GREATER_THAN = '>',
  LESS_THAN = '<',
}

export type Equation = {
  operation: Operation;
  value: number;
  condition?: {
    comparator: Comparator;
    value: number;
  };
};

export type Input = Equation[];

function parseLineToEquation(line: string): Equation {
  const rightSide = line.substring(6);
  const [calculation, condition] = rightSide.split(' if ');
  let operation: Operation;
  let operationValue: number;

  if(calculation.startsWith('acc')) {
    operation = Operation.ADD;
    operationValue = parseInt(calculation.trim().split(' ')[2], 10);
  } else {
    operation = Operation.SUBTRACT;
    operationValue = parseInt(calculation.trim().split(' ')[0], 10);
  }

  const equation: Equation = {
    operation,
    value: operationValue,
  };

  if(condition) {
    const conditionParts = condition.trim().split(' ');
    const comparator = conditionParts[1] as Comparator;
    const conditionValue = parseInt(conditionParts[2], 10);

    equation.condition = {
      comparator,
      value: conditionValue,
    };
  }

  return equation;
}

export function getInput(file: string): Input {
  return fs
    .readFileSync(file, 'utf-8')
    .trim()
    .split('\n')
    .map(parseLineToEquation);
}
