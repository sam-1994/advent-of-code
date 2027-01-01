import { Comparator, Equation, Input, Operation } from './get-input';

function getPossibleAcc(resultAcc: number, equation: Equation): number[] {
  const possibleAcc: number[] = [];

  let calculatedAcc: number;
  if(equation.operation === Operation.ADD){
    calculatedAcc = resultAcc - equation.value;
  } else if(equation.operation === Operation.SUBTRACT){
    calculatedAcc = equation.value - resultAcc;
  } else {
    throw new Error(`Unknown operation: ${equation.operation}`);
  }

  if(!equation.condition) {
    possibleAcc.push(calculatedAcc);
  } else {
    if(equation.condition.comparator === Comparator.GREATER_THAN){
      if(resultAcc <= equation.condition.value){
        possibleAcc.push(resultAcc);
      }
      if(calculatedAcc > equation.condition.value){
        possibleAcc.push(calculatedAcc);
      }
    } else if(equation.condition.comparator === Comparator.LESS_THAN){
      if(resultAcc >= equation.condition.value){
        possibleAcc.push(resultAcc);
      }
      if(calculatedAcc < equation.condition.value){
        possibleAcc.push(calculatedAcc);
      }
    } else {
      throw new Error(`Unknown comparator: ${equation.condition.comparator}`);
    }
  }

  return possibleAcc;
}

export function solve(input: Input): number {
  let possibleAcc= new Set<number>();
  possibleAcc.add(2026);

  for(let i=input.length -1; i>=0; i--){
    const equation = input[i];
    const newPossibleAcc: Set<number> = new Set();

    possibleAcc.forEach((acc) => {
      getPossibleAcc(acc, equation).forEach((a) => newPossibleAcc.add(a));
    });
    possibleAcc = newPossibleAcc;
  }

  return possibleAcc.size;
}
