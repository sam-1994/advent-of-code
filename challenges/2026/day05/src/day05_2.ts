import { Input } from './get-input';

let availableInstructions: string[];
const possibleOutcomes = new Set<number>();

function processAppend(currentValue: number, instruction: string): number {
  const appendingNumber = instruction.slice(1, -1);
  return currentValue * 10 + parseInt(appendingNumber);
}

function processMultiplication(
  currentValue: number,
  instruction: string
): number {
  const multiplier = instruction.slice(2, -1);
  return currentValue * parseInt(multiplier);
}

function processDivision(currentValue: number, instruction: string): number {
  const divisor = instruction.slice(2, -1);
  return Math.floor(currentValue / parseInt(divisor));
}

function processReplacement(currentValue: number, instruction: string): number {
  const replacementNumbers = instruction.slice(1, -1).split('->');

  return parseInt(
    currentValue
      .toString()
      .replaceAll(replacementNumbers[0], replacementNumbers[1])
  );
}

function processOkt(currentValue: number): number {
  return parseInt(currentValue.toString(8));
}

function processBksp(currentValue: number): number {
  return Math.floor(currentValue / 10);
}

function processInstruction(currentValue: number, instruction: string): number {
  let result: number;

  if (instruction.match(/\[\d*\]/)) {
    result = processAppend(currentValue, instruction);
  } else if (instruction.match(/\[\*\d*\]/)) {
    result = processMultiplication(currentValue, instruction);
  } else if (instruction.match(/\[\/\d*\]/)) {
    result = processDivision(currentValue, instruction);
  } else if (instruction.match(/\[\d*->\d*\]/)) {
    result = processReplacement(currentValue, instruction);
  } else if (instruction === '[oct]') {
    result = processOkt(currentValue);
  } else if (instruction === '[bksp]') {
    result = processBksp(currentValue);
  } else {
    throw new Error(`Unknown instruction: ${instruction}`);
  }

  if(result >= 10000) {
    return currentValue;
  }
  // console.log(`${currentValue} - ${instruction} -> ${result}`);
  return result;
}

function itterate(currentValue: number, remainingItterations: number): void {
  if (possibleOutcomes.has(currentValue)) {
    return;
  }

  possibleOutcomes.add(currentValue);

  availableInstructions.forEach((instruction) => {
    itterate(
      processInstruction(currentValue, instruction),
      remainingItterations - 1
    );
  });
}

export function solve(input: Input): number {
  availableInstructions = input;
  itterate(0, 3);
  return Array.from(possibleOutcomes.values()).reduce((a, b) => a + b, 0);
}
